import { ApiProperty } from '@nestjs/swagger';

export class ComboSaleListResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  companyId: string;

  @ApiProperty()
  comboId: string;

  @ApiProperty()
  comboCode: string;

  @ApiProperty()
  comboName: string;

  @ApiProperty()
  totalUnits: number;

  @ApiProperty()
  deliveredUnits: number;

  @ApiProperty()
  pendingUnits: number;

  @ApiProperty()
  status: string;

  @ApiProperty({
    enum: ['DIRECT', 'ORDER'],
  })
  saleType: string;

  @ApiProperty({
    nullable: true,
  })
  orderId: string | null;

  @ApiProperty({
    nullable: true,
  })
  orderNumber: string | null;

  @ApiProperty({
    nullable: true,
  })
  tableCode: string | null;
}
