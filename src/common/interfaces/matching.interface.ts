export interface MatchingResult {
  matchScore: number;
  analysis: string;
  missingSkills: string;
  suggestions: string;
  strengths: string;
}

export interface ParsedResume {
  content: string;
  skills: string[];
  experience: string;
  education: string;
}

export interface JobRequirements {
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string;
  education: string;
  responsibilities: string[];
}
