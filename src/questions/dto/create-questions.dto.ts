import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateQuestionsDto {
    @IsNotEmpty({ message: "Pertanyaan harus diisi" })
    @IsString({ message: "Pertanyaan harus berupa teks" })
    @MaxLength(255, { message: "Pertanyaan maksimal 255 karakter" })
    readonly questions: string;

    @IsNotEmpty({ message: "Tipe harus diisi" })
    @IsIn(['yes/no', 'angka'], { message: "Tipe harus yes/no atau angka" })
    readonly type: string;
}