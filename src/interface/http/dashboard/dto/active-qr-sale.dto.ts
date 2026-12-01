import { ApiProperty } from '@nestjs/swagger';

export class ActiveQrSaleDto {

  @ApiProperty()
  comboCode: string;

  @ApiProperty()
  comboName: string;

  @ApiProperty()
  pendingUnits: number;

  @ApiProperty({
    nullable: true,
  })
  tableCode?: string;

  @ApiProperty({
    nullable: true,
  })
  orderNumber?: string;

  @ApiProperty()
  saleType: string;
}
