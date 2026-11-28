import { MigrationInterface, QueryRunner } from "typeorm";

export class AddComboForeignKeyToComboSales1795813808625 implements MigrationInterface {

    public async up(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`

      ALTER TABLE combo_sales

      ADD CONSTRAINT fk_combo_sales_combo

      FOREIGN KEY (combo_id)

      REFERENCES combos(id);

    `);

    }

    public async down(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`

      ALTER TABLE combo_sales

      DROP CONSTRAINT IF EXISTS
      fk_combo_sales_combo;

    `);

    }

}
