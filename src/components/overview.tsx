"use client";

import Link from "next/link";
import { EXERCISES, LEVELS, getExercisesByLevel } from "@/data/exercises";
import { pickContinue, useProgress } from "@/lib/progress";

export function Overview() {
  const { progress, hydrated } = useProgress();
  const total = EXERCISES.length;
  const doneCount = hydrated ? Object.keys(progress.completed).length : 0;
  const percent = Math.round((doneCount / total) * 100);
  const cont = pickContinue(progress);

  const label =
    cont.state === "start"
      ? "Bắt đầu bài đầu tiên"
      : cont.state === "all-done"
        ? "Ôn lại từ bài đầu tiên"
        : "Tiếp tục học";

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">Luyện nói tiếng Anh cho công việc</h1>
      <p className="mt-2 text-slate-700">
        150 bài theo 5 cấp, mỗi cấp có 5 nhóm chủ đề và 6 bài mỗi nhóm: từ đọc một câu ngắn đến trình bày quyết định và đánh đổi với đồng nghiệp.
      </p>

      <section aria-labelledby="progress" className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="progress" className="font-semibold text-slate-900">
            Tiến độ chung
          </h2>
          <p className="text-slate-700">
            {doneCount}/{total} bài ({percent}%)
          </p>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={doneCount}
          aria-label="Tiến độ chung"
          className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200"
        >
          <div className="h-full bg-indigo-600" style={{ width: `${percent}%` }} />
        </div>

        <Link
          href={`/lesson/${cont.exercise.id}`}
          className="mt-5 flex min-h-12 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-700"
        >
          {label}
        </Link>
        <p className="mt-2 text-sm text-slate-700">
          Bài: <span className="font-medium">{cont.exercise.titleVi}</span> (Cấp {cont.exercise.level})
        </p>
      </section>

      <h2 className="mt-8 font-semibold text-slate-900">5 cấp độ</h2>
      <ul className="mt-3 grid gap-3">
        {LEVELS.map((l) => {
          const lessons = getExercisesByLevel(l.level);
          const done = hydrated ? lessons.filter((e) => progress.completed[e.id]).length : 0;
          return (
            <li key={l.level}>
              <Link
                href={`/level/${l.level}`}
                className="block rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-300 hover:bg-indigo-50/40"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold text-slate-900">
                    Cấp {l.level}: {l.nameVi}
                  </h3>
                  <span className="whitespace-nowrap text-sm text-slate-700">
                    {done}/{lessons.length} bài
                  </span>
                </div>
                <p className="mt-1 text-slate-700">{l.descriptionVi}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
