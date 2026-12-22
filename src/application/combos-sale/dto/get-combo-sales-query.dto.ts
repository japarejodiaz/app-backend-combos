import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum SaleTypeFilter {
  DIRECT = 'DIRECT',
  ORDER = 'ORDER',
}

export enum SaleStatusFilter {
  OPEN = 'OPEN',
  CLOSED = 'CLOSED',
}

export class GetComboSalesQueryDto {
  @ApiPropertyOptional({
    enum: SaleStatusFilter,
  })
  @IsOptional()
  @IsEnum(SaleStatusFilter)
  status?: SaleStatusFilter;

  @ApiPropertyOptional({
    enum: SaleTypeFilter,
  })
  @IsOptional()
  @IsEnum(SaleTypeFilter)
  saleType?: SaleTypeFilter;

  @ApiPropertyOptional({
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  comboId?: string;
}
