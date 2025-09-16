import { Module } from '@nestjs/common';
import { MatchingController } from './matching.controller';
import { MatchingService } from './matching.service';
import { LlmModule } from '../llm/llm.module';
import { FileParserModule } from '../file-parser/file-parser.module';

@Module({
  imports: [LlmModule, FileParserModule],
  controllers: [MatchingController],
  providers: [MatchingService],
})
export class MatchingModule {}
