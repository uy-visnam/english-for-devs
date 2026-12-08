"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { speechText, splitSentences } from "./sentences";

const VOICE_KEY = "tacd:voice:v1";
const RATE_KEY = "tacd:rate:v1";

export type SpeechSpeed = "normal" | "slow";
const RATE_VALUE: Record<SpeechSpeed, number> = { normal: 0.95, slow: 0.7 };

/** Giọng "lạ" trên macOS/iOS không phù hợp để học (giọng hài, giọng robot). */
const NOVELTY =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy/i;
const PREFERRED = /samantha|ava|allison|zoe|nicky|evan|aria|jenny|michelle|emma|ana|guy|andrew|brian|google us english|siri/i;
const HIGH_QUALITY = /natural|neural|premium|enhanced|online/i;

/** Hai giọng được khuyên dùng. Guy (nam) có trong Microsoft Edge; Google US English có trong Chrome. */
const GUY = /\bguy\b/i;
const GOOGLE_US = /google us english/i;

/** Nhãn dễ hiểu cho giọng được khuyên dùng; null nếu không phải giọng khuyên dùng. */
export function recommendedVoiceLabel(v: SpeechSynthesisVoice): string | null {
  if (!v.lang.replace("_", "-").toLowerCase().startsWith("en-us")) return null;
  if (GUY.test(v.name)) return "Guy (giọng nam, Mỹ)";
  if (GOOGLE_US.test(v.name)) return "Google US English";
  return null;
}

function scoreVoice(v: SpeechSynthesisVoice): number {
  const lang = v.lang.replace("_", "-");
  let s = 0;
  // Giọng khuyên dùng đứng đầu: Guy rồi đến Google US English (người học vẫn đổi được trong cài đặt).
  if (recommendedVoiceLabel(v) === "Guy (giọng nam, Mỹ)") s += 200;
  else if (recommendedVoiceLabel(v)) s += 150;
  if (lang === "en-US") s += 60;
  else if (lang.startsWith("en")) s += 10;
  if (NOVELTY.test(v.name)) s -= 200;
  if (PREFERRED.test(v.name)) s += 20;
  if (HIGH_QUALITY.test(v.name)) s += 30;
  return s;
}

const hasSynth = () => typeof window !== "undefined" && "speechSynthesis" in window;

/* ───────── Kho ngoài: danh sách giọng (nạp bất đồng bộ ở nhiều trình duyệt) ───────── */

const NO_VOICES: SpeechSynthesisVoice[] = [];
let voicesCache: SpeechSynthesisVoice[] = NO_VOICES;
let voicesKey = "";

function readVoices(): SpeechSynthesisVoice[] {
  if (!hasSynth()) return NO_VOICES;
  const english = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith("en"))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a) || a.name.localeCompare(b.name));
  const key = english.map((v) => v.voiceURI).join("|");
  if (key !== voicesKey) {
    voicesKey = key;
    voicesCache = english.length ? english : NO_VOICES;
  }
  return voicesCache;
}

function subscribeVoices(listener: () => void) {
  if (!hasSynth()) return () => {};
  const synth = window.speechSynthesis;
  synth.addEventListener?.("voiceschanged", listener);
  return () => synth.removeEventListener?.("voiceschanged", listener);
}

/* ───────── Kho ngoài: lựa chọn giọng và tốc độ (localStorage) ───────── */

const prefListeners = new Set<() => void>();
const memoryPrefs: Record<string, string> = {}; // dùng khi localStorage bị chặn

function readPref(key: string): string {
  if (key in memoryPrefs) return memoryPrefs[key];
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function writePref(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    delete memoryPrefs[key];
  } catch {
    memoryPrefs[key] = value;
  }
  prefListeners.forEach((l) => l());
}

function subscribePrefs(listener: () => void) {
  prefListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === VOICE_KEY || e.key === RATE_KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    prefListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/* ───────── Phát âm ───────── */

// Chỉ một giọng được phát tại một thời điểm trên cả trang; token mới làm các lượt đọc cũ tự dừng.
let activeToken = 0;
const playingListeners = new Set<() => void>();
let playingKey: string | null = null;

function setPlaying(key: string | null) {
  if (playingKey === key) return;
  playingKey = key;
  playingListeners.forEach((l) => l());
}

function subscribePlaying(listener: () => void) {
  playingListeners.add(listener);
  return () => {
    playingListeners.delete(listener);
  };
}

const noopSubscribe = () => () => {};

export type Speech = ReturnType<typeof useSpeech>;

/**
 * Giọng đọc mẫu bằng Web Speech API của trình duyệt: miễn phí, không cần khóa API, chạy được khi ngoại tuyến.
 * Chất lượng giọng phụ thuộc thiết bị (iOS/macOS/Windows/Android thường có giọng Mỹ khá tự nhiên).
 */
export function useSpeech() {
  const supported = useSyncExternalStore(noopSubscribe, hasSynth, () => false);
  const voices = useSyncExternalStore(subscribeVoices, readVoices, () => NO_VOICES);
  const savedVoiceUri = useSyncExternalStore(subscribePrefs, () => readPref(VOICE_KEY), () => "");
  const speed: SpeechSpeed = useSyncExternalStore(
    subscribePrefs,
    () => (readPref(RATE_KEY) === "slow" ? "slow" : "normal"),
    () => "normal",
  );
  const current = useSyncExternalStore(subscribePlaying, () => playingKey, () => null);

  // Giọng đang dùng: giọng người học đã chọn (nếu còn), nếu không thì giọng tốt nhất.
  const activeVoice = voices.find((v) => v.voiceURI === savedVoiceUri) ?? voices[0] ?? null;

  // Rời trang thì dừng đọc.
  useEffect(
    () => () => {
      activeToken++;
      setPlaying(null);
      if (hasSynth()) window.speechSynthesis.cancel();
    },
    [],
  );

  const stop = useCallback(() => {
    activeToken++;
    if (hasSynth()) window.speechSynthesis.cancel();
    setPlaying(null);
  }, []);

  const speak = useCallback(
    (text: string, key: string, options?: { slow?: boolean }) => {
      if (!hasSynth()) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const token = ++activeToken;
      const rate = options?.slow ? RATE_VALUE.slow : RATE_VALUE[speed];
      // Đọc từng câu một: Chrome hay tự dừng giữa chừng với đoạn dài.
      const chunks = splitSentences(speechText(text));
      if (chunks.length === 0) {
        setPlaying(null);
        return;
      }
      setPlaying(key);
      let index = 0;
      const next = () => {
        if (token !== activeToken) return;
        if (index >= chunks.length) {
          setPlaying(null);
          return;
        }
        const utterance = new SpeechSynthesisUtterance(chunks[index++]);
        utterance.lang = "en-US";
        if (activeVoice) utterance.voice = activeVoice;
        utterance.rate = rate;
        utterance.onend = next;
        utterance.onerror = () => {
          if (token === activeToken) setPlaying(null);
        };
        synth.speak(utterance);
      };
      next();
    },
    [activeVoice, speed],
  );

  const setVoiceUri = useCallback((uri: string) => writePref(VOICE_KEY, uri), []);
  const setSpeed = useCallback((value: SpeechSpeed) => writePref(RATE_KEY, value), []);

  return {
    supported,
    voices,
    activeVoice,
    voiceUri: activeVoice?.voiceURI ?? "",
    setVoiceUri,
    speed,
    setSpeed,
    playingKey: current,
    speak,
    stop,
  };
}
