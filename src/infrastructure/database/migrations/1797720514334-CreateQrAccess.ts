import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
  TableUnique,
} from 'typeorm';

export class CreateQrAccess1797720514334 implements MigrationInterface {
  name = 'CreateQrAccess1797720514334';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1. Preparar la clave compuesta de ComboSale.

    const comboSalesTable = await queryRunner.getTable('combo_sales');

    if (!comboSalesTable) {
      throw new Error('La tabla combo_sales no existe');
    }

    const hasCompositeUnique =
      comboSalesTable.uniques.some(
        (unique) =>
          unique.columnNames.length === 2 &&
          unique.columnNames.includes('id') &&
          unique.columnNames.includes('company_id'),
      ) ||
      comboSalesTable.indices.some(
        (index) =>
          index.isUnique &&
          index.columnNames.length === 2 &&
          index.columnNames.includes('id') &&
          index.columnNames.includes('company_id'),
      );

    if (!hasCompositeUnique) {
      await queryRunner.createUniqueConstraint(
        'combo_sales',
        new TableUnique({
          name: 'uq_combo_sales_id_company',
          columnNames: ['id', 'company_id'],
        }),
      );
    }

    // 2. Crear tabla QR Access.

    await queryRunner.createTable(
      new Table({
        name: 'qr_access',

        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
          },
          {
            name: 'company_id',
            type: 'uuid',
          },
          {
            name: 'combo_sale_id',
            type: 'uuid',
          },
          {
            name: 'token_hash',
            type: 'varchar',
            length: '64',
            isUnique: true,
          },
          {
            name: 'active',
            type: 'boolean',
            default: true,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'expires_at',
            type: 'timestamptz',
            isNullable: true,
          },
          {
            name: 'revoked_at',
            type: 'timestamptz',
            isNullable: true,
          },
        ],
      }),
      true,
    );

    // 3. Clave foránea compuesta para multiempresa.

    await queryRunner.createForeignKey(
      'qr_access',
      new TableForeignKey({
        name: 'fk_qr_access_sale_company',

        columnNames: ['combo_sale_id', 'company_id'],

        referencedTableName: 'combo_sales',

        referencedColumnNames: ['id', 'company_id'],

        onDelete: 'RESTRICT',
      }),
    );

    // 4. Índice por empresa.

    await queryRunner.createIndex(
      'qr_access',
      new TableIndex({
        name: 'idx_qr_access_company',
        columnNames: ['company_id'],
      }),
    );

    // 5. Índice por venta.

    await queryRunner.createIndex(
      'qr_access',
      new TableIndex({
        name: 'idx_qr_access_combo_sale',
        columnNames: ['combo_sale_id'],
      }),
    );

    // 6. Solo un QR activo por venta.

    await queryRunner.query(`
      CREATE UNIQUE INDEX uq_qr_access_active_sale
      ON qr_access (combo_sale_id)
      WHERE active = TRUE
    `);

    // 7. Validar hash SHA-256.

    await queryRunner.query(`
      ALTER TABLE qr_access
      ADD CONSTRAINT chk_qr_access_token_hash
      CHECK (
        token_hash ~ '^[0-9a-f]{64}$'
      )
    `);

    // 8. Validar expiración.

    await queryRunner.query(`
      ALTER TABLE qr_access
      ADD CONSTRAINT chk_qr_access_expiration
      CHECK (
        expires_at IS NULL
        OR expires_at > created_at
      )
    `);

    // 9. Validar revocación.

    await queryRunner.query(`
      ALTER TABLE qr_access
      ADD CONSTRAINT chk_qr_access_revocation
      CHECK (
        active = FALSE
        OR revoked_at IS NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Eliminar tabla y sus dependencias.

    await queryRunner.dropTable('qr_access', true, true, true);

    // Eliminar únicamente la restricción
    // creada por esta migración.

    const comboSalesTable = await queryRunner.getTable('combo_sales');

    const createdConstraint = comboSalesTable?.uniques.find(
      (unique) => unique.name === 'uq_combo_sales_id_company',
    );

    if (createdConstraint) {
      await queryRunner.dropUniqueConstraint('combo_sales', createdConstraint);
    }
  }
}
