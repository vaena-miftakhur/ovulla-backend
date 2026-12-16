import { IsNotEmpty, IsString } from 'class-validator';

export class GoogleLoginDto {
  @IsString({ message: 'Google ID token harus berupa teks' })
  @IsNotEmpty({ message: 'Google ID token tidak boleh kosong' })
  readonly idToken: string;
}
