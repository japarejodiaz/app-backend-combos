import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { ComboSaleRepository } from '../../../../domain/combo-sale/repositories/combo-sale.repository';

import { ComboSale } from '../../../../domain/combo-sale/entities/combo-sale.entity';

import { ComboSaleOrmEntity } from '../entities/combo-sale.orm-entity'

import { ComboSaleStatus }
 from '../../../../domain/combo-sale/enums/combo-sale-status.enum'

@Injectable()
export class PostgresComboSaleRepository implements ComboSaleRepository {
  constructor(
    @InjectRepository(ComboSaleOrmEntity)
    private readonly repository: Repository<ComboSaleOrmEntity>,
  ) {}

  async create(sale: ComboSale): Promise<ComboSale> {
    const entity = this.repository.create({
      id: sale.id,
      companyId: sale.companyId,
      comboId: sale.comboId,
      totalUnits: sale.totalUnits,
      deliveredUnits: sale.deliveredUnits,
      status: sale.status,
      orderId: sale.orderId,
    });

    await this.repository.save(entity);

    return sale;
  }

  async findById(id: string): Promise<ComboSale | null> {
    const entity = await this.repository.findOne({
      where: { id },
    });

    if (!entity) {
      return null;
    }

    return new ComboSale(
      entity.id,

      entity.companyId,

      entity.comboId,

      entity.totalUnits,

      entity.deliveredUnits,

      entity.status as any,

      entity.orderId,
    );
  }

  async update(sale: ComboSale): Promise<ComboSale> {
    await this.repository.update(sale.id, {
      deliveredUnits: sale.deliveredUnits,
      status: sale.status,
    });

    return sale;
  }

  async findByCompanyAndId(
    companyId: string,
    id: string,
  ): Promise<ComboSale | null> {
    const entity = await this.repository.findOne({
      where: {
        id,
        companyId,
      },
    });

    if (!entity) {
      return null;
    }

    return new ComboSale(
      entity.id,

      entity.companyId,

      entity.comboId,

      entity.totalUnits,

      entity.deliveredUnits,

      entity.status as any,

      entity.orderId,
    );
  }

  async findByOrderId(orderId: string): Promise<ComboSale[]> {
    const entities = await this.repository.find({
      where: {
        orderId,
      },
    });

    return entities.map(
      (entity) =>
        new ComboSale(
          entity.id,

          entity.companyId,

          entity.comboId,

          entity.totalUnits,

          entity.deliveredUnits,

          entity.status as any,

          entity.orderId,
        ),
    );
  }

  async countOpenSales(companyId: string): Promise<number> {
    return this.repository.count({
      where: {
        companyId,

        status: ComboSaleStatus.OPEN,
      },
    });
  }

  async findOpenSales(companyId: string): Promise<ComboSale[]> {
    const entities = await this.repository.find({
      where: {
        companyId,

        status: ComboSaleStatus.OPEN,
      },
    });

    return entities.map(
      (entity) =>
        new ComboSale(
          entity.id,

          entity.companyId,

          entity.comboId,

          entity.totalUnits,

          entity.deliveredUnits,

          entity.status as any,

          entity.orderId,
        ),
    );
  }

  async findActiveSalesForDashboard(companyId: string): Promise<any[]> {
    return await this.repository
      .createQueryBuilder('sale')

      .leftJoin('sale.combo', 'combo')

      .leftJoin('sale.order', 'ord')

      .leftJoin('ord.table', 'table')

      .where('sale.companyId = :companyId', { companyId })

      .andWhere('sale.totalUnits > sale.deliveredUnits')

      .select([
        'combo.code AS "comboCode"',

        'combo.name AS "comboName"',

        'sale.totalUnits AS "totalUnits"',

        'sale.deliveredUnits AS "deliveredUnits"',

        'ord.orderNumber AS "orderNumber"',

        'table.code AS "tableCode"',
      ])

      .getRawMany();
  }
}
