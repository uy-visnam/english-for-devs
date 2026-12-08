import { EXERCISES } from "@/data/exercises";
import type { Exercise } from "@/data/types";
import { seededRandom } from "./sentences";

export type ListeningOption = { id: string; text: string; correct: boolean };

/**
 * Tạo các lựa chọn cho bài "nghe hiểu ý": các ý đúng của bài này trộn với ý của bài khác
 * (cùng cấp, khác nhóm chủ đề) làm đáp án nhiễu. Xác định theo id bài nên ổn định giữa các lần tải.
 * Chỉ chạy phía server (đọc cả bộ bài).
 */
export function buildListeningOptions(exercise: Exercise): ListeningOption[] {
  const rand = seededRandom(exercise.id);
  const shuffle = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const trueOptions: ListeningOption[] = exercise.keyPoints.map((k) => ({ id: `t-${k.id}`, text: k.vi, correct: true }));
  const wantDistractors = Math.min(4, Math.max(3, trueOptions.length));

  // Mỗi bài nhiễu chỉ góp một ý, để các ý nhiễu khác nhau và ít trùng nghĩa với ý đúng.
  const pool = shuffle(EXERCISES.filter((e) => e.level === exercise.level && e.topic !== exercise.topic));
  const distractors: ListeningOption[] = [];
  for (const other of pool) {
    if (distractors.length >= wantDistractors) break;
    const point = shuffle(other.keyPoints)[0];
    if (point) distractors.push({ id: `d-${other.id}-${point.id}`, text: point.vi, correct: false });
  }
  return shuffle([...trueOptions, ...distractors]);
}
