"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LEVELS, getExercise, getExercisesByLevel } from "@/data/exercises";
import { useProgress } from "@/lib/progress";

export function LevelNav() {
  const pathname = usePathname();
  const { progress, hydrated } = useProgress();
  const listRef = useRef<HTMLUListElement>(null);

  // Cấp "đang xem": từ URL /level/N hoặc từ bài /lesson/<id>.
  let activeLevel: number | null = null;
  const levelMatch = pathname.match(/^\/level\/(\d)/);
  const lessonMatch = pathname.match(/^\/lesson\/([^/]+)/);
  if (levelMatch) activeLevel = Number(levelMatch[1]);
  else if (lessonMatch) activeLevel = getExercise(decodeURIComponent(lessonMatch[1]))?.level ?? null;

  // Trên mobile thanh cấp cuộn ngang: đưa mục đang active vào giữa vùng nhìn thấy.
  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    const listBox = list.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    const target = list.scrollLeft + (activeBox.left - listBox.left) - (listBox.width - activeBox.width) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: "auto" });
  }, [activeLevel]);

  return (
    <nav aria-label="Các cấp độ" className="-mx-4 mt-2 px-4 pb-2 md:mx-0 md:mt-6 md:px-0 md:pb-6">
      {/* px/py nhỏ để viền và vòng focus không bị overflow cắt; thanh cuộn mảnh luôn hiện để biết còn mục khác. */}
      <ul
        ref={listRef}
        className="thin-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0 md:pt-0"
      >
        {LEVELS.map((l) => {
          const lessons = getExercisesByLevel(l.level);
          const done = hydrated ? lessons.filter((e) => progress.completed[e.id]).length : 0;
          const active = activeLevel === l.level;
          return (
            <li key={l.level} className="shrink-0">
              <Link
                href={`/level/${l.level}`}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                    : "border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-100"
                }`}
              >
                <span className="whitespace-nowrap font-semibold">Cấp {l.level}</span>
                <span className="hidden text-slate-600 md:inline">{l.nameVi}</span>
                <span className="ml-auto whitespace-nowrap text-slate-600" aria-label={`${done} trên ${lessons.length} bài đã xong`}>
                  {done}/{lessons.length}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
