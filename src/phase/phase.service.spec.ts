import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { Phase } from './entities/phase-entity.js';
import { PhaseService } from './phase.service.js';

describe('PhaseService', () => {
  let service: PhaseService;

  beforeEach(async () => {
    const phaseRepository = {
      find: vi.fn(),
      findOneBy: vi.fn(),
      create: vi.fn(),
      save: vi.fn(),
      merge: vi.fn(),
      delete: vi.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PhaseService,
        { provide: getRepositoryToken(Phase), useValue: phaseRepository },
      ],
    }).compile();

    service = module.get<PhaseService>(PhaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
