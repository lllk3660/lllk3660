export type SpeechOutput = {
  titles: string[];
  outline: string;
  fullDraft: string;
  shortDraft: string;
  quotes: string[];
};

export type MeetingOutput = {
  formalMinutes: string;
  executiveSummary: string;
  decisions: Array<{ topic: string; decision: string }>;
};

export type TodoItem = {
  title: string;
  content: string;
  owner: string;
  collaborators: string;
  deadline: string;
  status: string;
  remark: string;
};
