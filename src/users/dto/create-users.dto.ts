import {
    IsEmail,
    IsDateString,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
    MaxLength,
    MinLength,
} from "class-validator";

export class CreateUsersDto {
    @IsNotEmpty({ message: "Nama harus diisi" })
    @IsString({ message: "Nama harus berupa teks" })
    @MaxLength(100, { message: "Nama maksimal 100 karakter" })
    readonly nama: string;

    @IsNotEmpty({ message: "Email harus diisi" })
    @IsEmail({}, { message: "Format email tidak valid" })
    @Matches(/^[^@\s]+@gmail\.com$/i, {
        message: "Email harus menggunakan alamat Gmail (@gmail.com)",
    })
    @MaxLength(100, { message: "Email maksimal 100 karakter" })
    readonly email: string;

    @IsNotEmpty({ message: "Password harus diisi" })
    @IsString({ message: "Password harus berupa teks" })
    @MinLength(8, { message: "Password minimal 8 karakter" })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
        message: "Password harus memiliki huruf besar, huruf kecil, dan angka",
    })
    readonly password: string;

    @IsOptional()
    @IsDateString({}, { message: "Tanggal haid terakhir tidak valid" })
    readonly tanggal_haid_terakhir?: string;
}