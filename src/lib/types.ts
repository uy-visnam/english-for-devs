export type FeedbackTip = { exampleEn: string; exampleIpa?: string; explanationVi: string };

export type FeedbackResult = {
  summaryVi: string;
  improvedAnswerEn: string;
  improvedAnswerIpa?: string;
  tips: FeedbackTip[];
  coveredPoints: { id: string; covered: boolean }[];
  retryPromptVi: string;
};

export type ApiStatus = { feedback: boolean; transcription: boolean };
