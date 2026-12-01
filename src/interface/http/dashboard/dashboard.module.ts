import { Module }
  from '@nestjs/common';

import { DashboardController }
  from './dashboard.controller';

import { GetDashboardSummaryUseCase }
  from '../../../application/dashboard/use-cases/get-dashboard-summary.use-case';
import { GetActiveQrSalesUseCase }
  from '../../../application/dashboard/use-cases/get-active-qr-sales.use-case';

import { OrderModule }
  from '../order/order.module';

import { ComboModule }
  from '../combo/combo.module';

import { DeliveryLogModule }
  from '../delivery-log/delivery-log.module';
import { CustomerOrderRepository } from '../../../domain/order/repositories/customer-order.repository';
import { ComboSaleRepository } from '../../../domain/combo-sale/repositories/combo-sale.repository';
import { DeliveryLogPostgresRepository } from '../../../infrastructure/persistence/postgres/repositories/delivery-log.postgres.repository';

@Module({
  imports: [OrderModule, ComboModule, DeliveryLogModule],

  controllers: [DashboardController],

  providers: [GetDashboardSummaryUseCase, GetActiveQrSalesUseCase],
})
export class DashboardModule {}