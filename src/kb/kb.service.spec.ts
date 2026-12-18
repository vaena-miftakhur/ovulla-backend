import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { vi } from 'vitest';
import { Kb } from './entities/kb-entities.js';
import { KbService } from './kb.service.js';

describe('KbService', () => {
  let service: KbService;
  let kbRepository: {
    find: ReturnType<typeof vi.fn>;
    findOneBy: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    merge: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    kbRepository = {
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

  it('associates created KB with its administrator', async () => {
    kbRepository.create.mockImplementation((kb) => kb);
    kbRepository.save.mockImplementation(async (kb) => kb);

    await service.create({
      kategori: 'Pil',
      periode: 'Harian',
      administrator_id: 'd9418c58-2026-4b54-a065-3491066491ac',
    });

    expect(kbRepository.create).toHaveBeenCalledWith({
      kategori: 'Pil',
      periode: 'Harian',
      administrator: { id: 'd9418c58-2026-4b54-a065-3491066491ac' },
    });
  });
});
