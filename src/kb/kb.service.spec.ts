import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { Kb } from './entities/kb-entities.js';
import { KbService } from './kb.service.js';

describe('KbService', () => {
  let service: KbService;

  beforeEach(async () => {
    const kbRepository = {
      find: vi.fn(),
      findOneBy: vi.fn(),
      create: vi.fn(),
      save: vi.fn(),
      merge: vi.fn(),
      delete: vi.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        KbService,
        { provide: getRepositoryToken(Kb), useValue: kbRepository },
      ],
    }).compile();

    service = module.get<KbService>(KbService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
