import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { OrderModule } from '../order/order.module';

import { QrAccessOrmEntity } from '../../../infrastructure/persistence/postgres/entities/qr-access.orm-entity';

import { QrAccessRepository } from '../../../domain/qr-access/repositories/qr-access.repository';

import { PostgresQrAccessRepository } from '../../../infrastructure/persistence/postgres/repositories/qr-access.postgres.repository';

import { CreateQrAccessUseCase } from '../../../application/qr-access/use-cases/create-qr-access.use-case';

import { GetPublicConsumptionUseCase } from '../../../application/qr-access/use-cases/get-public-consumption.use-case';
import { RevokeQrAccessUseCase }
  from '../../../application/qr-access/use-cases/revoke-qr-access.use-case';

import { GenerateQrTokenService } from '../../../infrastructure/security/services/generate-qr-token.service';

import { QrAccessController } from './qr-access.controller';
import { PublicQrController } from './public-qr.controller';


@Module({
  imports: [TypeOrmModule.forFeature([QrAccessOrmEntity]), OrderModule],

  controllers: [QrAccessController, PublicQrController],

  providers: [
    CreateQrAccessUseCase,
    GetPublicConsumptionUseCase,
    GenerateQrTokenService,
    RevokeQrAccessUseCase,
    {
      provide: QrAccessRepository,
      useClass: PostgresQrAccessRepository,
    },
  ],

  exports: [CreateQrAccessUseCase, GenerateQrTokenService],
})
export class QrAccessModule {}
