export type FeedbackTip = { exampleEn: string; explanationVi: string };

export type FeedbackResult = {
  summaryVi: string;
  improvedAnswerEn: string;
  tips: FeedbackTip[];
  coveredPoints: { id: string; covered: boolean }[];
  retryPromptVi: string;
};

export type ApiStatus = { feedback: boolean; transcription: boolean };
