import { Injectable, BadRequestException } from '@nestjs/common';

import { ComboSaleRepository } from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { GetComboSalesQueryDto } from '../dto/get-combo-sales-query.dto';
import { ComboSaleListItem } from '../../../domain/combo-sale/entities/combo-sale-list-item.entity';

import { UserRole } from '../../../domain/user/enums/user-role.enum';

@Injectable()
export class GetComboSalesUseCase {
  constructor(private readonly comboSaleRepository: ComboSaleRepository) {}

  async execute(
    currentUser: any,
    filters: GetComboSalesQueryDto,
  ): Promise<ComboSaleListItem[]> {
    if (!currentUser?.companyId) {
      throw new BadRequestException('Company context is required');
    }

    return this.comboSaleRepository.findSales(currentUser.companyId, {
      status: filters.status,
      saleType: filters.saleType,
      comboId: filters.comboId,
    });
  }
}
