"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/data/types";
import type { ListeningScores } from "@/lib/progress";
import { compareDictation, splitSentences, type DictationResult } from "@/lib/sentences";
import type { ListeningOption } from "@/lib/listening";
import type { Speech } from "@/lib/use-speech";
import { SpeakButton } from "./speak-button";
import { VoiceSettings } from "./voice-settings";

type Mode = "dictation" | "understanding";

export function ListeningPractice({
  exercise,
  options,
  speech,
  saved,
  onSave,
}: {
  exercise: Exercise;
  options: ListeningOption[];
  speech: Speech;
  saved: ListeningScores | undefined;
  onSave: (kind: keyof ListeningScores, score: number) => void;
}) {
  const [mode, setMode] = useState<Mode>("dictation");

  // Không có giọng đọc thì bài luyện nghe vô nghĩa: chỉ hiện thông báo, không hiện bài tập.
  if (!speech.supported) return <VoiceSettings speech={speech} />;

  return (
    <div className="grid gap-4">
      <p className="text-slate-700">
        Nghe câu mẫu <strong>mà không nhìn chữ</strong>, rồi làm một trong hai bài dưới đây. Mở “Câu trả lời mẫu” sau khi
        làm xong để đối chiếu.
      </p>
      <p className="text-sm text-slate-700">
        Muốn đổi giọng đọc hoặc tốc độ? Bấm nút Cài đặt (⚙) ở đầu trang.
      </p>

      {saved && (saved.dictation !== undefined || saved.understanding !== undefined) && (
        <p className="text-sm text-slate-700">
          Điểm tốt nhất của bạn:
          {saved.dictation !== undefined && <> nghe và gõ lại <strong>{saved.dictation}%</strong></>}
          {saved.dictation !== undefined && saved.understanding !== undefined && " ·"}
          {saved.understanding !== undefined && <> nghe hiểu ý <strong>{saved.understanding}%</strong></>}
        </p>
      )}

      <div role="group" aria-label="Chọn bài luyện nghe" className="flex flex-wrap gap-2">
        {(
          [
            ["dictation", "Nghe và gõ lại"],
            ["understanding", "Nghe hiểu ý"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => {
              speech.stop();
              setMode(value);
            }}
            className={`min-h-11 rounded-lg border px-4 text-sm font-semibold ${
              mode === value
                ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "dictation" ? (
        <Dictation exercise={exercise} speech={speech} onFinish={(score) => onSave("dictation", score)} />
      ) : (
        <Understanding
          exercise={exercise}
          options={options}
          speech={speech}
          onFinish={(score) => onSave("understanding", score)}
        />
      )}
    </div>
  );
}

/* ───────────── Nghe và gõ lại ───────────── */

function Dictation({
  exercise,
  speech,
  onFinish,
}: {
  exercise: Exercise;
  speech: Speech;
  onFinish: (score: number) => void;
}) {
  const sentences = useMemo(() => splitSentences(exercise.sampleEn), [exercise.sampleEn]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<DictationResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const current = sentences[index];

  function check() {
    if (!typed.trim()) return;
    speech.stop();
    setResult(compareDictation(current, typed));
  }

  function next() {
    if (!result) return;
    const all = [...scores, result.accuracy];
    setScores(all);
    if (index + 1 >= sentences.length) {
      setFinished(true);
      onFinish(Math.round(all.reduce((a, b) => a + b, 0) / all.length));
    } else {
      setIndex(index + 1);
      setTyped("");
      setResult(null);
    }
  }

  function restart() {
    speech.stop();
    setIndex(0);
    setTyped("");
    setResult(null);
    setScores([]);
    setFinished(false);
  }

  if (finished) {
    const average = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    return (
      <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-4" role="status">
        <p className="text-lg font-semibold text-indigo-800">Kết quả nghe và gõ lại: {average}%</p>
        <ul className="mt-2 grid gap-1 text-sm text-slate-800">
          {scores.map((s, i) => (
            <li key={i}>
              Câu {i + 1}: <strong>{s}%</strong>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-slate-700">
          {average >= 90
            ? "Rất tốt. Bạn nghe được gần như toàn bộ."
            : average >= 60
              ? "Khá. Hãy nghe lại các câu bị sai ở tốc độ chậm rồi thử lại."
              : "Hãy thử nghe ở tốc độ chậm và nghe từng cụm nhiều lần hơn."}
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-3 min-h-11 rounded-lg border border-indigo-600 px-4 font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Làm lại
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <p className="text-sm font-medium text-slate-800">
        Câu {index + 1}/{sentences.length}
      </p>
      <div className="flex flex-wrap gap-2">
        <SpeakButton speech={speech} text={current} id={`dict-${index}`} label={`câu ${index + 1}`}>
          Nghe câu này
        </SpeakButton>
        <SpeakButton speech={speech} text={current} id={`dict-slow-${index}`} label={`câu ${index + 1}`} slow>
          Nghe chậm
        </SpeakButton>
      </div>

      <div>
        <label htmlFor={`dictation-${index}`} className="block text-sm font-medium text-slate-800">
          Gõ lại câu bạn nghe được (tiếng Anh)
        </label>
        <textarea
          id={`dictation-${index}`}
          lang="en"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          disabled={result !== null}
          rows={3}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          autoComplete="off"
          placeholder="Type what you hear…"
          className="mt-1 w-full rounded-lg border border-slate-400 bg-white p-3 text-base text-indigo-700 placeholder:text-slate-500 focus:border-indigo-600 disabled:bg-slate-100"
        />
      </div>

      {!result ? (
        <button
          type="button"
          onClick={check}
          disabled={!typed.trim()}
          className="min-h-12 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-fit"
        >
          Kiểm tra
        </button>
      ) : (
        <div role="status" className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="font-semibold text-slate-900">
            Đúng {result.matched}/{result.total} từ ({result.accuracy}%)
          </p>
          <p lang="en" className="leading-8 text-slate-900">
            {result.tokens.map((t, i) => (
              <span key={i}>
                {t.matched === false ? (
                  <span className="rounded bg-rose-100 px-1 font-semibold text-rose-900 underline decoration-wavy">
                    {t.text}
                    <span className="sr-only"> (chưa nghe đúng)</span>
                  </span>
                ) : (
                  <span className="text-indigo-700">{t.text}</span>
                )}{" "}
              </span>
            ))}
          </p>
          {result.tokens.some((t) => t.matched === false) && (
            <p className="text-sm text-slate-700">Từ gạch chân đỏ là từ bạn chưa nghe đúng hoặc còn thiếu.</p>
          )}
          {result.extras.length > 0 && (
            <p className="text-sm text-slate-700">
              Bạn gõ thừa hoặc nhầm: <span lang="en" className="font-medium">{result.extras.join(", ")}</span>
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <SpeakButton speech={speech} text={current} id={`dict-again-${index}`} label={`nghe lại câu ${index + 1}`}>
              Nghe lại
            </SpeakButton>
            <button
              type="button"
              onClick={next}
              className="min-h-11 rounded-lg bg-indigo-600 px-4 font-semibold text-white hover:bg-indigo-700"
            >
              {index + 1 >= sentences.length ? "Xem kết quả" : "Câu tiếp theo →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────── Nghe hiểu ý ───────────── */

function Understanding({
  exercise,
  options,
  speech,
  onFinish,
}: {
  exercise: Exercise;
  options: ListeningOption[];
  speech: Speech;
  onFinish: (score: number) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);

  const score = Math.round((options.filter((o) => selected.has(o.id) === o.correct).length / options.length) * 100);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function check() {
    speech.stop();
    setChecked(true);
    onFinish(score);
  }

  function restart() {
    setSelected(new Set());
    setChecked(false);
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <SpeakButton speech={speech} text={exercise.sampleEn} id="understand" label="cả đoạn mẫu">
          Nghe cả đoạn
        </SpeakButton>
        <SpeakButton speech={speech} text={exercise.sampleEn} id="understand-slow" label="cả đoạn mẫu" slow>
          Nghe chậm
        </SpeakButton>
      </div>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium text-slate-800">
          Chọn tất cả các ý người nói đã nhắc tới (có thể có ý không được nhắc):
        </legend>
        {options.map((o) => {
          const isSelected = selected.has(o.id);
          const right = isSelected === o.correct;
          return (
            <label
              key={o.id}
              className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-3 ${
                checked
                  ? right
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-rose-300 bg-rose-50"
                  : "border-slate-300 bg-white hover:bg-slate-50"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                disabled={checked}
                onChange={() => toggle(o.id)}
                className="mt-1 size-5 accent-indigo-600"
              />
              <span className="text-slate-900">
                {o.text}
                {checked && (
                  <span className="mt-1 block text-sm font-medium text-slate-800">
                    {o.correct
                      ? isSelected
                        ? "✓ Đúng, người nói có nhắc ý này."
                        : "✗ Bạn bỏ sót: người nói có nhắc ý này."
                      : isSelected
                        ? "✗ Sai: người nói không nhắc ý này."
                        : "✓ Đúng, ý này không được nhắc."}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </fieldset>

      {!checked ? (
        <button
          type="button"
          onClick={check}
          className="min-h-12 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 sm:w-fit"
        >
          Kiểm tra
        </button>
      ) : (
        <div role="status" className="grid gap-2">
          <p className="text-lg font-semibold text-indigo-800">Kết quả nghe hiểu ý: {score}%</p>
          <div className="flex flex-wrap gap-2">
            <SpeakButton speech={speech} text={exercise.sampleEn} id="understand-again" label="nghe lại cả đoạn">
              Nghe lại
            </SpeakButton>
            <button
              type="button"
              onClick={restart}
              className="min-h-11 rounded-lg border border-indigo-600 px-4 font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              Làm lại
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
