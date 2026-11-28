import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_proof_strip" ADD COLUMN "statement" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "intro" varchar;
  ALTER TABLE "_pages_v_blocks_proof_strip" ADD COLUMN "statement" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "intro" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_proof_strip" DROP COLUMN "statement";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_proof_strip" DROP COLUMN "statement";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "intro";`)
}
