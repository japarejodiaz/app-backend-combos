import { ApiProperty }
  from '@nestjs/swagger';

export class OrderSummaryDto {

  @ApiProperty()
  orderId: string;

  @ApiProperty()
  orderNumber: string;

  @ApiProperty()
  totalSales: number;

  @ApiProperty()
  totalUnits: number;

  @ApiProperty()
  deliveredUnits: number;

  @ApiProperty()
  pendingUnits: number;

  @ApiProperty()
  status: string;

}