import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as pdfParse from 'pdf-parse';
import { ParsedResume } from '../../common/interfaces/matching.interface';

@Injectable()
export class FileParserService {
  async parseTextFile(filePath: string): Promise<string> {
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return content;
    } catch (error) {
      throw new Error(`Failed to read text file: ${error.message}`);
    }
  }

  async parsePdfFile(filePath: string): Promise<string> {
    try {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } catch (error) {
      throw new Error(`Failed to parse PDF file: ${error.message}`);
    }
  }

  async parseResumeFile(filePath: string, fileType: string): Promise<ParsedResume> {
    let content: string;

    switch (fileType.toLowerCase()) {
      case 'pdf':
        content = await this.parsePdfFile(filePath);
        break;
      case 'txt':
        content = await this.parseTextFile(filePath);
        break;
      default:
        throw new Error(`Unsupported file type: ${fileType}`);
    }

    return this.extractResumeSections(content);
  }

  private extractResumeSections(content: string): ParsedResume {
    // Basic section extraction - this can be enhanced with more sophisticated parsing
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    let skills: string[] = [];
    let experience = '';
    let education = '';

    // Look for common resume sections
    let currentSection = '';
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      
      if (line.includes('skills') || line.includes('technical skills') || line.includes('competencies')) {
        currentSection = 'skills';
        continue;
      } else if (line.includes('experience') || line.includes('work history') || line.includes('employment')) {
        currentSection = 'experience';
        continue;
      } else if (line.includes('education') || line.includes('academic') || line.includes('degree')) {
        currentSection = 'education';
        continue;
      }

      // Extract content based on current section
      if (currentSection === 'skills' && lines[i].length > 0) {
        // Split skills by common delimiters
        const skillLine = lines[i];
        const extractedSkills = skillLine.split(/[,;|•\-\n]/)
          .map(skill => skill.trim())
          .filter(skill => skill.length > 0 && skill.length < 50);
        skills.push(...extractedSkills);
      } else if (currentSection === 'experience' && lines[i].length > 0) {
        experience += lines[i] + ' ';
      } else if (currentSection === 'education' && lines[i].length > 0) {
        education += lines[i] + ' ';
      }
    }

    // Clean up skills array
    skills = [...new Set(skills)]; // Remove duplicates
    skills = skills.filter(skill => skill.length > 1 && skill.length < 50);

    return {
      content,
      skills,
      experience: experience.trim(),
      education: education.trim(),
    };
  }

  async saveUploadedFile(buffer: Buffer, filename: string): Promise<string> {
    try {
      const uploadPath = `uploads/${filename}`;
      await fs.writeFile(uploadPath, buffer);
      return uploadPath;
    } catch (error) {
      throw new Error(`Failed to save uploaded file: ${error.message}`);
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      console.warn(`Failed to delete file ${filePath}: ${error.message}`);
    }
  }
}
