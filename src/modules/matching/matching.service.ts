import { Injectable } from '@nestjs/common';
import { LlmService } from '../llm/llm.service';
import { FileParserService } from '../file-parser/file-parser.service';
import { MatchingResult, ParsedResume } from '../../common/interfaces/matching.interface';
import { MatchingRequestDto } from '../../common/dto/matching.dto';

@Injectable()
export class MatchingService {
  constructor(
    private readonly llmService: LlmService,
    private readonly fileParserService: FileParserService,
  ) {}

  async matchResumeWithJob(request: MatchingRequestDto): Promise<MatchingResult> {
    try {
      // Use LLM to analyze the match
      const result = await this.llmService.analyzeResumeMatch(
        request.jobDescription,
        request.resumeContent,
      );

      return result;
    } catch (error) {
      console.error('Error in matching service:', error);
      throw new Error('Failed to match resume with job description');
    }
  }

  async matchResumeFileWithJob(
    jobDescription: string,
    filePath: string,
    fileType: string,
  ): Promise<MatchingResult> {
    try {
      // Parse the resume file
      const parsedResume = await this.fileParserService.parseResumeFile(filePath, fileType);
      
      // Create matching request
      const request: MatchingRequestDto = {
        jobDescription,
        resumeContent: parsedResume.content,
      };

      // Perform the matching
      const result = await this.matchResumeWithJob(request);

      // Clean up the uploaded file
      await this.fileParserService.deleteFile(filePath);

      return result;
    } catch (error) {
      console.error('Error in file matching service:', error);
      throw new Error('Failed to match resume file with job description');
    }
  }

  async extractResumeSkills(resumeContent: string): Promise<string[]> {
    return this.llmService.extractSkillsFromResume(resumeContent);
  }

  async extractJobRequirements(jobDescription: string): Promise<string[]> {
    return this.llmService.extractJobRequirements(jobDescription);
  }

  async getDetailedAnalysis(
    jobDescription: string,
    resumeContent: string,
  ): Promise<{
    resumeSkills: string[];
    jobRequirements: string[];
    matchingResult: MatchingResult;
  }> {
    try {
      const [resumeSkills, jobRequirements, matchingResult] = await Promise.all([
        this.extractResumeSkills(resumeContent),
        this.extractJobRequirements(jobDescription),
        this.matchResumeWithJob({ jobDescription, resumeContent }),
      ]);

      return {
        resumeSkills,
        jobRequirements,
        matchingResult,
      };
    } catch (error) {
      console.error('Error in detailed analysis:', error);
      throw new Error('Failed to perform detailed analysis');
    }
  }
}
