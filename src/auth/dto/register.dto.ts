import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'Nama harus berupa teks' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @MaxLength(65, { message: 'Nama maksimal 65 karakter' })
  readonly nama: string;

  @IsEmail({}, { message: 'Email harus valid' })
  @Matches(/^[^@\s]+@gmail\.com$/i, {
    message: 'Email harus menggunakan alamat Gmail (@gmail.com)',
  })
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  @MaxLength(65, { message: 'Email maksimal 65 karakter' })
  readonly email: string;

  @IsString({ message: 'Password harus berupa teks' })
  @IsNotEmpty({ message: 'Password tidak boleh kosong' })
  @MinLength(8, { message: 'Password minimal 8 karakter' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
    message: 'Password harus memiliki huruf besar, huruf kecil, dan angka',
  })
  readonly password: string;
}
