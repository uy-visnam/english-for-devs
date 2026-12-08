"use client";

import type { Speech } from "@/lib/use-speech";

/** Nút nghe mẫu: bấm để đọc, bấm lần nữa để dừng. Ẩn khi trình duyệt không hỗ trợ giọng đọc. */
export function SpeakButton({
  speech,
  text,
  id,
  label,
  slow = false,
  children,
  className = "",
}: {
  speech: Speech;
  text: string;
  /** Khóa duy nhất để biết nút nào đang phát. */
  id: string;
  /** Mô tả cho trình đọc màn hình, ví dụ nội dung câu. */
  label: string;
  slow?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  if (!speech.supported) return null;
  const playing = speech.playingKey === id;
  return (
    <button
      type="button"
      onClick={() => (playing ? speech.stop() : speech.speak(text, id, { slow }))}
      aria-pressed={playing}
      aria-label={`${playing ? "Dừng" : slow ? "Nghe chậm" : "Nghe"}: ${label}`}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-indigo-300 bg-white px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 ${
        playing ? "bg-indigo-50" : ""
      } ${className}`}
    >
      {playing ? (
        <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] fill-current">
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-[18px] fill-none stroke-current"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
      {children}
    </button>
  );
}
