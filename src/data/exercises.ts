import { LEVEL_1_EXERCISES } from "./lessons/level-1";
import { LEVEL_2_EXERCISES } from "./lessons/level-2";
import { LEVEL_3_EXERCISES } from "./lessons/level-3";
import { LEVEL_4_EXERCISES } from "./lessons/level-4";
import { LEVEL_5_EXERCISES } from "./lessons/level-5";
import { TOPIC_ORDER } from "./types";
import type { Exercise, LevelInfo, LevelNumber, TopicId } from "./types";

export const LEVELS: LevelInfo[] = [
  {
    level: 1,
    nameVi: "Đọc một câu ngắn",
    formVi: "Đọc to một câu ngắn, rõ ràng",
    descriptionVi: "Làm quen với những câu ngắn quen thuộc trong công việc hằng ngày.",
  },
  {
    level: 2,
    nameVi: "Thay thông tin vào mẫu câu",
    formVi: "Dùng khung câu có sẵn với thông tin của bạn",
    descriptionVi: "Giữ nguyên khung câu, thay thông tin cho đúng tình huống.",
  },
  {
    level: 3,
    nameVi: "Nói 2–4 câu theo gợi ý",
    formVi: "Nói vài câu theo các ý được gợi ý",
    descriptionVi: "Nối các ý thành một đoạn nói ngắn, mạch lạc.",
  },
  {
    level: 4,
    nameVi: "Xử lý tình huống",
    formVi: "Tự chọn cách hỏi, báo tình trạng và phản hồi",
    descriptionVi: "Hỏi thêm thông tin, báo khi chưa biết nguyên nhân, hẹn thời điểm cập nhật.",
  },
  {
    level: 5,
    nameVi: "Quyết định và đánh đổi",
    formVi: "Đề xuất, giải thích lý do và nêu đánh đổi",
    descriptionVi: "So sánh phương án, đề xuất một hướng và bảo vệ quyết định của bạn.",
  },
];

export const TOPICS: Record<TopicId, string> = {
  standup: "Daily stand-up và quản lý tiến độ",
  qa: "Báo lỗi, tái hiện lỗi và phối hợp với QA",
  review: "Pull request, code review và phản hồi đồng nghiệp",
  api: "Tích hợp API và trao đổi giải pháp kỹ thuật",
  release: "Build, phát hành và xử lý sự cố sau phát hành",
};

/** Toàn bộ 150 bài theo thứ tự chương trình: cấp → nhóm → thứ tự trong nhóm. */
export const EXERCISES: Exercise[] = [
  ...LEVEL_1_EXERCISES,
  ...LEVEL_2_EXERCISES,
  ...LEVEL_3_EXERCISES,
  ...LEVEL_4_EXERCISES,
  ...LEVEL_5_EXERCISES,
];

const BY_ID = new Map(EXERCISES.map((e, i) => [e.id, { exercise: e, index: i }]));

export function getExercise(id: string): Exercise | undefined {
  return BY_ID.get(id)?.exercise;
}

export function getExercisesByLevel(level: LevelNumber): Exercise[] {
  return EXERCISES.filter((e) => e.level === level);
}

export function getExercisesByTopic(level: LevelNumber, topic: TopicId): Exercise[] {
  return EXERCISES.filter((e) => e.level === level && e.topic === topic);
}

export function getLevel(level: number) {
  return LEVELS.find((l) => l.level === level);
}

/** Bài kế tiếp theo thứ tự chương trình, hoặc undefined nếu là bài cuối. */
export function getNextExercise(id: string): Exercise | undefined {
  const entry = BY_ID.get(id);
  return entry ? EXERCISES[entry.index + 1] : undefined;
}

export { TOPIC_ORDER };
