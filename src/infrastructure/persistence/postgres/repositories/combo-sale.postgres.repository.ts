import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { ComboSaleRepository } from '../../../../domain/combo-sale/repositories/combo-sale.repository';

import { ComboSale } from '../../../../domain/combo-sale/entities/combo-sale.entity';

import { ComboSaleOrmEntity } from '../entities/combo-sale.orm-entity';

import { ComboSaleStatus }
 from '../../../../domain/combo-sale/enums/combo-sale-status.enum';

import { ComboSaleListItem } from '../../../../domain/combo-sale/entities/combo-sale-list-item.entity';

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

  async findSales(
    companyId: string,
    filters: {
      status?: string;
      saleType?: 'DIRECT' | 'ORDER';
      comboId?: string;
    },
  ): Promise<ComboSaleListItem[]> {
    const query = this.repository
      .createQueryBuilder('sale')

      .leftJoin('sale.combo', 'combo')

      .leftJoin('sale.order', 'ord')

      .leftJoin('ord.table', 'dt')

      .where('sale.companyId = :companyId', { companyId });

    // Filtrar por estado
    if (filters.status) {
      query.andWhere('sale.status = :status', {
        status: filters.status,
      });
    }

    // Filtrar por combo
    if (filters.comboId) {
      query.andWhere('sale.comboId = :comboId', {
        comboId: filters.comboId,
      });
    }

    // Ventas directas
    if (filters.saleType === 'DIRECT') {
      query.andWhere('sale.orderId IS NULL');
    }

    // Ventas asociadas a una comanda
    if (filters.saleType === 'ORDER') {
      query.andWhere('sale.orderId IS NOT NULL');
    }

    // Campos de respuesta
    query.select([
      'sale.id AS "id"',
      'sale.companyId AS "companyId"',
      'sale.comboId AS "comboId"',
      'combo.code AS "comboCode"',
      'combo.name AS "comboName"',
      'sale.totalUnits AS "totalUnits"',
      'sale.deliveredUnits AS "deliveredUnits"',
      'sale.status AS "status"',
      'sale.orderId AS "orderId"',
      'ord.orderNumber AS "orderNumber"',
      'dt.code AS "tableCode"',
    ]);

    // Ventas más recientes primero
    query.orderBy('sale.createdAt', 'DESC');

    const entities = await query.getRawMany<{
      id: string;
      companyId: string;
      comboId: string;
      comboCode: string;
      comboName: string;
      totalUnits: number | string;
      deliveredUnits: number | string;
      status: string;
      orderId: string | null;
      orderNumber: string | null;
      tableCode: string | null;
    }>();

    return entities.map((entity) => {
      const totalUnits = Number(entity.totalUnits);

      const deliveredUnits = Number(entity.deliveredUnits);

      return {
        id: entity.id,

        companyId: entity.companyId,

        comboId: entity.comboId,

        comboCode: entity.comboCode,

        comboName: entity.comboName,

        totalUnits,

        deliveredUnits,

        pendingUnits: Math.max(0, totalUnits - deliveredUnits),

        status: entity.status,

        saleType: entity.orderId ? ('ORDER' as const) : ('DIRECT' as const),

        orderId: entity.orderId,

        orderNumber: entity.orderNumber,

        tableCode: entity.tableCode,
      };
    });
  }

  async findSaleDetail(
    companyId: string,
    saleId: string,
  ): Promise<ComboSaleListItem | null> {
    const sales = await this.findSales(companyId, {});

    return sales.find((sale) => sale.id === saleId) ?? null;
  }
}
