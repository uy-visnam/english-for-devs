/**
 * Phiên âm IPA kiểu Mỹ (General American) cho câu tiếng Anh.
 *
 * Chỉ dùng phía server (từ điển CMU nặng vài MB, không đưa xuống trình duyệt).
 * Cách làm: tra từng từ trong CMU Pronouncing Dictionary, đổi ARPAbet → IPA, đánh dấu trọng âm.
 * Phiên âm ghép TỪNG TỪ, chưa tính nối âm, nuốt âm hay thanh điệu của cả câu.
 *
 * Từ không có trong từ điển được xử lý theo thứ tự: số → bảng riêng (OVERRIDES) → tên biến
 * (camelCase, snake_case, tên tệp) → số nhiều/sở hữu → chữ viết tắt (đọc từng chữ cái).
 * Từ vẫn không biết sẽ được giữ nguyên chữ và ghi vào `unknown`.
 *
 * Lưu ý: file này tự chứa, không import file khác trong dự án, để script kiểm tra nội dung
 * (chạy bằng node --experimental-strip-types) cũng dùng lại được.
 */
import { dictionary } from "cmu-pronouncing-dictionary";

const ARPA_TO_IPA: Record<string, string> = {
  AA: "ɑ", AE: "æ", AH: "ʌ", AO: "ɔ", AW: "aʊ", AY: "aɪ", B: "b", CH: "tʃ", D: "d", DH: "ð",
  EH: "ɛ", ER: "ɝ", EY: "eɪ", F: "f", G: "ɡ", HH: "h", IH: "ɪ", IY: "i", JH: "dʒ", K: "k",
  L: "l", M: "m", N: "n", NG: "ŋ", OW: "oʊ", OY: "ɔɪ", P: "p", R: "r", S: "s", SH: "ʃ",
  T: "t", TH: "θ", UH: "ʊ", UW: "u", V: "v", W: "w", Y: "j", Z: "z", ZH: "ʒ",
};

const VOWELS = new Set(["AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY", "OW", "OY", "UH", "UW"]);

// Cụm phụ âm có thể đứng đầu âm tiết (để đặt dấu trọng âm trước âm tiết, không chen giữa cụm).
const ONSET_PAIRS_FIRST = new Set(["P", "B", "T", "D", "K", "G", "F", "V", "TH", "SH"]);
const ONSET_PAIRS_SECOND = new Set(["L", "R", "W", "Y"]);
const S_CLUSTER_SECOND = new Set(["P", "T", "K", "M", "N", "F", "L", "W", "Y"]);

function validOnset(cons: string[]): boolean {
  if (cons.length === 1) return !["NG", "ZH"].includes(cons[0]);
  if (cons.length === 2) {
    const [a, b] = cons;
    return (ONSET_PAIRS_FIRST.has(a) && ONSET_PAIRS_SECOND.has(b)) || (a === "S" && S_CLUSTER_SECOND.has(b));
  }
  if (cons.length === 3) {
    const [a, b, c] = cons;
    return a === "S" && ["P", "T", "K"].includes(b) && ONSET_PAIRS_SECOND.has(c);
  }
  return false;
}

function arpaToIpa(arpa: string): string {
  const phones = arpa.split(" ").map((p) => ({ base: p.replace(/\d/, ""), stress: p.match(/\d/)?.[0] ?? "" }));
  const vowelCount = phones.filter((p) => VOWELS.has(p.base)).length;
  const marks = new Map<number, string>(); // chỉ số phụ âm/nguyên âm đầu âm tiết → dấu trọng âm

  if (vowelCount > 1) {
    phones.forEach((p, i) => {
      if (!VOWELS.has(p.base) || (p.stress !== "1" && p.stress !== "2")) return;
      // Tìm điểm bắt đầu âm tiết: lùi qua các phụ âm đứng trước nguyên âm này.
      let start = i;
      while (start > 0 && !VOWELS.has(phones[start - 1].base)) start--;
      const run = phones.slice(start, i).map((x) => x.base);
      let onsetLen = 0;
      if (start === 0) onsetLen = run.length; // đầu từ: cả cụm là onset
      else {
        for (let n = Math.min(run.length, 3); n >= 1; n--) {
          if (validOnset(run.slice(run.length - n))) { onsetLen = n; break; }
        }
      }
      marks.set(i - onsetLen, p.stress === "1" ? "ˈ" : "ˌ");
    });
  }

  let out = "";
  phones.forEach((p, i) => {
    out += marks.get(i) ?? "";
    let ipa = ARPA_TO_IPA[p.base] ?? "";
    if (p.base === "AH" && p.stress === "0") ipa = "ə";
    if (p.base === "ER" && p.stress === "0") ipa = "ɚ";
    out += ipa;
  });
  return out;
}

