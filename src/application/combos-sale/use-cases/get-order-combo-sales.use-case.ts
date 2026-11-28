import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CustomerOrderRepository }
  from '../../../domain/order/repositories/customer-order.repository';

import { ComboSaleRepository }
  from '../../../domain/combo-sale/repositories/combo-sale.repository';

@Injectable()
export class GetOrderComboSalesUseCase {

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

    return this.comboSaleRepository
      .findByOrderId(
        order.id,
      );

  }

}