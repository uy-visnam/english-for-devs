"use client";

import Link from "next/link";
import { TOPICS } from "@/data/exercises";
import { TOPIC_ORDER } from "@/data/types";
import type { Exercise, LevelInfo } from "@/data/types";
import { useProgress } from "@/lib/progress";

export function LessonList({ level, lessons }: { level: LevelInfo; lessons: Exercise[] }) {
  const { progress, hydrated } = useProgress();
  const isDone = (id: string) => hydrated && Boolean(progress.completed[id]);
  const done = lessons.filter((e) => isDone(e.id)).length;

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-sm text-slate-700">
        <Link href="/" className="underline hover:text-indigo-700">
          Tổng quan
        </Link>{" "}
        / Cấp {level.level}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">
        Cấp {level.level}: {level.nameVi}
      </h1>
      <p className="mt-1 text-slate-700">{level.formVi}.</p>
      <p className="mt-1 text-slate-700">
        Đã hoàn thành {done}/{lessons.length} bài.
      </p>

      {TOPIC_ORDER.map((topic) => {
        const group = lessons.filter((e) => e.topic === topic);
        const groupDone = group.filter((e) => isDone(e.id)).length;
        const headingId = `group-${topic}`;
        return (
          <section key={topic} aria-labelledby={headingId} className="mt-8">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id={headingId} className="font-semibold text-slate-900">
                {TOPICS[topic]}
              </h2>
              <span className="whitespace-nowrap text-sm text-slate-700">
                {groupDone}/{group.length}
              </span>
            </div>
            <ol className="mt-3 grid gap-2">
              {group.map((e) => {
                const finished = isDone(e.id);
                return (
                  <li key={e.id}>
                    <Link
                      href={`/lesson/${e.id}`}
                      className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <span
                        aria-hidden
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                          finished ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {finished ? "✓" : e.order}
                      </span>
                      <span className="min-w-0 flex-1 font-medium text-slate-900">
                        {e.titleVi}
                        {e.order === 6 && (
                          <span className="ml-2 text-sm font-normal text-slate-700">(tổng hợp)</span>
                        )}
                      </span>
                      <span className="whitespace-nowrap text-sm text-slate-700">
                        {finished ? "Đã xong" : "Chưa học"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