const LETTER_NAMES: Record<string, string> = {
  a: "eɪ", b: "bi", c: "si", d: "di", e: "i", f: "ɛf", g: "dʒi", h: "eɪtʃ", i: "aɪ", j: "dʒeɪ",
  k: "keɪ", l: "ɛl", m: "ɛm", n: "ɛn", o: "oʊ", p: "pi", q: "kju", r: "ɑr", s: "ɛs", t: "ti",
  u: "ju", v: "vi", w: "ˈdʌbəlju", x: "ɛks", y: "waɪ", z: "zi",
};

function spellLetters(word: string): string {
  const letters = word.toLowerCase().split("").filter((c) => LETTER_NAMES[c]);
  return letters
    .map((c, i) => (i === letters.length - 1 ? "ˈ" : "ˌ") + LETTER_NAMES[c].replace(/^ˈ/, ""))
    .join(" ");
}

/** Từ chuyên ngành, từ ghép công nghệ và các từ đọc khác chữ cái; khoá là chữ thường. */
const OVERRIDES: Record<string, string> = {
  hotfix: "ˈhɑtˌfɪks",
  hotfixes: "ˈhɑtˌfɪksɪz",
  webhook: "ˈwɛbˌhʊk",
  webhooks: "ˈwɛbˌhʊks",
  refactor: "riˈfæktɚ",
  refactoring: "riˈfæktɚɪŋ",
  testflight: "ˈtɛstˌflaɪt",
  cors: "kɔrz",
  jira: "ˈdʒɪrə",
  debounce: "diˈbaʊns",
  frontend: "ˈfrʌntˌɛnd",
  backend: "ˈbækˌɛnd",
  backoff: "ˈbækˌɔf",
  idempotent: "aɪˈdɛmpətənt",
  idempotency: "aɪˌdɛmˈpoʊtənsi",
  keychain: "ˈkiˌtʃeɪn",
  undercharging: "ˌʌndɚˈtʃɑrdʒɪŋ",
  deprecation: "ˌdɛprəˈkeɪʃən",
  deprecate: "ˈdɛprəˌkeɪt",
  devops: "ˈdɛvˌɑps",
  gradle: "ˈɡreɪdəl",
  retries: "ˈriˌtraɪz",
  renames: "riˈneɪmz",
  api: "ˌeɪ ˌpi ˈaɪ",
  apis: "ˌeɪ ˌpi ˈaɪz",
  id: "ˌaɪ ˈdi",
  url: "ˌju ˌɑr ˈɛl",
  ui: "ˌju ˈaɪ",
  ux: "ˌju ˈɛks",
  ios: "ˌaɪ ˌoʊ ˈɛs",
  os: "ˌoʊ ˈɛs",
  px: "ˌpi ˈɛks",
  json: "ˈdʒeɪsən",
  oauth: "ˈoʊˌɔθ",
  sql: "ˈɛs ˌkju ˈɛl",
  ci: "ˌsi ˈaɪ",
  cd: "ˌsi ˈdi",
  qa: "ˌkju ˈeɪ",
  pr: "ˌpi ˈɑr",
  prs: "ˌpi ˈɑrz",
  sdk: "ˌɛs ˌdi ˈkeɪ",
  iso: "ˌaɪ ˌɛs ˈoʊ",
  mb: "ˌɛm ˈbi",
  qr: "ˌkju ˈɑr",
  cdn: "ˌsi ˌdi ˈɛn",
  otp: "ˌoʊ ˌti ˈpi",
  bk: "ˌbi ˈkeɪ",
  "p.m": "ˌpi ˈɛm",
  "a.m": "ˌeɪ ˈɛm",
  vietnamese: "ˌviɛtnəˈmiz",
};

