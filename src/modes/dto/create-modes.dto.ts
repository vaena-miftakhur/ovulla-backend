import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateModesDto {
    @IsNotEmpty({ message: "Jenis mode harus diisi" })
    @IsString({ message: "Jenis mode harus berupa teks" })
    @MaxLength(100, { message: "Jenis mode maksimal 100 karakter" })
    readonly jenis: string;
}