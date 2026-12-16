import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { Users } from './entities/users-entity.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  let userRepository: {
    create: ReturnType<typeof vi.fn>;
    findOneBy: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    userRepository = {
      create: vi.fn((user) => user),
      findOneBy: vi.fn(),
      findOne: vi.fn(),
      save: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(Users), useValue: userRepository },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates Google users without a local password and returns active status', async () => {
    userRepository.findOneBy.mockResolvedValue(null);
    userRepository.save.mockResolvedValue({ id: 'user-id' });
    userRepository.findOne.mockResolvedValue({
      id: 'user-id',
      nama: 'Bidan',
      email: 'bidan@gmail.com',
      isActive: true,
    });

    await expect(
      service.createGoogleUser('Bidan', 'Bidan@Gmail.com', 'google-sub'),
    ).resolves.toMatchObject({
      id: 'user-id',
      email: 'bidan@gmail.com',
      isActive: true,
    });
    expect(userRepository.create).toHaveBeenCalledWith({
      nama: 'Bidan',
      email: 'bidan@gmail.com',
      password: null,
      googleSub: 'google-sub',
    });
  });
});
