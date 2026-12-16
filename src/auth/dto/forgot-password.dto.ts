import { IsEmail, IsNotEmpty, Matches } from 'class-validator';

export class ForgotPasswordDto {
    @IsEmail({}, { message: 'Email harus valid' })
    @Matches(/^[^@\s]+@gmail\.com$/i, {
        message: 'Email harus menggunakan alamat Gmail (@gmail.com)',
    })
    @IsNotEmpty({ message: 'Email tidak boleh kosong' })
    readonly email: string;
}
