import { ApiProperty }
  from '@nestjs/swagger';

export class DashboardSummaryDto {

  @ApiProperty()
  occupiedTables: number;

  @ApiProperty()
  openOrders: number;

  @ApiProperty()
  activeQrSales: number;

  @ApiProperty()
  deliveriesToday: number;

  @ApiProperty()
  activeCombos: number;

  @ApiProperty()
  pendingUnits: number;

}