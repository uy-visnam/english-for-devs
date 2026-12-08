/** Hàm thuần về câu tiếng Anh, dùng chung cho giọng đọc và bài luyện nghe. Không phụ thuộc trình duyệt. */

/**
 * Tách đoạn thành các câu. Câu quá ngắn (≤2 từ, ví dụ "p.m." hoặc "Hi.") được gộp vào câu trước
 * để tránh tách sai ở chữ viết tắt.
 */
export function splitSentences(text: string): string[] {
  const raw = text
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.?!])\s+(?=["“'‘(]?[A-Z0-9#])/)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const s of raw) {
    const words = s.split(" ").length;
    if (out.length && words <= 2) out[out.length - 1] += " " + s;
    else out.push(s);
  }
  return out;
}

/** Chuẩn hoá văn bản để máy đọc: dấu "…" (chỗ điền) thành quãng nghỉ, "#482" thành "number 482". */
export function speechText(text: string): string {
  return text
    .replace(/…/g, ", ")
    .replace(/#(\d)/g, "number $1")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/,\s*([.?!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/,$/, "");
}

/** Từ chuẩn hoá để so sánh: chữ thường, bỏ dấu câu và dấu nháy ("it's" khớp "its"), giữ chữ số và %. */
export function normalizeWord(w: string): string {
  return w.toLowerCase().replace(/[^a-z0-9%]/g, "");
}

export type DictationToken = { text: string; matched: boolean | null };
export type DictationResult = {
  /** Từng từ của câu gốc kèm đã nghe đúng chưa (null = không tính, ví dụ dấu "…"). */
  tokens: DictationToken[];
  /** Những từ người học gõ thừa hoặc sai, không khớp từ nào của câu gốc. */
  extras: string[];
  matched: number;
  total: number;
  /** 0–100 */
  accuracy: number;
};

/** So bản gõ của người học với câu gốc theo từ (LCS), bỏ qua hoa thường và dấu câu. */
export function compareDictation(target: string, typed: string): DictationResult {
  const targetTokens = target.split(/\s+/).filter(Boolean).map((text) => ({ text, norm: normalizeWord(text) }));
  const typedNorm = typed.split(/\s+/).filter(Boolean).map((text) => ({ text, norm: normalizeWord(text) })).filter((t) => t.norm);

  const a = targetTokens.filter((t) => t.norm);
  const b = typedNorm;
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i].norm === b[j].norm ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const matchedA = new Set<number>();
  const matchedB = new Set<number>();
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i].norm === b[j].norm) { matchedA.add(i); matchedB.add(j); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }

  let k = 0;
  const tokens: DictationToken[] = targetTokens.map((t) => {
    if (!t.norm) return { text: t.text, matched: null };
    return { text: t.text, matched: matchedA.has(k++) };
  });
  const extras = b.filter((_, idx) => !matchedB.has(idx)).map((t) => t.text);
  const total = a.length;
  const matched = matchedA.size;
  return { tokens, extras, matched, total, accuracy: total ? Math.round((matched / total) * 100) : 0 };
}

/** Bộ sinh số giả ngẫu nhiên xác định theo chuỗi gốc (để đáp án nhiễu ổn định giữa các lần tải). */
export function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
