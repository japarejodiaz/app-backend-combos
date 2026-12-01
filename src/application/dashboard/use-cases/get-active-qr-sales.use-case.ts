import { Injectable }
  from '@nestjs/common';

import { ComboSaleRepository }
  from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { ActiveQrSaleDto }
  from '../../../interface/http/dashboard/dto/active-qr-sale.dto';

@Injectable()
export class GetActiveQrSalesUseCase {
  constructor(private readonly comboSaleRepository: ComboSaleRepository) {}

  async execute(currentUser: any): Promise<ActiveQrSaleDto[]> {
    const sales = await this.comboSaleRepository.findActiveSalesForDashboard(
      currentUser.companyId,
    );

    return sales.map((sale) => ({
      comboCode: sale.comboCode,

      comboName: sale.comboName,

      totalUnits: Number(sale.totalUnits),

      deliveredUnits: Number(sale.deliveredUnits),

      pendingUnits: Number(sale.totalUnits) - Number(sale.deliveredUnits),

      orderNumber: sale.orderNumber,

      tableCode: sale.tableCode,

      saleType: sale.orderNumber ? 'ORDER' : 'DIRECT',
    }));
  }
}