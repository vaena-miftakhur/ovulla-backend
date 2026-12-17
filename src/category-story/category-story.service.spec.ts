import { Test, TestingModule } from '@nestjs/testing';
import { CategoryStoryService } from './category-story.service.js';

describe('CategoryStoryService', () => {
  let service: CategoryStoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CategoryStoryService],
    }).compile();

    service = module.get<CategoryStoryService>(CategoryStoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
