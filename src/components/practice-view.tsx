"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LEVELS, TOPICS } from "@/data/exercises";
import type { Exercise } from "@/data/types";
import { ListeningPractice } from "@/components/listening-practice";
import { SpeakButton } from "@/components/speak-button";
import type { ListeningOption } from "@/lib/listening";
import { useProgress } from "@/lib/progress";
import type { ApiStatus, FeedbackResult } from "@/lib/types";
import { useSpeech } from "@/lib/use-speech";
import { MAX_RECORD_SECONDS, useRecorder } from "@/lib/use-recorder";

const MAX_ANSWER_CHARS = 1200;

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

async function readError(res: Response, fallback: string): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string };
    if (data.error) return data.error;
  } catch {
    // bỏ qua
  }
  return fallback;
}

function Disclosure({
  title,
  children,
  defaultOpen,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-xl border border-slate-200 bg-white [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-semibold text-slate-900">
        {title}
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-5 shrink-0 fill-none stroke-slate-600 transition-transform group-open:rotate-180"
          strokeWidth={2.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="border-t border-slate-100 px-4 py-4">{children}</div>
    </details>
  );
}

/** Dòng phiên âm IPA (Mỹ) đặt ngay dưới câu tiếng Anh. Chỉ là phần hỗ trợ nhìn, nên ẩn với trình đọc màn hình. */
function Ipa({ children, className = "" }: { children?: string; className?: string }) {
  if (!children) return null;
  return (
    <p aria-hidden="true" title="Phiên âm IPA (giọng Mỹ)" className={`text-sm font-normal text-slate-600 ${className}`}>
      {children}
    </p>
  );
}

export function PracticeView({
  exercise,
  nextId,
  ipa,
  listeningOptions,
}: {
  exercise: Exercise;
  nextId: string | null;
  ipa: { sample: string; phrases: string[] };
  listeningOptions: ListeningOption[];
}) {
  const level = LEVELS.find((l) => l.level === exercise.level)!;
  const { progress, hydrated, markCompleted, unmarkCompleted, setLast, saveListening } = useProgress();
  const speech = useSpeech();
  const completed = hydrated && Boolean(progress.completed[exercise.id]);

  const recorder = useRecorder();
  const [status, setStatus] = useState<ApiStatus | null>(null);
  const [answer, setAnswer] = useState("");
  const [transcribing, setTranscribing] = useState(false);
  const [transcribeError, setTranscribeError] = useState<string | null>(null);
  const [transcribeNote, setTranscribeNote] = useState<string | null>(null);
  const [requesting, setRequesting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [retryPrompt, setRetryPrompt] = useState<string | null>(null);

  // Cờ đồng bộ chặn gửi trùng (state cập nhật bất đồng bộ nên cần ref).
  const busyRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const answerRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setLast(exercise.id);
  }, [exercise.id, setLast]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/status", { signal: controller.signal })
      .then((r) => (r.ok ? (r.json() as Promise<ApiStatus>) : Promise.reject()))
      .then(setStatus)
      .catch(() => {
        if (!controller.signal.aborted) setStatus({ feedback: false, transcription: false });
      });
    return () => controller.abort();
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const trimmed = answer.trim();
  const busy = transcribing || requesting;

  async function transcribe() {
    if (busyRef.current || !recorder.recording) return;
    if (trimmed && !window.confirm("Bản chép lời sẽ thay thế câu trả lời đang có trong ô. Tiếp tục?")) {
      return;
    }
    busyRef.current = true;
    setTranscribing(true);
    setTranscribeError(null);
    setTranscribeNote(null);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const { blob } = recorder.recording;
      const form = new FormData();
      // Giữ đúng MIME mà trình duyệt đã dùng khi ghi.
      form.append("audio", new File([blob], "recording", { type: blob.type }));
      const res = await fetch("/api/transcriptions", { method: "POST", body: form, signal: controller.signal });
      if (!res.ok) {
        setTranscribeError(await readError(res, "Chép lời thất bại. Bạn có thể nhập câu trả lời bằng tay."));
        return;
      }
      const data = (await res.json()) as { transcript?: string };
      if (!data.transcript) {
        setTranscribeError("Không nhận ra lời nói nào trong bản ghi. Hãy thử ghi lại hoặc nhập bằng tay.");
        return;
      }
      setAnswer(data.transcript.slice(0, MAX_ANSWER_CHARS));
      setFeedback(null);
      setTranscribeNote("Bản chép lời đã được đưa vào ô trả lời bên dưới. Hãy đọc và sửa nếu cần trước khi nhận góp ý.");
      answerRef.current?.focus();
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setTranscribeError("Lỗi mạng khi chép lời. Bản ghi vẫn còn, bạn có thể thử lại hoặc nhập bằng tay.");
    } finally {
      busyRef.current = false;
      setTranscribing(false);
    }
  }

  async function getFeedback() {
    if (busyRef.current || trimmed.length < 3) return;
    busyRef.current = true;
    setRequesting(true);
    setFeedbackError(null);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: exercise.id, answer: trimmed }),
        signal: controller.signal,
      });
      if (!res.ok) {
        setFeedbackError(await readError(res, "Không nhận được góp ý. Câu trả lời của bạn vẫn được giữ lại."));
        return;
      }
      const data = (await res.json()) as FeedbackResult;
      setFeedback(data);
      setRetryPrompt(data.retryPromptVi);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setFeedbackError("Lỗi mạng. Câu trả lời của bạn vẫn được giữ lại, hãy thử gửi lại.");
    } finally {
      busyRef.current = false;
      setRequesting(false);
    }
  }

  function retry() {
    setRetryPrompt(feedback?.retryPromptVi ?? exercise.retryPromptVi);
    setFeedback(null);
    setFeedbackError(null);
    setTranscribeError(null);
    setTranscribeNote(null);
    setAnswer("");
    recorder.discard();
    answerRef.current?.focus();
  }

  const recording = recorder.state === "recording";
  const requestingMic = recorder.state === "requesting";
  const feedbackReady = status?.feedback === true;
  const transcriptionReady = status?.transcription === true;

  return (
    <article className="mx-auto max-w-2xl pb-16">
      <p className="text-sm text-slate-700">
        <Link href="/" className="underline hover:text-indigo-700">
          Tổng quan
        </Link>{" "}
        /{" "}
        <Link href={`/level/${level.level}`} className="underline hover:text-indigo-700">
          Cấp {level.level}
        </Link>
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">{exercise.titleVi}</h1>
      <p className="mt-1 text-sm text-slate-700">
        Cấp {level.level} · {level.nameVi} · {TOPICS[exercise.topic]} · Bài {exercise.order}/6
        {completed && <span className="ml-2 font-semibold text-indigo-700">· Đã hoàn thành ✓</span>}
      </p>

      {status && !feedbackReady && (
        <div role="status" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
          <p className="font-semibold">Chưa bật góp ý bằng AI</p>
          <p>
            Server chưa có khóa API. Bạn vẫn học được bình thường: ghi âm và nghe lại, xem cụm từ gợi ý, đối chiếu
            câu mẫu và đánh dấu hoàn thành.
          </p>
        </div>
      )}

      <section aria-labelledby="task" className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
        <h2 id="task" className="text-sm font-semibold uppercase tracking-wide text-indigo-800">
          Bối cảnh
        </h2>
        <p className="mt-1 text-slate-900">{exercise.contextVi}</p>
        <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-indigo-800">Yêu cầu luyện nói</h3>
        <p className="mt-1 font-medium text-slate-900">{exercise.taskVi}</p>
      </section>

      <div className="mt-4 grid gap-3">
        <Disclosure title="Cụm từ gợi ý">
          <ul className="grid gap-2">
            {exercise.phrases.map((p, i) => (
              <li key={p.en} className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <span lang="en" className="block font-semibold text-indigo-700">
                    {p.en}
                  </span>
                  <Ipa>{ipa.phrases[i]}</Ipa>
                  <span className="block text-slate-700">{p.vi}</span>
                </div>
                <SpeakButton speech={speech} text={p.en} id={`phrase-${i}`} label={p.en} />
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Luyện nghe">
          <ListeningPractice
            exercise={exercise}
            options={listeningOptions}
            speech={speech}
            saved={hydrated ? progress.listening[exercise.id] : undefined}
            onSave={(kind, score) => saveListening(exercise.id, kind, score)}
          />
        </Disclosure>
        <Disclosure title="Câu trả lời mẫu">
          <p lang="en" className="text-lg font-medium text-indigo-700">
            {exercise.sampleEn}
          </p>
          <Ipa className="mt-1">{ipa.sample}</Ipa>
          <p className="mt-2 text-slate-700">{exercise.sampleVi}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <SpeakButton speech={speech} text={exercise.sampleEn} id="sample" label="câu trả lời mẫu">
              Nghe mẫu
            </SpeakButton>
            <SpeakButton speech={speech} text={exercise.sampleEn} id="sample-slow" label="câu trả lời mẫu" slow>
              Nghe chậm
            </SpeakButton>
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-900">Ý cần truyền đạt</h3>
          <ul className="mt-1 list-disc pl-5 text-slate-700">
            {exercise.keyPoints.map((k) => (
              <li key={k.id}>{k.vi}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">
            Đây chỉ là một cách diễn đạt tham khảo. Cách nói khác vẫn đúng nếu truyền đạt đủ các ý trên.
            Phiên âm IPA theo giọng Mỹ, ghép từng từ (chưa tính nối âm giữa các từ).
          </p>
        </Disclosure>
      </div>

      {retryPrompt && (
        <section
          aria-labelledby="retry"
          className="mt-5 rounded-xl border border-indigo-300 bg-white p-4"
        >
          <h2 id="retry" className="font-semibold text-indigo-800">
            Luyện lại
          </h2>
          <p className="mt-1 text-slate-900">{retryPrompt}</p>
        </section>
      )}

      {/* ───────── Ghi âm ───────── */}
      <section aria-labelledby="recording" className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
        <h2 id="recording" className="font-semibold text-slate-900">
          Ghi âm câu trả lời
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          Tối đa {MAX_RECORD_SECONDS} giây. Bản ghi chỉ ở trên máy bạn cho đến khi bạn bấm “Chép lời”.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!recording ? (
            <button
              type="button"
              onClick={recorder.start}
              disabled={requestingMic || busy}
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-indigo-600 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              <span aria-hidden className="size-4 rounded-full bg-white" />
              {requestingMic
                ? "Đang xin quyền micro…"
                : recorder.state === "recorded"
                  ? "Ghi lại"
                  : "Bắt đầu ghi âm"}
            </button>
          ) : (
            <button
              type="button"
              onClick={recorder.stop}
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-rose-600 px-6 py-3 text-base font-semibold text-white hover:bg-rose-700"
            >
              <span aria-hidden className="size-4 animate-pulse rounded-sm bg-white" />
              Dừng ghi
            </button>
          )}

          <p
            className={`font-mono text-lg tabular-nums ${recording ? "font-semibold text-rose-700" : "text-slate-700"}`}
            aria-label="Thời gian ghi âm"
          >
            {formatTime(recorder.seconds)} / {formatTime(MAX_RECORD_SECONDS)}
          </p>
        </div>

        <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm font-medium text-slate-800">
          {recording && "Đang ghi âm… Nói bằng tiếng Anh, bấm “Dừng ghi” khi xong."}
          {recorder.state === "recorded" && !transcribing && "Đã ghi xong. Bạn có thể nghe lại, ghi lại hoặc chép lời."}
          {transcribing && "Đang chép lời…"}
        </p>

        {recorder.message && (
          <p role="alert" className="mt-2 rounded-lg border border-rose-300 bg-rose-50 p-3 text-sm text-rose-900">
            {recorder.message}
          </p>
        )}

        {recorder.recording && (
          <div className="mt-3">
            <audio controls src={recorder.recording.url} className="w-full" aria-label="Nghe lại bản ghi của bạn" />
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={transcribe}
                disabled={busy || !transcriptionReady}
                className="min-h-11 rounded-lg border border-indigo-600 px-4 py-2 font-semibold text-indigo-700 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-500 disabled:hover:bg-transparent"
              >
                {transcribing ? "Đang chép lời…" : "Chép lời bản ghi"}
              </button>
              <button
                type="button"
                onClick={recorder.discard}
                disabled={busy}
                className="min-h-11 rounded-lg px-4 py-2 font-medium text-slate-700 underline hover:text-slate-900 disabled:text-slate-400"
              >
                Xóa bản ghi
              </button>
            </div>
            {status && !transcriptionReady && (
              <p className="mt-2 text-sm text-slate-700">
                Chép lời chưa được bật (server chưa có khóa API). Hãy nghe lại và nhập câu trả lời bằng tay bên dưới.
              </p>
            )}
          </div>
        )}

        {transcribeError && (
          <p role="alert" className="mt-3 rounded-lg border border-rose-300 bg-rose-50 p-3 text-sm text-rose-900">
            {transcribeError}
          </p>
        )}
      </section>

      {/* ───────── Câu trả lời ───────── */}
      <section aria-labelledby="answer-section" className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <h2 id="answer-section" className="font-semibold text-slate-900">
          Câu trả lời của bạn
        </h2>
        {transcribeNote && <p className="mt-1 text-sm text-slate-700">{transcribeNote}</p>}
        <label htmlFor="answer" className="mt-2 block text-sm font-medium text-slate-800">
          Nhập hoặc sửa bản chép lời (tiếng Anh)
        </label>
        <textarea
          id="answer"
          ref={answerRef}
          lang="en"
          value={answer}
          onChange={(e) => setAnswer(e.target.value.slice(0, MAX_ANSWER_CHARS))}
          rows={5}
          maxLength={MAX_ANSWER_CHARS}
          spellCheck
          disabled={transcribing}
          placeholder="Type your answer in English…"
          className="mt-1 w-full rounded-lg border border-slate-400 bg-white p-3 text-base text-indigo-700 placeholder:text-slate-500 focus:border-indigo-600 disabled:bg-slate-100"
        />
        <p className="mt-1 text-right text-sm text-slate-600">
          {answer.length}/{MAX_ANSWER_CHARS}
        </p>

        <button
          type="button"
          onClick={getFeedback}
          disabled={busy || trimmed.length < 3 || !feedbackReady}
          className="mt-2 min-h-12 w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto"
        >
          {requesting ? "Đang nhận góp ý…" : "Nhận góp ý"}
        </button>
        {status && !feedbackReady && (
          <p className="mt-2 text-sm text-slate-700">
            Nút này cần cấu hình AI. Trong lúc đó, hãy đối chiếu với câu mẫu ở trên.
          </p>
        )}
        {feedbackError && (
          <p role="alert" className="mt-3 rounded-lg border border-rose-300 bg-rose-50 p-3 text-sm text-rose-900">
            {feedbackError}
          </p>
        )}
      </section>

      {/* ───────── Góp ý ───────── */}
      {feedback && (
        <section
          aria-labelledby="feedback"
          className="mt-4 rounded-xl border-2 border-indigo-300 bg-white p-4"
        >
          <h2 id="feedback" className="text-lg font-semibold text-indigo-800">
            Góp ý
          </h2>
          <p className="mt-2 text-slate-900">{feedback.summaryVi}</p>

          <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-700">Ý đã truyền đạt</h3>
          <ul className="mt-1 grid gap-1">
            {exercise.keyPoints.map((k) => {
              const covered = feedback.coveredPoints.find((c) => c.id === k.id)?.covered ?? false;
              return (
                <li key={k.id} className="flex gap-2 text-slate-900">
                  <span aria-hidden className={covered ? "font-bold text-indigo-700" : "font-bold text-slate-500"}>
                    {covered ? "✓" : "○"}
                  </span>
                  <span>
                    {k.vi} <span className="text-sm text-slate-700">({covered ? "đã có" : "còn thiếu"})</span>
                  </span>
                </li>
              );
            })}
          </ul>

          {feedback.tips.length > 0 && (
            <>
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-700">Nên cải thiện</h3>
              <ul className="mt-1 grid gap-3">
                {feedback.tips.map((t, i) => (
                  <li key={i} className="rounded-lg bg-slate-50 p-3">
                    <p lang="en" className="font-semibold text-indigo-700">
                      {t.exampleEn}
                    </p>
                    <Ipa>{t.exampleIpa}</Ipa>
                    <p className="mt-1 text-slate-700">{t.explanationVi}</p>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-700">
            Phiên bản tự nhiên hơn (giữ nguyên ý của bạn)
          </h3>
          <div className="mt-1 rounded-lg bg-indigo-50 p-3">
            <p lang="en" className="text-indigo-700">
              {feedback.improvedAnswerEn}
            </p>
            <Ipa className="mt-1">{feedback.improvedAnswerIpa}</Ipa>
          </div>
        </section>
      )}

      {/* ───────── Hành động ───────── */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={retry}
          disabled={busy}
          className="min-h-12 rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-slate-50 disabled:text-slate-400"
        >
          Luyện lại
        </button>
        {completed ? (
          <button
            type="button"
            onClick={() => unmarkCompleted(exercise.id)}
            className="min-h-12 rounded-lg border border-indigo-600 bg-indigo-50 px-5 py-3 font-semibold text-indigo-800 hover:bg-indigo-100"
            aria-pressed="true"
          >
            ✓ Đã hoàn thành (bấm để bỏ)
          </button>
        ) : (
          <button
            type="button"
            onClick={() => markCompleted(exercise.id)}
            className="min-h-12 rounded-lg border border-indigo-600 px-5 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
            aria-pressed="false"
          >
            Đánh dấu hoàn thành
          </button>
        )}
        {nextId ? (
          <Link
            href={`/lesson/${nextId}`}
            className="flex min-h-12 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 sm:ml-auto"
          >
            Bài tiếp theo →
          </Link>
        ) : (
          <Link
            href="/"
            className="flex min-h-12 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 sm:ml-auto"
          >
            Hoàn tất chương trình · Về tổng quan
          </Link>
        )}
      </div>
    </article>
  );
}
