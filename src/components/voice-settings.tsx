"use client";

import { useId } from "react";
import { recommendedVoiceLabel, type Speech } from "@/lib/use-speech";

/** Chọn giọng đọc và tốc độ. Dùng chung một state `speech` nên các nơi hiển thị luôn đồng bộ. */
export function VoiceSettings({ speech, stacked = false }: { speech: Speech; stacked?: boolean }) {
  const selectId = useId();
  if (!speech.supported) {
    return (
      <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
        Trình duyệt này không hỗ trợ giọng đọc mẫu. Hãy thử Chrome, Edge hoặc Safari bản mới. Bạn vẫn xem được câu mẫu và
        phiên âm.
      </p>
    );
  }
  // speech.voices đã sắp theo điểm: Guy đứng trước Google US English.
  const recommended = speech.voices.filter((v) => recommendedVoiceLabel(v));
  const others = speech.voices.filter((v) => !recommendedVoiceLabel(v));
  return (
    <div className={`grid gap-3 rounded-lg bg-slate-50 p-3 ${stacked ? "" : "sm:grid-cols-[1fr_auto] sm:items-end"}`}>
      <div>
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-800">
          Giọng đọc (tiếng Anh Mỹ)
        </label>
        {speech.voices.length > 0 ? (
          <select
            id={selectId}
            value={speech.voiceUri}
            onChange={(e) => speech.setVoiceUri(e.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-400 bg-white px-2 text-sm text-slate-900"
          >
            {recommended.length > 0 && (
              <optgroup label="Giọng khuyên dùng">
                {recommended.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {recommendedVoiceLabel(v)}
                  </option>
                ))}
              </optgroup>
            )}
            {others.length > 0 && (
              <optgroup label={recommended.length > 0 ? "Giọng khác trên thiết bị" : "Giọng trên thiết bị"}>
                {others.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        ) : (
          <p id={selectId} className="mt-1 text-sm text-slate-700">
            Chưa thấy giọng tiếng Anh nào trên thiết bị, sẽ dùng giọng mặc định của trình duyệt.
          </p>
        )}
      </div>
      {speech.voices.length > 0 && recommended.length === 0 && (
        <p className="text-sm text-slate-700">
          Thiết bị này chưa có giọng Guy hoặc Google US English. Guy thường có sẵn trong Microsoft Edge (Windows), Google
          US English thường có trong Chrome.
        </p>
      )}
      <div role="group" aria-label="Tốc độ đọc" className="flex gap-2">
        {(["normal", "slow"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={speech.speed === value}
            onClick={() => speech.setSpeed(value)}
            className={`min-h-11 rounded-lg border px-3 text-sm font-medium ${
              speech.speed === value
                ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {value === "normal" ? "Bình thường" : "Chậm"}
          </button>
        ))}
      </div>
    </div>
  );
}
