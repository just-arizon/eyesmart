export type ImpactStat = {
  id: string;
  label: string;
  value: number | null; // real figure only; null until supplied
  previewValue: number; // MOCK: design preview only
  verified: boolean;
  showPlus?: boolean; // only if the true total is higher than the value
  note?: string;
  period?: string; // e.g. "January to December 2026"
  source?: string; // e.g. "EyeSmart outreach records"
};

export const impactStats: ImpactStat[] = [
  {
    id: "screened",
    label: "People screened",
    value: null,
    previewValue: 2500,
    verified: false,
    showPlus: true,
  },
  {
    id: "glasses",
    label: "Prescription glasses provided",
    value: null,
    previewValue: 850,
    verified: false,
    showPlus: true,
  },
  {
    id: "surgeries",
    label: "Cataract surgeries supported",
    value: null,
    previewValue: 120,
    verified: false,
    note: "Completed surgeries only, not referrals",
  },
  {
    id: "communities",
    label: "Communities reached",
    value: null,
    previewValue: 18,
    verified: false,
  },
];