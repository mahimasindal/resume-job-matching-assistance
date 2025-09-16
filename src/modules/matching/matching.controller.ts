import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Get,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MatchingService } from './matching.service';
import {
  MatchingRequestDto,
  MatchingResponseDto,
  JobDescriptionDto,
  ResumeUploadDto,
} from '../../common/dto/matching.dto';

@Controller('matching')
export class MatchingController {
  constructor(private readonly matchingService: MatchingService) {}

  @Post('analyze')
  async analyzeMatch(
    @Body() request: MatchingRequestDto,
  ): Promise<MatchingResponseDto> {
    try {
      const result = await this.matchingService.matchResumeWithJob(request);
      return result;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('upload-resume')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        const allowedMimes = ['application/pdf', 'text/plain'];
        if (allowedMimes.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(new BadRequestException('Only PDF and TXT files are allowed'), false);
        }
      },
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
      },
    }),
  )
  async uploadResume(
    @UploadedFile() file: Express.Multer.File,
    @Body() jobDescriptionDto: JobDescriptionDto,
  ): Promise<MatchingResponseDto> {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    try {
      const fileType = file.mimetype === 'application/pdf' ? 'pdf' : 'txt';
      const result = await this.matchingService.matchResumeFileWithJob(
        jobDescriptionDto.description,
        file.path,
        fileType,
      );
      return result;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('analyze-text')
  async analyzeTextResume(
    @Body() request: { jobDescription: string; resumeText: string },
  ): Promise<MatchingResponseDto> {
    try {
      const result = await this.matchingService.matchResumeWithJob({
        jobDescription: request.jobDescription,
        resumeContent: request.resumeText,
      });
      return result;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get('extract-skills')
  async extractSkills(@Query('resumeText') resumeText: string): Promise<string[]> {
    if (!resumeText) {
      throw new BadRequestException('Resume text is required');
    }

    try {
      return await this.matchingService.extractResumeSkills(resumeText);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get('extract-requirements')
  async extractRequirements(@Query('jobDescription') jobDescription: string): Promise<string[]> {
    if (!jobDescription) {
      throw new BadRequestException('Job description is required');
    }

    try {
      return await this.matchingService.extractJobRequirements(jobDescription);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Post('detailed-analysis')
  async getDetailedAnalysis(
    @Body() request: MatchingRequestDto,
  ): Promise<{
    resumeSkills: string[];
    jobRequirements: string[];
    matchingResult: MatchingResponseDto;
  }> {
    try {
      return await this.matchingService.getDetailedAnalysis(
        request.jobDescription,
        request.resumeContent,
      );
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
