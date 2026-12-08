// Dùng: node --experimental-strip-types scripts/validate-content.mts [level-file.ts | all]
import { pathToFileURL } from "node:url";
import path from "node:path";

const TOPICS = ["standup", "qa", "review", "api", "release"];
const VI = /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const errs: string[] = [];
const err = (id: string, m: string) => errs.push(`${id}: ${m}`);

const { toIpa } = await import(pathToFileURL(path.resolve("src/lib/ipa.ts")).href);
const arg = process.argv[2] ?? "all";
const files = arg === "all" ? [1, 2, 3, 4, 5].map((n) => `src/data/lessons/level-${n}.ts`) : [arg];
const all: any[] = [];
for (const f of files) {
  const mod = await import(pathToFileURL(path.resolve(f)).href);
  const list = Object.values(mod).find(Array.isArray) as any[];
  const level = Number(f.match(/level-(\d)/)?.[1]);
  if (!list || list.length !== 30) err(f, `cần đúng 30 bài, có ${list?.length}`);
  (list ?? []).forEach((e, i) => {
    const id = e.id ?? `${f}#${i}`;
    all.push(e);
    const topic = TOPICS[Math.floor(i / 6)], order = (i % 6) + 1;
    if (e.level !== level) err(id, `level phải là ${level}`);
    if (e.topic !== topic) err(id, `vị trí ${i + 1} phải thuộc nhóm ${topic}`);
    if (e.order !== order) err(id, `order phải là ${order}`);
    if (!new RegExp(`^l${level}-${topic}-${order}-[a-z0-9]+(-[a-z0-9]+)*$`).test(e.id)) err(id, `id sai dạng l${level}-${topic}-${order}-slug`);
    for (const k of ["titleVi", "contextVi", "taskVi", "sampleEn", "sampleVi", "retryPromptVi"]) {
      if (typeof e[k] !== "string" || e[k].trim().length < 8) err(id, `${k} thiếu/quá ngắn`);
    }
    for (const k of ["titleVi", "contextVi", "taskVi", "sampleVi", "retryPromptVi"]) if (!VI.test(e[k] ?? "")) err(id, `${k} phải là tiếng Việt có dấu`);
    if (VI.test(e.sampleEn ?? "")) err(id, "sampleEn chứa ký tự tiếng Việt");
    if (!Array.isArray(e.phrases) || e.phrases.length < 2 || e.phrases.length > 5) err(id, "phrases phải 2–5 mục");
    for (const p of e.phrases ?? []) {
      if (!p.en || VI.test(p.en)) err(id, `phrase.en lỗi: ${p.en}`);
      if (!p.vi || !VI.test(p.vi)) err(id, `phrase.vi lỗi: ${p.vi}`);
    }
    if (!Array.isArray(e.keyPoints) || e.keyPoints.length < 1 || e.keyPoints.length > 6) err(id, "keyPoints phải 1–6 mục");
    const kids = (e.keyPoints ?? []).map((k: any) => k.id);
    if (new Set(kids).size !== kids.length || kids.some((k: string) => !/^[a-z0-9-]+$/.test(k))) err(id, "keyPoint id trùng/sai dạng");
    for (const k of e.keyPoints ?? []) if (!VI.test(k.vi ?? "")) err(id, "keyPoint.vi phải là tiếng Việt");
    // Phiên âm IPA: mọi từ tiếng Anh phải phiên âm được (hoặc là tên riêng trong KEEP_AS_IS).
    for (const text of [e.sampleEn ?? "", ...(e.phrases ?? []).map((p: any) => p.en ?? "")]) {
      const { unknown } = toIpa(text);
      if (unknown.length) err(id, `chưa phiên âm được: ${unknown.join(", ")} (thêm vào OVERRIDES hoặc KEEP_AS_IS trong src/lib/ipa.ts)`);
    }
    const words = (e.sampleEn ?? "").trim().split(/\s+/).length;
    const sentences = (e.sampleEn ?? "").split(/[.?!]+(?:\s|$)/).filter((s: string) => s.trim()).length;
    const limits: Record<number, [number, number, number, number]> = { // [minSent, maxSent, minWords, maxWords]
      1: [1, 2, 3, 16], 2: [1, 3, 8, 40], 3: [2, 4, 20, 75], 4: [3, 6, 35, 110], 5: [4, 8, 55, 150],
    };
    const [a, b, c, d] = limits[level];
    if (sentences < a || sentences > b) err(id, `sampleEn có ${sentences} câu, cấp ${level} cần ${a}–${b}`);
    if (words < c || words > d) err(id, `sampleEn có ${words} từ, cấp ${level} cần ${c}–${d}`);
    if (level === 2 && !(e.phrases?.[0]?.en ?? "").includes("…")) err(id, "cấp 2: phrases[0].en phải là khung câu có dấu …");
    if (level === 2 && !/…|\.\.\./.test(e.taskVi ?? "")) err(id, "cấp 2: taskVi phải nêu khung câu có …");
  });
}
const dup = (key: (e: any) => string, name: string) => {
  const seen = new Map<string, string>();
  for (const e of all) { const k = key(e).toLowerCase().trim(); if (seen.has(k)) err(e.id, `${name} trùng với ${seen.get(k)}`); else seen.set(k, e.id); }
};
dup((e) => e.id, "id"); dup((e) => e.titleVi, "titleVi"); dup((e) => e.sampleEn, "sampleEn");
if (errs.length) { console.log(errs.join("\n")); console.log(`\n${errs.length} lỗi`); process.exit(1); }
console.log(`OK: ${all.length} bài hợp lệ`);
