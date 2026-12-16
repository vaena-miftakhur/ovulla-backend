import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class VerifyPasswordDto {
    @IsEmail({}, { message: 'Email harus valid' })
    @Matches(/^[^@\s]+@gmail\.com$/i, {
        message: 'Email harus menggunakan alamat Gmail (@gmail.com)',
    })
    @IsNotEmpty({ message: 'Email tidak boleh kosong' })
    readonly email: string;

    @IsString({ message: 'Password harus berupa teks' })
    @IsNotEmpty({ message: 'Password tidak boleh kosong' })
    readonly password: string;
}
