import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCombos1795813069080 implements MigrationInterface {

    public async up(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`

      CREATE TABLE combos (

        id UUID NOT NULL,

        company_id UUID NOT NULL,

        code VARCHAR(20) NOT NULL,

        name VARCHAR(100) NOT NULL,

        description VARCHAR(255),

        active BOOLEAN NOT NULL DEFAULT TRUE,

        created_at TIMESTAMP NOT NULL DEFAULT NOW(),

        updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_combos
        PRIMARY KEY (id)

      );

    `);

        await queryRunner.query(`

      ALTER TABLE combos

      ADD CONSTRAINT fk_combos_company

      FOREIGN KEY (company_id)

      REFERENCES companies(id);

    `);

        await queryRunner.query(`

      CREATE UNIQUE INDEX

      uk_combos_company_code

      ON combos (

        company_id,

        code

      );

    `);

        await queryRunner.query(`

      CREATE INDEX

      idx_combos_company

      ON combos(company_id);

    `);

        await queryRunner.query(`

      CREATE INDEX

      idx_combos_active

      ON combos(active);

    `);

    }

    public async down(
      queryRunner: QueryRunner,
    ): Promise<void> {

        await queryRunner.query(`
            DROP INDEX IF EXISTS idx_combos_active;
        `);

        await queryRunner.query(`
            DROP INDEX IF EXISTS idx_combos_company;
        `);

        await queryRunner.query(`
            DROP INDEX IF EXISTS uk_combos_company_code;
        `);

        await queryRunner.query(`
            DROP TABLE IF EXISTS combos;
        `);
    }

}
