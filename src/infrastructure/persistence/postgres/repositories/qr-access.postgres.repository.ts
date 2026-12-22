import { Injectable, NotFoundException } from '@nestjs/common';

import {
  InjectRepository,
} from '@nestjs/typeorm';

import { Repository, DataSource } from 'typeorm';

import { QrAccess }
  from '../../../../domain/qr-access/entities/qr-access.entity';

import { QrAccessRepository }
  from '../../../../domain/qr-access/repositories/qr-access.repository';

import { QrAccessOrmEntity }
  from '../entities/qr-access.orm-entity';

import { ComboSaleOrmEntity } from '../entities/combo-sale.orm-entity';


@Injectable()
export class PostgresQrAccessRepository implements QrAccessRepository {
  constructor(
    @InjectRepository(QrAccessOrmEntity)
    private readonly repository: Repository<QrAccessOrmEntity>,

    private readonly dataSource: DataSource,
  ) {}

  // ==========================================
  // ORM -> DOMAIN
  // ==========================================

  private toDomain(entity: QrAccessOrmEntity): QrAccess {
    return new QrAccess(
      entity.id,
      entity.companyId,
      entity.comboSaleId,
      entity.tokenHash,
      entity.active,
      entity.createdAt,
      entity.expiresAt,
      entity.revokedAt,
    );
  }

  // ==========================================
  // DOMAIN -> ORM
  // ==========================================

  private toOrm(domain: QrAccess): QrAccessOrmEntity {
    const entity = new QrAccessOrmEntity();

    entity.id = domain.id;
    entity.companyId = domain.companyId;
    entity.comboSaleId = domain.comboSaleId;

    entity.tokenHash = domain.tokenHash;

    entity.active = domain.active;

    entity.createdAt = domain.createdAt;

    entity.expiresAt = domain.expiresAt;

    entity.revokedAt = domain.revokedAt;

    return entity;
  }

  // ==========================================
  // CREATE
  // ==========================================

  async create(access: QrAccess): Promise<QrAccess> {
    const entity = this.toOrm(access);

    const saved = await this.repository.save(entity);

    return this.toDomain(saved);
  }

  // ==========================================
  // FIND BY TOKEN HASH
  // ==========================================

  async findByTokenHash(tokenHash: string): Promise<QrAccess | null> {
    const entity = await this.repository.findOne({
      where: {
        tokenHash,
      },
    });

    return entity ? this.toDomain(entity) : null;
  }

  // ==========================================
  // FIND ACTIVE BY COMBO SALE
  // ==========================================

  async findActiveByComboSaleId(
    companyId: string,
    comboSaleId: string,
  ): Promise<QrAccess | null> {
    const entity = await this.repository.findOne({
      where: {
        companyId,
        comboSaleId,
        active: true,
      },
    });

    return entity ? this.toDomain(entity) : null;
  }

  // ==========================================
  // REVOKE
  // ==========================================

  async revoke(
    companyId: string,
    comboSaleId: string,
    revokedAt: Date,
  ): Promise<void> {
    await this.repository.update(
      {
        companyId,
        comboSaleId,
        active: true,
      },
      {
        active: false,
        revokedAt,
      },
    );
  }

  async replaceActiveAccess(access: QrAccess): Promise<QrAccess> {
    return this.dataSource.transaction(async (manager) => {
      // 1. Bloquear la venta correspondiente.

      const sale = await manager
        .getRepository(ComboSaleOrmEntity)
        .createQueryBuilder('sale')
        .setLock('pessimistic_write')
        .where('sale.id = :saleId', {
          saleId: access.comboSaleId,
        })
        .andWhere('sale.companyId = :companyId', {
          companyId: access.companyId,
        })
        .getOne();

      if (!sale) {
        throw new NotFoundException(
          'La venta no existe o no pertenece a la empresa',
        );
      }

      // 2. Revocar cualquier acceso activo anterior.

      await manager.getRepository(QrAccessOrmEntity).update(
        {
          companyId: access.companyId,
          comboSaleId: access.comboSaleId,
          active: true,
        },
        {
          active: false,
          revokedAt: new Date(),
        },
      );

      // 3. Crear el nuevo acceso.

      const entity = manager.getRepository(QrAccessOrmEntity).create({
        id: access.id,
        companyId: access.companyId,
        comboSaleId: access.comboSaleId,
        tokenHash: access.tokenHash,
        active: true,
        createdAt: access.createdAt,
        expiresAt: access.expiresAt,
        revokedAt: null,
      });

      const saved = await manager.getRepository(QrAccessOrmEntity).save(entity);

      // 4. La transacción se confirma
      // solamente si todas las operaciones funcionan.

      return this.toDomain(saved);
    });
  }
}
