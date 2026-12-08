export const FEEDBACK_MODEL = process.env.ANTHROPIC_MODEL?.trim() || "claude-opus-5-5";
export const TRANSCRIPTION_MODEL =
  process.env.OPENAI_TRANSCRIPTION_MODEL?.trim() || "gpt-transcribe";

export function feedbackConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

export function transcriptionConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

export const MAX_ANSWER_CHARS = 1200;
export const MIN_ANSWER_CHARS = 3;
/** Giới hạn của nhà cung cấp là 25 MB. Ta đặt thấp hơn một chút. */
export const MAX_AUDIO_BYTES = 20 * 1024 * 1024;
