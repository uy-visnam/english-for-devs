"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EXERCISES } from "@/data/exercises";

const KEY = "tacd:progress:v1";

export type ListeningScores = { dictation?: number; understanding?: number };

export type Progress = {
  /** id bài → thời điểm đánh dấu hoàn thành (ms). */
  completed: Record<string, number>;
  /** Bài mở gần nhất. */
  lastId: string | null;
  /** id bài → điểm luyện nghe tốt nhất (0–100): nghe và gõ lại, nghe hiểu ý. */
  listening: Record<string, ListeningScores>;
};

const EMPTY: Progress = { completed: {}, lastId: null, listening: {} };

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
    const listening: Record<string, ListeningScores> = {};
    for (const [id, scores] of Object.entries(data.listening ?? {})) {
      if (!known.has(id) || !scores || typeof scores !== "object") continue;
      const { dictation, understanding } = scores as ListeningScores;
      const clean: ListeningScores = {};
      if (typeof dictation === "number") clean.dictation = Math.min(100, Math.max(0, dictation));
      if (typeof understanding === "number") clean.understanding = Math.min(100, Math.max(0, understanding));
      if (Object.keys(clean).length) listening[id] = clean;
    }
    return { completed, lastId, listening };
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
    write({ ...cur, completed: { ...cur.completed, [id]: Date.now() }, lastId: id });
  }, []);

  const unmarkCompleted = useCallback((id: string) => {
    const cur = getSnapshot();
    const rest = { ...cur.completed };
    delete rest[id];
    write({ ...cur, completed: rest });
  }, []);

  const setLast = useCallback((id: string) => {
    const cur = getSnapshot();
    if (cur.lastId !== id) write({ ...cur, lastId: id });
  }, []);

  /** Lưu điểm luyện nghe, chỉ giữ điểm cao nhất của từng loại. */
  const saveListening = useCallback((id: string, kind: keyof ListeningScores, score: number) => {
    const cur = getSnapshot();
    const prev = cur.listening[id] ?? {};
    const best = Math.max(prev[kind] ?? 0, Math.round(score));
    write({ ...cur, listening: { ...cur.listening, [id]: { ...prev, [kind]: best } } });
  }, []);

  return { progress, hydrated, markCompleted, unmarkCompleted, setLast, saveListening };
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
