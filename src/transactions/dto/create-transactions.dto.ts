import {
    IsDateString,
    IsInt,
    IsNotEmpty,
    IsString,
    IsUUID,
    MaxLength,
} from "class-validator";

export class CreateTransactionsDto {
    @IsNotEmpty({ message: "User harus diisi" })
    @IsUUID('4', { message: "User ID tidak valid" })
    readonly user_id: string;

    @IsNotEmpty({ message: "Mode harus diisi" })
    @IsInt({ message: "Mode ID harus berupa angka" })
    readonly mode_id: number;

    @IsNotEmpty({ message: "Tanggal transaksi harus diisi" })
    @IsDateString({}, { message: "Tanggal transaksi tidak valid" })
    readonly tanggal_transaksi: string;

    @IsNotEmpty({ message: "Tanggal terakhir harus diisi" })
    @IsDateString({}, { message: "Tanggal terakhir tidak valid" })
    readonly tanggal_terakhir: string;

    @IsNotEmpty({ message: "Siklus harus diisi" })
    @IsString({ message: "Siklus harus berupa teks" })
    @MaxLength(20, { message: "Siklus maksimal 20 karakter" })
    readonly siklus: string;
}