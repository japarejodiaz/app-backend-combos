import { ApiProperty } from '@nestjs/swagger';

export class PublicConsumptionResponseDto {

  @ApiProperty({
    example: 'Combo Premium',
  })
  comboName: string;

  @ApiProperty({
    example: 12,
  })
  totalUnits: number;

  @ApiProperty({
    example: 2,
  })
  deliveredUnits: number;

  @ApiProperty({
    example: 10,
  })
  pendingUnits: number;

  @ApiProperty({
    example: 'OPEN',
  })
  status: string;
}