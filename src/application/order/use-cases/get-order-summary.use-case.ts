import {
  Injectable,
  NotFoundException,
} from '@nestjs/common'

import { CustomerOrderRepository }  from '../../../domain/order/repositories/customer-order.repository';
import { ComboSaleRepository }  from '../../../domain/combo-sale/repositories/combo-sale.repository';

@Injectable()
export class GetOrderSummaryUseCase {

  constructor(

    private readonly orderRepository:
    CustomerOrderRepository,

    private readonly comboSaleRepository:
    ComboSaleRepository,

  ) {}

  async execute(
    currentUser: any,
    orderId: string,
  ) {

    const order =
      await this.orderRepository
        .findByCompanyAndId(
          currentUser.companyId,
          orderId,
        );

    if (!order) {

      throw new NotFoundException(
        'Order not found',
      );

    }

    const sales =
      await this.comboSaleRepository
        .findByOrderId(
          order.id,
        );

    return {

      orderId:
      order.id,

      orderNumber:
      order.orderNumber,

      totalSales:
      sales.length,

      totalUnits:
        sales.reduce(
          (a, b) =>
            a + b.totalUnits,
          0,
        ),

      deliveredUnits:
        sales.reduce(
          (a, b) =>
            a + b.deliveredUnits,
          0,
        ),

      pendingUnits:
        sales.reduce(
          (a, b) =>
            a + b.pendingUnits,
          0,
        ),

      status:
      order.status,

    };

  }

}