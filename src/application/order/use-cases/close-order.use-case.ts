import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { CustomerOrderRepository }
  from '../../../domain/order/repositories/customer-order.repository';

import { OrderStatus }
  from '../../../domain/order/enums/order-status.enum';

import { ComboSaleRepository }
  from '../../../domain/combo-sale/repositories/combo-sale.repository';

import { ComboSaleStatus }
  from '../../../domain/combo-sale/enums/combo-sale-status.enum';

import { UserRole }
  from '../../../domain/user/enums/user-role.enum';

@Injectable()
export class CloseOrderUseCase {

  constructor(
    private readonly repository:
    CustomerOrderRepository,
    private readonly comboSaleRepository:
    ComboSaleRepository,
  ) {}

  async execute(
    currentUser: any,
    id: string,
  ) {

    const order =

      currentUser.role ===
      UserRole.SUPER_ADMIN

        ? await this.repository.findById(
          id,
        )

        : await this.repository.findByCompanyAndId(
          currentUser.companyId,
          id,
        );

    if (!order) {

      throw new NotFoundException(
        'Order not found',
      );

    }

    if (
      order.status !==
      OrderStatus.OPEN
    ) {

      throw new ConflictException(
        'Order is not open',
      );

    }

    const sales =
      await this.comboSaleRepository
        .findByOrderId(
          order.id,
        );

    const openSales =
      sales.filter(

        sale =>

          sale.status ===
          ComboSaleStatus.OPEN,

      );

    if (
      openSales.length > 0
    ) {

      throw new ConflictException(
        'Order has open combo sales',
      );

    }

    order.status =
      OrderStatus.CLOSED;

    order.closedAt =
      new Date();

    return this.repository.update(
      order,
    );

  }

}