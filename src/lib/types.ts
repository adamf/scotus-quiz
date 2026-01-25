export interface CaseParty {
  name: string;
  argument: string;
}

export interface Case {
  id: string;
  name: string;
  year: number;
  summary: string;
  petitioner: CaseParty;
  respondent: CaseParty;
  actualWinner: "petitioner" | "respondent";
  amendments: string[];
  amendmentStance: "expand" | "limit";
}

export interface Answer {
  caseId: string;
  userChoice: "petitioner" | "respondent";
}

export interface QuizState {
  currentQuestion: number;
  answers: Answer[];
  cases: Case[];
}

export interface AmendmentResult {
  amendment: string;
  amendmentName: string;
  expandCount: number;
  limitCount: number;
  agreedWithCourt: number;
  totalCases: number;
}

export interface CaseResult {
  caseData: Case;
  userChoice: "petitioner" | "respondent";
  agreedWithCourt: boolean;
}

export interface QuizResults {
  amendments: AmendmentResult[];
  overallAgreement: number;
  caseBreakdown: CaseResult[];
}
