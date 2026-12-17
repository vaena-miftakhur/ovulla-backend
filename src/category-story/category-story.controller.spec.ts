import { Test, TestingModule } from '@nestjs/testing';
import { CategoryStoryController } from './category-story.controller.js';

describe('CategoryStoryController', () => {
  let controller: CategoryStoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryStoryController],
    }).compile();

    controller = module.get<CategoryStoryController>(CategoryStoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