/** Tên riêng (người) giữ nguyên chữ, không phiên âm. */
const KEEP_AS_IS = new Set(["phuc", "binh", "khoa", "linh", "vy", "lan", "minh", "huy", "nam", "mai", "trang"]);

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const ORDINALS: Record<number, string> = { 1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth", 6: "sixth",
  7: "seventh", 8: "eighth", 9: "ninth", 10: "tenth", 11: "eleventh", 12: "twelfth" };

function intWords(n: number): string {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
  if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + intWords(n % 100) : "");
  if (n < 1_000_000) return intWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + intWords(n % 1000) : "");
  return String(n).split("").map((d) => ONES[Number(d)]).join(" ");
}

const digitsWords = (s: string) => s.split("").map((d) => ONES[Number(d)]).join(" ");

/** Đổi token dạng số (số, %, phiên bản, giờ, #123, 16px, 1st…) thành chữ; null nếu không phải số. */
function numberToWords(token: string): string | null {
  let t = token.replace(/^#/, "");
  if (t === "8601") return "eighty six oh one"; // ISO 8601 đọc theo cặp số
  let m = t.match(/^(\d{1,2}):(\d{2})$/);
  if (m) {
    const mm = Number(m[2]);
    return intWords(Number(m[1])) + (mm === 0 ? " o'clock" : mm < 10 ? " oh " + ONES[mm] : " " + intWords(mm));
  }
  m = t.match(/^(\d+)(st|nd|rd|th)$/);
  if (m) return ORDINALS[Number(m[1])] ?? intWords(Number(m[1]));
  m = t.match(/^(\d+)px$/);
  if (m) return intWords(Number(m[1])) + " pixels";
  let suffix = "";
  if (t.endsWith("%")) { suffix = " percent"; t = t.slice(0, -1); }
  if (/^\d{1,3}(,\d{3})+$/.test(t)) t = t.replace(/,/g, "");
  if (/^\d+$/.test(t)) return intWords(Number(t)) + suffix;
  if (/^\d+(\.\d+)+$/.test(t)) {
    const [first, ...rest] = t.split(".");
    // 3.2 / 0.4 / 3.2.0: phần thập phân và các nhóm sau đọc từng chữ số hoặc số nhỏ
    const isVersion = rest.length > 1;
    return [intWords(Number(first)), ...rest.map((r) => (isVersion ? intWords(Number(r)) : digitsWords(r)))].join(" point ") + suffix;
  }
  return null;
}

function lookupWord(w: string): string | null {
  const arpa = dictionary[w];
  return arpa ? arpaToIpa(arpa) : null;
}

/** Số nhiều / sở hữu của từ có trong từ điển. */
function inflected(w: string): string | null {
  const tries: [string, string][] = [];
  if (w.endsWith("'s")) tries.push([w.slice(0, -2), "z"]);
  if (w.endsWith("ies")) tries.push([w.slice(0, -3) + "y", "z"]);
  if (w.endsWith("es")) tries.push([w.slice(0, -2), "ɪz"]);
  if (w.endsWith("s")) tries.push([w.slice(0, -1), "z"]);
  for (const [base, suf] of tries) {
    const arpa = dictionary[base];
    if (!arpa) continue;
    const ipa = arpaToIpa(arpa);
    if (suf === "ɪz" && !/[szʃʒ]$|tʃ$|dʒ$/.test(ipa)) continue; // "es" chỉ hợp với âm xuýt
    if (suf === "ɪz") return ipa + "ɪz";
    // s/z theo âm cuối: vô thanh → s, hữu thanh → z, âm xuýt → ɪz
    if (/[szʃʒ]$|tʃ$|dʒ$/.test(ipa)) return ipa + "ɪz";
    if (/[ptkfθ]$/.test(ipa)) return ipa + "s";
    return ipa + "z";
  }
  return null;
}

/** Phiên âm một "từ" đơn (không còn khoảng trắng). null nếu không biết. */
function wordToIpa(word: string, unknown: string[]): string | null {
  const lower = word.toLowerCase().replace(/’/g, "'");

  const num = numberToWords(lower);
  if (num) return num.split(" ").map((w) => lookupWord(w.replace(/'/g, "'")) ?? OVERRIDES[w] ?? w).join(" ");

  if (OVERRIDES[lower]) return OVERRIDES[lower];
  if (KEEP_AS_IS.has(lower)) return word;

  // Chữ viết tắt in hoa (QA, SDK…): đọc từng chữ cái. Ưu tiên từ điển cho từ có sẵn (API, OK).
  const isAcronym = /^[A-Z]{2,6}$/.test(word);
  // Từ điển ghi nhiều chữ viết tắt (PM, CSV, CPU…) như một chuỗi chữ cái liền nhau (≥2 trọng âm):
  // tách ra đọc từng chữ cái cho dễ nhìn. Từ thật viết hoa (SHOP, BUG, POST) có 1 trọng âm nên giữ nguyên.
  const stresses = (dictionary[lower]?.match(/[12]/g) ?? []).length;
  if (isAcronym && stresses >= 2) return spellLetters(word);

  // Số nhiều của chữ viết tắt (IDs, PRs): đọc chữ cái rồi thêm z.
  if (/^[A-Z]{2,6}s$/.test(word)) return spellLetters(word.slice(0, -1)) + "z";

  const direct = lookupWord(lower);
  if (direct) return direct;

  const infl = inflected(lower);
  if (infl) return infl;

  if (isAcronym) return spellLetters(word);

  // Tên biến / tên tệp: camelCase, snake_case, a.b, chữ+số.
  const pieces = word
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([A-Za-z])(\d)/g, "$1 $2")
    .replace(/(\d)([A-Za-z])/g, "$1 $2")
    .split(/[\s_.]+/)
    .filter(Boolean);
  if (pieces.length > 1) {
    const parts = pieces.map((p) => wordToIpa(p, unknown) ?? (/^[a-z]{1,3}$/.test(p) ? spellLetters(p) : p));
    return parts.join(" ");
  }

  unknown.push(word);
  return null;
}

export type IpaResult = { ipa: string; unknown: string[] };

/** Phiên âm cả câu. Dấu câu cuối từ được giữ lại; "…" giữ nguyên. Kết quả chưa bọc dấu gạch chéo. */
export function toIpa(text: string): IpaResult {
  const unknown: string[] = [];
  const out: string[] = [];
  const chunks = text.replace(/…/g, " … ").split(/\s+/).filter(Boolean);

  for (const chunk of chunks) {
    if (chunk === "…") { out.push("…"); continue; }
    const m = chunk.match(/^[("“'‘]*(.*?)([.,?!;:)"”'’]*)$/);
    let core = m?.[1] ?? chunk;
    const trail = m?.[2] ?? "";
    // "p.m." / "a.m." mất dấu chấm cuối khi tách dấu câu → trả lại.
    let punct = trail;
    if (/^[ap]\.m$/i.test(core) && trail.startsWith(".")) punct = trail.slice(1);
    if (/^[ap]\.m$/i.test(core)) core = core.toLowerCase();

    if (!core) { if (out.length && punct) out[out.length - 1] += punct; continue; }

    // Từ có dấu gạch ngang hoặc gạch chéo: phiên âm từng phần.
    const parts = core.split(/[-–—\/]/).filter(Boolean);
    const ipas = parts.map((p) => wordToIpa(p, unknown) ?? p);
    const joined = ipas.join(" ");
    out.push(joined + punct.replace(/["”'’)]/g, ""));
  }
  return { ipa: out.join(" ").replace(/\s+([,.?!;:])/g, "$1"), unknown };
}

/** Phiên âm bọc dấu gạch chéo, sẵn để hiển thị: /ˈaɪ ˈfɪnɪʃt/. Chuỗi rỗng nếu không có gì để phiên âm. */
export function formatIpa(text: string): string {
  const { ipa } = toIpa(text);
  return ipa.trim() ? `/${ipa}/` : "";
}
