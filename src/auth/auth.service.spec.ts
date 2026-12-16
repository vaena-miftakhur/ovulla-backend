import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { LoginTicket, OAuth2Client } from 'google-auth-library';
import { AuthService } from './auth.service.js';
import { RefreshToken } from './entities/refresh-token.entity.js';
import { UsersService } from '../users/users.service.js';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: {
    create: ReturnType<typeof vi.fn>;
    findByEmail: ReturnType<typeof vi.fn>;
    findByGoogleSub: ReturnType<typeof vi.fn>;
    createGoogleUser: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    linkGoogleAccount: ReturnType<typeof vi.fn>;
  };
  let refreshTokenRepository: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let jwtService: { signAsync: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    vi.restoreAllMocks();
    usersService = {
      create: vi.fn(),
      findByEmail: vi.fn(),
      findByGoogleSub: vi.fn(),
      createGoogleUser: vi.fn(),
      findById: vi.fn(),
      linkGoogleAccount: vi.fn(),
    };
    refreshTokenRepository = {
      create: vi.fn((token) => token),
      save: vi.fn(),
    };
    jwtService = { signAsync: vi.fn().mockResolvedValue('access-token') };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        {
          provide: JwtService,
          useValue: jwtService,
        },
        {
          provide: ConfigService,
          useValue: {
            get: vi.fn((key: string) =>
              key === 'GOOGLE_CLIENT_IDS' ? 'google-client-id' : '15m',
            ),
          },
        },
        {
          provide: getRepositoryToken(RefreshToken),
          useValue: refreshTokenRepository,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('registers a user without requiring a confirmation password', async () => {
    const user = {
      id: 'user-id',
      nama: 'Bidan',
      email: 'bidan@gmail.com',
    };
    usersService.create.mockResolvedValue(user);

    await expect(
      service.register({
        nama: user.nama,
        email: user.email,
        password: 'Password1',
      }),
    ).resolves.toEqual(user);

    expect(usersService.create).toHaveBeenCalledWith({
      nama: user.nama,
      email: user.email,
      password: 'Password1',
    });
  });

  it('issues application tokens for a verified Gmail Google account', async () => {
    const ticket = new LoginTicket(undefined, {
      iss: 'accounts.google.com',
      sub: 'google-user-id',
      aud: 'google-client-id',
      iat: 1,
      exp: 2,
      email: 'bidan@gmail.com',
      email_verified: true,
      name: 'Bidan',
    });
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValue(ticket);
    usersService.findByGoogleSub.mockResolvedValue(null);
    usersService.findByEmail.mockResolvedValue(null);
    usersService.createGoogleUser.mockResolvedValue({
      id: 'user-id',
      isActive: true,
    });
    refreshTokenRepository.save.mockResolvedValue(undefined);

    const result = await service.loginWithGoogle('google-id-token');

    expect(usersService.createGoogleUser).toHaveBeenCalledWith(
      'Bidan',
      'bidan@gmail.com',
      'google-user-id',
    );
    expect(jwtService.signAsync).toHaveBeenCalledWith({ sub: 'user-id' });
    expect(result).toMatchObject({
      access_token: 'access-token',
      token_type: 'Bearer',
      expires_in: 900,
    });
  });

  it('rejects Google accounts whose email is not verified', async () => {
    const ticket = new LoginTicket(undefined, {
      iss: 'accounts.google.com',
      sub: 'google-user-id',
      aud: 'google-client-id',
      iat: 1,
      exp: 2,
      email: 'bidan@gmail.com',
      email_verified: false,
    });
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValue(ticket);

    await expect(service.loginWithGoogle('google-id-token')).rejects.toThrow(
      'Akun Google harus memiliki alamat Gmail terverifikasi',
    );
    expect(usersService.createGoogleUser).not.toHaveBeenCalled();
  });

  it('does not silently link Google to an existing password account', async () => {
    const ticket = new LoginTicket(undefined, {
      iss: 'accounts.google.com',
      sub: 'google-user-id',
      aud: 'google-client-id',
      iat: 1,
      exp: 2,
      email: 'bidan@gmail.com',
      email_verified: true,
    });
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValue(ticket);
    usersService.findByGoogleSub.mockResolvedValue(null);
    usersService.findByEmail.mockResolvedValue({ id: 'existing-user-id' });

    await expect(service.loginWithGoogle('google-id-token')).rejects.toThrow(
      'Email sudah terdaftar. Login dengan password lalu hubungkan akun Google.',
    );
    expect(usersService.createGoogleUser).not.toHaveBeenCalled();
  });

  it('links Google only to the authenticated user with the same verified email', async () => {
    const ticket = new LoginTicket(undefined, {
      iss: 'accounts.google.com',
      sub: 'google-user-id',
      aud: 'google-client-id',
      iat: 1,
      exp: 2,
      email: 'bidan@gmail.com',
      email_verified: true,
    });
    vi.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValue(ticket);
    usersService.findById.mockResolvedValue({
      id: 'user-id',
      email: 'bidan@gmail.com',
    });
    usersService.linkGoogleAccount.mockResolvedValue(undefined);

    await expect(
      service.linkGoogleAccount('user-id', 'google-id-token'),
    ).resolves.toEqual({ message: 'Akun Google berhasil dihubungkan' });
    expect(usersService.linkGoogleAccount).toHaveBeenCalledWith(
      'user-id',
      'google-user-id',
    );
  });
});
