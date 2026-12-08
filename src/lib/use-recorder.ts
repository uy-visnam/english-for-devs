"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const MAX_RECORD_SECONDS = 60;

export type RecorderState =
  | "idle"
  | "requesting"
  | "recording"
  | "recorded"
  | "unsupported"
  | "denied"
  | "error";

const CANDIDATES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/mp4",
  "audio/ogg;codecs=opus",
  "audio/ogg",
];

function pickMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return CANDIDATES.find((t) => MediaRecorder.isTypeSupported(t));
}

export function useRecorder() {
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [recording, setRecording] = useState<{ blob: Blob; url: string } | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const urlRef = useRef<string | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const revokeUrl = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  };

  // Dọn dẹp khi rời trang.
  useEffect(() => {
    return () => {
      clearTimer();
      const rec = recorderRef.current;
      if (rec && rec.state !== "inactive") {
        rec.onstop = null;
        rec.stop();
      }
      releaseStream();
      revokeUrl();
    };
  }, []);

  const stop = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
  }, []);

  const start = useCallback(async () => {
    setMessage(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setState("unsupported");
      setMessage(
        "Trình duyệt này không hỗ trợ ghi âm (hoặc trang không chạy trên HTTPS/localhost). Bạn vẫn có thể nhập câu trả lời bằng tay.",
      );
      return;
    }

    setState("requesting");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      if (name === "NotAllowedError" || name === "SecurityError") {
        setState("denied");
        setMessage(
          "Bạn chưa cho phép dùng micro. Hãy bật quyền micro cho trang trong cài đặt trình duyệt rồi thử lại, hoặc nhập câu trả lời bằng tay.",
        );
      } else if (name === "NotFoundError" || name === "OverconstrainedError") {
        setState("error");
        setMessage("Không tìm thấy micro trên thiết bị. Bạn có thể nhập câu trả lời bằng tay.");
      } else {
        setState("error");
        setMessage("Không mở được micro. Bạn có thể nhập câu trả lời bằng tay.");
      }
      return;
    }

    try {
      const mimeType = pickMimeType();
      const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        clearTimer();
        releaseStream();
        // Dùng đúng MIME mà trình duyệt thực sự tạo ra.
        const type = rec.mimeType || mimeType || chunksRef.current[0]?.type || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        if (blob.size === 0) {
          setState("error");
          setMessage("Bản ghi trống. Hãy thử ghi lại.");
          return;
        }
        revokeUrl();
        const url = URL.createObjectURL(blob);
        urlRef.current = url;
        setRecording({ blob, url });
        setState("recorded");
      };
      rec.onerror = () => {
        clearTimer();
        releaseStream();
        setState("error");
        setMessage("Có lỗi khi ghi âm. Hãy thử lại.");
      };

      revokeUrl();
      setRecording(null);
      recorderRef.current = rec;
      streamRef.current = stream;
      setSeconds(0);
      rec.start();
      setState("recording");

      const startedAt = Date.now();
      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAt) / 1000);
        setSeconds(Math.min(elapsed, MAX_RECORD_SECONDS));
        if (elapsed >= MAX_RECORD_SECONDS) stop();
      }, 250);
    } catch {
      stream.getTracks().forEach((t) => t.stop());
      setState("error");
      setMessage("Trình duyệt không thể bắt đầu ghi âm. Bạn có thể nhập câu trả lời bằng tay.");
    }
  }, [stop]);

  const discard = useCallback(() => {
    revokeUrl();
    setRecording(null);
    setSeconds(0);
    setMessage(null);
    setState("idle");
  }, []);

  return { state, seconds, recording, message, start, stop, discard };
}
