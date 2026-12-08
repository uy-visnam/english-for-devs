"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EXERCISES } from "@/data/exercises";

const KEY = "tacd:progress:v1";

export type Progress = {
  /** id bài → thời điểm đánh dấu hoàn thành (ms). */
  completed: Record<string, number>;
  /** Bài mở gần nhất. */
  lastId: string | null;
};

const EMPTY: Progress = { completed: {}, lastId: null };

let cachedRaw: string | null | undefined;
let cachedValue: Progress = EMPTY;
const listeners = new Set<() => void>();

// Dùng khi localStorage bị chặn: giữ tiến độ trong bộ nhớ cho phiên hiện tại.
let memoryRaw: string | null = null;

function readRaw(): string | null {
  if (memoryRaw !== null) return memoryRaw;
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw) as Partial<Progress>;
    const known = new Set(EXERCISES.map((e) => e.id));
    const completed: Record<string, number> = {};
    for (const [id, at] of Object.entries(data.completed ?? {})) {
      if (known.has(id) && typeof at === "number") completed[id] = at;
    }
    const lastId = typeof data.lastId === "string" && known.has(data.lastId) ? data.lastId : null;
    return { completed, lastId };
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): Progress {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw);
  }
  return cachedValue;
}

function getServerSnapshot(): Progress {
  return EMPTY;
}

function write(next: Progress) {
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, raw);
    memoryRaw = null;
  } catch {
    memoryRaw = raw;
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const subscribeHydrated = () => () => {};

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // false khi render phía server / lúc hydrate; true sau đó. Tránh nhấp nháy sai số liệu.
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false,
  );

  const markCompleted = useCallback((id: string) => {
    const cur = getSnapshot();
    write({ completed: { ...cur.completed, [id]: Date.now() }, lastId: id });
  }, []);

  const unmarkCompleted = useCallback((id: string) => {
    const cur = getSnapshot();
    const rest = { ...cur.completed };
    delete rest[id];
    write({ completed: rest, lastId: cur.lastId });
  }, []);

  const setLast = useCallback((id: string) => {
    const cur = getSnapshot();
    if (cur.lastId !== id) write({ ...cur, lastId: id });
  }, []);

  return { progress, hydrated, markCompleted, unmarkCompleted, setLast };
}

/** Bài nên học tiếp: bài đang mở dở, nếu không thì bài chưa xong đầu tiên theo thứ tự. */
export function pickContinue(progress: Progress) {
  const done = progress.completed;
  const last = progress.lastId ? EXERCISES.find((e) => e.id === progress.lastId) : undefined;
  if (last && !done[last.id]) return { exercise: last, state: "resume" as const };
  const next = EXERCISES.find((e) => !done[e.id]);
  if (next) {
    const started = Object.keys(done).length > 0;
    return { exercise: next, state: started ? ("next" as const) : ("start" as const) };
  }
  return { exercise: EXERCISES[0], state: "all-done" as const };
}
