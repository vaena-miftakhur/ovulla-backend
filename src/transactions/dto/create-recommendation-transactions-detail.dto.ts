import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateRecommendationTransactionsDetailDto {
  @IsNotEmpty({ message: 'Transaksi harus diisi' })
  @IsUUID('4', { message: 'Transaksi ID tidak valid' })
  readonly transaksi_id: string;

  @IsNotEmpty({ message: 'Rekomendasi harus diisi' })
  @IsString({ message: 'Rekomendasi harus berupa teks' })
  readonly rekomendasi: string;
}
