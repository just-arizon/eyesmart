export type ImpactStat = {
  id: string;
  bold: string;
  rest: string;
  value: number | null; // real figure only
  previewValue: number; // sample, shown in development only
  verified: boolean;
  showPlus?: boolean;
};

export const impactStats: ImpactStat[] = [
  { id: "screened", bold: "people screened", rest: "for vision problems", value: null, previewValue: 2500, verified: false, showPlus: true },
  { id: "glasses", bold: "prescription glasses", rest: "provided", value: null, previewValue: 850, verified: false, showPlus: true },
  { id: "surgeries", bold: "cataract surgeries", rest: "completed with our support", value: null, previewValue: 120, verified: false },
  { id: "communities", bold: "communities", rest: "reached", value: null, previewValue: 18, verified: false },
];