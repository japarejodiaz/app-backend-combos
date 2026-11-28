import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterOrderNumberToVarchar1795792108968 implements MigrationInterface {

    public async up(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`
      ALTER TABLE orders
      ALTER COLUMN order_number
      TYPE VARCHAR(20)
      USING order_number::varchar;
    `);

    }

    public async down(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`
      ALTER TABLE orders
      ALTER COLUMN order_number
      TYPE INTEGER
      USING order_number::integer;
    `);

    }

}
