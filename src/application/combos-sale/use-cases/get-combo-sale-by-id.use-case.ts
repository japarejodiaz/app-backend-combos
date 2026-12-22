import { Injectable, NotFoundException } from '@nestjs/common';

import { ComboSaleRepository } from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { ComboSaleListItem } from '../../../domain/combo-sale/entities/combo-sale-list-item.entity';

@Injectable()
export class GetComboSaleByIdUseCase {
  constructor(private readonly repository: ComboSaleRepository) {}

  async execute(companyId: string, id: string): Promise<ComboSaleListItem> {
    const comboSale = await this.repository.findSaleDetail(companyId, id);

    if (!comboSale) {
      throw new NotFoundException(`ComboSale ${id} no encontrado`);
    }

    return comboSale;
  }
}
