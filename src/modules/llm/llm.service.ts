import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Configuration, OpenAIApi } from 'openai';
import { MatchingResult } from '../../common/interfaces/matching.interface';

@Injectable()
export class LlmService {
  private openai: OpenAIApi;

  constructor(private configService: ConfigService) {
    const configuration = new Configuration({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
    this.openai = new OpenAIApi(configuration);
  }

  async analyzeResumeMatch(
    jobDescription: string,
    resumeContent: string,
  ): Promise<MatchingResult> {
    try {
      const prompt = `
You are an expert HR analyst and career counselor. Your task is to analyze a resume against a job description and provide a comprehensive matching analysis.

Job Description:
${jobDescription}

Resume Content:
${resumeContent}

Please provide a detailed analysis in the following JSON format:
{
  "matchScore": <number between 0-100>,
  "analysis": "<detailed analysis of the match>",
  "missingSkills": "<comma-separated list of missing skills>",
  "suggestions": "<actionable suggestions for improvement>",
  "strengths": "<key strengths and matches>"
}

Focus on:
1. Technical skills alignment
2. Experience relevance
3. Education requirements
4. Soft skills match
5. Overall fit assessment

Be specific and actionable in your recommendations.
      `;

      const response = await this.openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 2000,
      });

      const resultText = response.data.choices[0]?.message?.content || '{}';
      const parsedResult = JSON.parse(resultText);
      
      return {
        matchScore: parsedResult.matchScore,
        analysis: parsedResult.analysis,
        missingSkills: parsedResult.missingSkills,
        suggestions: parsedResult.suggestions,
        strengths: parsedResult.strengths,
      };
    } catch (error) {
      console.error('Error in LLM analysis:', error);
      throw new Error('Failed to analyze resume match');
    }
  }

  async extractSkillsFromResume(resumeContent: string): Promise<string[]> {
    try {
      const prompt = `
Extract all technical and soft skills from the following resume content. Return only a comma-separated list of skills.

Resume Content:
${resumeContent}

Skills:
      `;

      const response = await this.openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.1,
        max_tokens: 500,
      });

      const resultText = response.data.choices[0]?.message?.content || '';
      return resultText.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0);
    } catch (error) {
      console.error('Error extracting skills:', error);
      return [];
    }
  }

  async extractJobRequirements(jobDescription: string): Promise<string[]> {
    try {
      const prompt = `
Extract all required and preferred skills, technologies, and qualifications from the following job description. Return only a comma-separated list.

Job Description:
${jobDescription}

Requirements:
      `;

      const response = await this.openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.1,
        max_tokens: 500,
      });

      const resultText = response.data.choices[0]?.message?.content || '';
      return resultText.split(',').map(req => req.trim()).filter(req => req.length > 0);
    } catch (error) {
      console.error('Error extracting job requirements:', error);
      return [];
    }
  }
}
