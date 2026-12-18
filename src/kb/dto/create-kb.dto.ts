import { IsNotEmpty, IsString, IsUUID, MaxLength } from "class-validator";

export class CreateKbDto {
    @IsNotEmpty({ message: "Kategori KB harus diisi" })
    @IsString({ message: "Kategori KB harus berupa teks" })
    @MaxLength(100, { message: "Kategori KB maksimal 100 karakter" })
    readonly kategori: string;

    @IsNotEmpty({ message: "Periode KB harus diisi" })
    @IsString({ message: "Periode KB harus berupa teks" })
    @MaxLength(100, { message: "Periode KB maksimal 100 karakter" })
    readonly periode: string;

    @IsNotEmpty({ message: "Administrator harus diisi" })
    @IsUUID('4', { message: "Administrator ID tidak valid" })
    readonly administrator_id: string;
}
