import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateStoryDto {
    @IsNotEmpty({ message: "User ID harus diisi" })
    @IsUUID(undefined, { message: "User ID harus berupa UUID" })
    readonly user_id: string;

    @IsNotEmpty({ message: "Kategori harus diisi" })
    @IsInt({ message: "Kategori harus berupa angka" })
    readonly category_id: number;

    @IsOptional()
    @IsString({ message: "Foto harus berupa teks" })
    readonly foto?: string;
}