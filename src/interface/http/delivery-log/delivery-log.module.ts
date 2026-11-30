import { Module }
  from '@nestjs/common';

import { TypeOrmModule }
  from '@nestjs/typeorm';

import { DeliveryLogOrmEntity }
  from '../../../infrastructure/persistence/postgres/entities/delivery-log.orm-entity';

import { DeliveryLogRepository }
  from '../../../domain/delivery-log/repositories/delivery-log.repository';

import { DeliveryLogPostgresRepository }
  from '../../../infrastructure/persistence/postgres/repositories/delivery-log.postgres.repository';

@Module({

  imports: [

    TypeOrmModule.forFeature([
      DeliveryLogOrmEntity,
    ]),

  ],

  providers: [

    {

      provide:
      DeliveryLogRepository,

      useClass:
      DeliveryLogPostgresRepository,

    },

  ],

  exports: [

    DeliveryLogRepository,

  ],

})

export class DeliveryLogModule {}
