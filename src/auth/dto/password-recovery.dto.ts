import {
    IsEmail,
    IsNotEmpty,
    IsString,
    Matches,
    MinLength,
} from 'class-validator';

export class PasswordRecoveryDto {
    @IsEmail({}, { message: 'Email harus valid' })
    @Matches(/^[^@\s]+@gmail\.com$/i, {
        message: 'Email harus menggunakan alamat Gmail (@gmail.com)',
    })
    @IsNotEmpty({ message: 'Email tidak boleh kosong' })
    readonly email: string;

    @IsString({ message: 'Reset token harus berupa teks' })
    @IsNotEmpty({ message: 'Reset token tidak boleh kosong' })
    readonly resetToken: string;

    @IsString({ message: 'Password baru harus berupa teks' })
    @IsNotEmpty({ message: 'Password baru tidak boleh kosong' })
    @MinLength(8, { message: 'Password baru minimal 8 karakter' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
        message: 'Password harus memiliki huruf besar, huruf kecil, dan angka',
    })
    readonly newPassword: string;
}
