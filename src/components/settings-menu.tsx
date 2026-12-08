"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useSpeech } from "@/lib/use-speech";
import { SpeakButton } from "./speak-button";
import { VoiceSettings } from "./voice-settings";

const PREVIEW_TEXT = "Hi, this is how I sound. Let's practice English together.";

/** Nút Cài đặt (⚙) trên header: mở bảng chọn giọng đọc, tốc độ và nghe thử. */
export function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const speech = useSpeech(); // dùng chung kho ngoài với trang bài nên các nơi luôn đồng bộ
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Cài đặt giọng đọc"
        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border text-slate-700 hover:bg-slate-100 md:size-10 ${
          open ? "border-indigo-500 bg-indigo-50 text-indigo-800" : "border-slate-300 bg-white"
        }`}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>

      {open && (
        <section
          id={panelId}
          aria-label="Cài đặt giọng đọc"
          className="absolute inset-x-0 top-full z-40 border-b border-slate-200 bg-white p-4 shadow-lg md:inset-x-3 md:top-16 md:rounded-xl md:border"
        >
          <h2 className="mb-3 font-semibold text-slate-900">Cài đặt giọng đọc</h2>
          <VoiceSettings speech={speech} stacked />
          {speech.supported && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SpeakButton speech={speech} text={PREVIEW_TEXT} id="voice-preview" label="thử giọng đọc">
                Nghe thử giọng
              </SpeakButton>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            className="mt-3 min-h-11 rounded-lg px-3 text-sm font-medium text-slate-700 underline hover:text-slate-900"
          >
            Đóng
          </button>
        </section>
      )}
    </div>
  );
}
