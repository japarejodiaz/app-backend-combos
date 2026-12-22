import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { ComboSaleOrmEntity } from './combo-sale.orm-entity';

@Entity('qr_access')
export class QrAccessOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({
    name: 'company_id',
    type: 'uuid',
  })
  companyId: string;

  @Column({
    name: 'combo_sale_id',
    type: 'uuid',
  })
  comboSaleId: string;

  @Column({
    name: 'token_hash',
    type: 'varchar',
    length: 64,
    unique: true,
  })
  tokenHash: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  active: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt: Date;

  @Column({
    name: 'expires_at',
    type: 'timestamptz',
    nullable: true,
  })
  expiresAt: Date | null;

  @Column({
    name: 'revoked_at',
    type: 'timestamptz',
    nullable: true,
  })
  revokedAt: Date | null;

  @ManyToOne(() => ComboSaleOrmEntity, { onDelete: 'RESTRICT' })
  @JoinColumn([
    {
      name: 'combo_sale_id',
      referencedColumnName: 'id',
    },
    {
      name: 'company_id',
      referencedColumnName: 'companyId',
    },
  ])
  comboSale: ComboSaleOrmEntity;
}
