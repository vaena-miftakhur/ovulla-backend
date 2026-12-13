import { IsInt, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateTransactionsDetailDto {
  @IsNotEmpty({ message: 'Transaksi harus diisi' })
  @IsUUID('4', { message: 'Transaksi ID tidak valid' })
  readonly transaksi_id: string;

  @IsNotEmpty({ message: 'Pertanyaan harus diisi' })
  @IsInt({ message: 'Pertanyaan ID harus berupa angka' })
  readonly pertanyaan_id: number;

  @IsNotEmpty({ message: 'Jawaban harus diisi' })
  @IsString({ message: 'Jawaban harus berupa teks' })
  readonly jawaban: string;
}
