import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateCategoryStoryDto {
    @IsNotEmpty({ message: "Nama kategori harus diisi" })
    @IsString({ message: "Nama kategori harus berupa teks" })
    @MaxLength(100, { message: "Nama kategori maksimal 100 karakter" })
    readonly category_name: string;
}