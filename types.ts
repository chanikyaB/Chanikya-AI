
export enum RiskLevel {
  Low = 'Low',
  Moderate = 'Moderate',
  High = 'High',
  VeryHigh = 'Very High'
}

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export interface UserProfile {
  age: number;
  gender: Gender;
  incomeSource: string;
  incomeAmount: number;
  riskAppetite: RiskLevel;
}

export interface Recommendation {
  investmentType: string;
  allocation: string;
  tenure: string;
  riskLevel: string;
  rationale: string;
}

export interface AdvisoryResponse {
  recommendations: Recommendation[];
  riskDisclosure: string;
  overallStrategy: string;
}
