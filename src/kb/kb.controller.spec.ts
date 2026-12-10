import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { KbController } from './kb.controller.js';
import { KbService } from './kb.service.js';

describe('KbController', () => {
  let controller: KbController;

  beforeEach(async () => {
    const kbService = {
      findAll: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      remove: vi.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KbController],
      providers: [{ provide: KbService, useValue: kbService }],
    }).compile();

    controller = module.get<KbController>(KbController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
