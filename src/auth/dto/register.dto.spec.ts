import { validate } from 'class-validator';
import { RegisterDto } from './register.dto.js';

describe('RegisterDto', () => {
  it('accepts a Gmail address and mixed password without confirmation', async () => {
    const dto = Object.assign(new RegisterDto(), {
      nama: 'Bidan',
      email: 'bidan@gmail.com',
      password: 'Password1',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects non-Gmail addresses and passwords without mixed case and digits', async () => {
    const dto = Object.assign(new RegisterDto(), {
      nama: 'Bidan',
      email: 'bidan@example.com',
      password: 'passwordonly',
    });

    const errors = await validate(dto);

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(['email', 'password']),
    );
  });
});
