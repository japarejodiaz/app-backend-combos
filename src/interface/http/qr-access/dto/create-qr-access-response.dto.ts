import { ApiProperty } from '@nestjs/swagger';

export class CreateQrAccessResponseDto {
  @ApiProperty({ format: 'uuid' })
  qrAccessId: string;

  @ApiProperty({ format: 'uuid' })
  comboSaleId: string;

  @ApiProperty({
    description: 'Token público entregado una sola vez',
  })
  token: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({
    nullable: true,
  })
  expiresAt: Date | null;
}
