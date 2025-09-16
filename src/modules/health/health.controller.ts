import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get('ping')
  ping() {
    return {
      status: 'ok',
      message: 'Server is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  @Get('status')
  getStatus() {
    return {
      status: 'healthy',
      service: 'Resume-Job Matching API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  @Post('test-basic')
  testBasic(@Body() body: any) {
    return {
      message: 'Basic API test successful',
      receivedData: body,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('test-simple-match')
  testSimpleMatch() {
    // Simple matching logic without LLM
    const jobDescription = "React Developer with 2+ years experience";
    const resumeContent = "Software Engineer with 3 years React experience";
    
    // Basic keyword matching
    const jobKeywords = jobDescription.toLowerCase().split(' ');
    const resumeKeywords = resumeContent.toLowerCase().split(' ');
    
    const matches = jobKeywords.filter(keyword => 
      resumeKeywords.some(resumeKeyword => 
        resumeKeyword.includes(keyword) || keyword.includes(resumeKeyword)
      )
    );
    
    const matchScore = Math.round((matches.length / jobKeywords.length) * 100);
    
    return {
      matchScore,
      analysis: "Basic keyword matching test - no LLM required",
      missingSkills: "None detected in basic test",
      suggestions: "This is a basic test without AI analysis",
      strengths: `Found ${matches.length} keyword matches: ${matches.join(', ')}`,
      timestamp: new Date().toISOString(),
    };
  }
}
