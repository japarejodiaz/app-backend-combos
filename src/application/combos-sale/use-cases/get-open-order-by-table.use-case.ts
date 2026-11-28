import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CustomerOrderRepository }
  from '../../../domain/order/repositories/customer-order.repository';

@Injectable()
export class GetOpenOrderByTableUseCase {

  constructor(
    private readonly repository:
    CustomerOrderRepository,
  ) {}

  async execute(
    currentUser: any,
    tableId: string,
  ) {

    const order =
      await this.repository.findOpenByTable(
        currentUser.companyId,
        tableId,
      );

    if (!order) {

      throw new NotFoundException(
        'Open order not found',
      );

    }

    return order;

  }

}