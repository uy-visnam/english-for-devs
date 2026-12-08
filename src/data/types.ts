export type LevelNumber = 1 | 2 | 3 | 4 | 5;

/** 5 nhóm chủ đề dùng xuyên suốt ở mọi cấp. */
export type TopicId = "standup" | "qa" | "review" | "api" | "release";

export const TOPIC_ORDER: TopicId[] = ["standup", "qa", "review", "api", "release"];

export type Phrase = { en: string; vi: string };

export type KeyPoint = { id: string; vi: string };

export type Exercise = {
  /** ID ổn định, dùng trong URL và localStorage: l{cấp}-{nhóm}-{thứ tự}-{slug}. Không đổi sau khi phát hành. */
  id: string;
  level: LevelNumber;
  topic: TopicId;
  /** Thứ tự trong nhóm, 1–6. Bài 6 là bài tổng hợp có tình huống mới. */
  order: 1 | 2 | 3 | 4 | 5 | 6;
  titleVi: string;
  contextVi: string;
  taskVi: string;
  /** 2–5 cụm từ hữu ích. */
  phrases: Phrase[];
  sampleEn: string;
  sampleVi: string;
  /** Các ý cần truyền đạt — AI kiểm tra theo nội dung, không theo từng chữ. */
  keyPoints: KeyPoint[];
  /** Yêu cầu luyện lại có biến thể (đổi thiết bị, nguyên nhân, deadline, người nhận...). */
  retryPromptVi: string;
};

export type LevelInfo = {
  level: LevelNumber;
  nameVi: string;
  formVi: string;
  descriptionVi: string;
};
