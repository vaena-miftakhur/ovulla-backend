import { Module } from '@nestjs/common';
import { StoryService } from './story.service.js';
import { StoryController } from './story.controller.js';

@Module({
  providers: [StoryService],
  controllers: [StoryController]
})
export class StoryModule {}
