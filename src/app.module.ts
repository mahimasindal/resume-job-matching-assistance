import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MatchingModule } from './modules/matching/matching.module';
import { FileParserModule } from './modules/file-parser/file-parser.module';
import { LlmModule } from './modules/llm/llm.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    HealthModule,
    MatchingModule,
    FileParserModule,
    LlmModule,
  ],
})
export class AppModule {}
