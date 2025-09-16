import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class JobDescriptionDto {
  @IsString()
  @IsNotEmpty()
  description: string;
}

export class ResumeUploadDto {
  @IsString()
  @IsOptional()
  textContent?: string;
}

export class MatchingRequestDto {
  @IsString()
  @IsNotEmpty()
  jobDescription: string;

  @IsString()
  @IsNotEmpty()
  resumeContent: string;
}

export class MatchingResponseDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  matchScore: number;

  @IsString()
  @IsNotEmpty()
  analysis: string;

  @IsString()
  @IsNotEmpty()
  missingSkills: string;

  @IsString()
  @IsNotEmpty()
  suggestions: string;

  @IsString()
  @IsNotEmpty()
  strengths: string;
}
