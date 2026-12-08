import {
  MAX_AUDIO_BYTES,
  TRANSCRIPTION_MODEL,
  transcriptionConfigured,
} from "@/lib/api-config";
import { checkRateLimit, clientKey } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const RATE_LIMIT = 15;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/** MIME (bỏ phần ;codecs=...) → phần mở rộng tên tệp mà nhà cung cấp nhận. */
const ALLOWED: Record<string, string> = {
  "audio/webm": "webm",
  "video/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "mp4",
  "video/mp4": "mp4",
  "audio/x-m4a": "m4a",
  "audio/m4a": "m4a",
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/wave": "wav",
  "audio/flac": "flac",
};

function bad(error: string, status: number, extra?: Record<string, unknown>) {
  return Response.json({ error, ...extra }, { status });
}

export async function POST(request: Request) {
  if (!transcriptionConfigured()) {
    return bad(
      "Chưa cấu hình chép lời (thiếu OPENAI_API_KEY). Bạn vẫn có thể nghe lại bản ghi và nhập câu trả lời bằng tay.",
      503,
      { code: "not_configured" },
    );
  }

  const limit = checkRateLimit(`transcribe:${clientKey(request)}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!limit.ok) {
    return bad(`Bạn đã chép lời quá nhiều lần. Hãy thử lại sau ${limit.retryAfterSec} giây.`, 429, {
      code: "rate_limited",
      retryAfterSec: limit.retryAfterSec,
    });
  }

  // Từ chối sớm theo Content-Length trước khi đọc toàn bộ body.
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_AUDIO_BYTES + 64 * 1024) {
    return bad("Tệp ghi âm quá lớn.", 413, { code: "too_large" });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return bad("Yêu cầu không hợp lệ (cần multipart/form-data).", 400, { code: "invalid_body" });
  }

  const audio = form.get("audio");
  if (!(audio instanceof File)) {
    return bad("Thiếu tệp ghi âm (trường 'audio').", 400, { code: "missing_audio" });
  }
  if (audio.size === 0) return bad("Bản ghi trống.", 400, { code: "empty_audio" });
  if (audio.size > MAX_AUDIO_BYTES) {
    return bad("Tệp ghi âm quá lớn.", 413, { code: "too_large" });
  }

  const baseType = audio.type.split(";")[0].trim().toLowerCase();
  const ext = ALLOWED[baseType];
  if (!ext) {
    return bad("Định dạng âm thanh không được hỗ trợ.", 415, { code: "unsupported_type" });
  }

  // Âm thanh chỉ nằm trong bộ nhớ và được chuyển tiếp ngay; không ghi ra đĩa, không log.
  const upstream = new FormData();
  upstream.append("file", new Blob([await audio.arrayBuffer()], { type: baseType }), `recording.${ext}`);
  upstream.append("model", TRANSCRIPTION_MODEL);

  try {
    const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: upstream,
      signal: AbortSignal.timeout(60_000),
    });

    if (!res.ok) {
      console.error("[transcriptions] provider error", res.status);
      if (res.status === 401 || res.status === 403) {
        return bad("Khóa API chép lời không hợp lệ. Hãy kiểm tra cấu hình server.", 502, { code: "provider_auth" });
      }
      if (res.status === 429) {
        return bad("Dịch vụ chép lời đang quá tải. Hãy thử lại sau ít phút.", 429, { code: "provider_rate_limited" });
      }
      if (res.status === 400 || res.status === 404) {
        return bad("Dịch vụ chép lời không nhận được bản ghi hoặc model không hợp lệ.", 502, { code: "provider_request" });
      }
      return bad("Dịch vụ chép lời đang lỗi. Bạn có thể nhập câu trả lời bằng tay.", 502, { code: "provider_error" });
    }

    const data = (await res.json()) as { text?: unknown };
    if (typeof data.text !== "string") {
      return bad("Không đọc được kết quả chép lời.", 502, { code: "bad_response" });
    }
    return Response.json({ transcript: data.text.trim() });
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === "TimeoutError";
    console.error("[transcriptions] request failed", timedOut ? "timeout" : "network");
    return bad(
      timedOut
        ? "Chép lời mất quá nhiều thời gian. Hãy thử lại hoặc nhập bằng tay."
        : "Không kết nối được dịch vụ chép lời. Hãy thử lại hoặc nhập bằng tay.",
      504,
      { code: timedOut ? "timeout" : "network" },
    );
  }
}
