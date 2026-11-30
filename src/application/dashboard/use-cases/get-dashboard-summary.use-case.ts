import {
  Injectable,
} from '@nestjs/common';

import { CustomerOrderRepository }
  from '../../../domain/order/repositories/customer-order.repository';

import { ComboRepository }
  from '../../../domain/combo/repositories/combo.repository';

import { ComboSaleRepository }
  from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { DeliveryLogRepository }
  from '../../../domain/delivery-log/repositories/delivery-log.repository';

@Injectable()
export class GetDashboardSummaryUseCase {

  constructor(

    private readonly orderRepository:
    CustomerOrderRepository,

    private readonly comboSaleRepository:
    ComboSaleRepository,

    private readonly comboRepository:
    ComboRepository,

    private readonly deliveryRepository:
    DeliveryLogRepository,

  ) {}

  async execute(
    currentUser: any,
  ) {

    const [

      occupiedTables,

      openOrders,

      activeQrSales,

      activeCombos,

      deliveriesToday,

    ] = await Promise.all([

      this.orderRepository
        .countOccupiedTables(
          currentUser.companyId,
        ),

      this.orderRepository
        .countOpenOrders(
          currentUser.companyId,
        ),

      this.comboSaleRepository
        .countOpenSales(
          currentUser.companyId,
        ),

      this.comboRepository
        .countActiveCombos(
          currentUser.companyId,
        ),

      this.deliveryRepository
        .countTodayDeliveries(
          currentUser.companyId,
        ),

    ]);

    const sales =
      await this.comboSaleRepository
        .findOpenSales(
          currentUser.companyId,
        );

    const pendingUnits =
      sales.reduce(

        (
          total,
          sale,
        ) =>

          total +

          (
            sale.totalUnits -
            sale.deliveredUnits
          ),

        0,

      );

    return {

      occupiedTables,

      openOrders,

      activeQrSales,

      deliveriesToday,

      activeCombos,

      pendingUnits,

    };

  }

}