import { Module } from '@nestjs/common';
import { CategoryStoryService } from './category-story.service.js';
import { CategoryStoryController } from './category-story.controller.js';
import { CategoryStory } from './entities/category-story-entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryStory])],
  providers: [CategoryStoryService],
  controllers: [CategoryStoryController]
})
export class CategoryStoryModule {}
