import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_proof_strip" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "lines_consulting_delivery" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "lines_managed_services" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "lines_platforms" varchar;
  ALTER TABLE "pages_blocks_family_cards" ADD COLUMN "lines_training" varchar;
  ALTER TABLE "pages_blocks_problem_rows" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_service_accordion" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_process_steps" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_platform_row" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_industry_rail" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_proof_band" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_upcoming_sessions" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_latest_articles" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_cta_band" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_cta_band" ADD COLUMN "image_id" integer;
  ALTER TABLE "_pages_v_blocks_proof_strip" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "lines_consulting_delivery" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "lines_managed_services" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "lines_platforms" varchar;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD COLUMN "lines_training" varchar;
  ALTER TABLE "_pages_v_blocks_problem_rows" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_service_accordion" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_platform_row" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_industry_rail" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_proof_band" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_upcoming_sessions" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD COLUMN "image_id" integer;
  ALTER TABLE "pages_blocks_cta_band" ADD CONSTRAINT "pages_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD CONSTRAINT "_pages_v_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_cta_band_image_idx" ON "pages_blocks_cta_band" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_cta_band_image_idx" ON "_pages_v_blocks_cta_band" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cta_band" DROP CONSTRAINT "pages_blocks_cta_band_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_cta_band" DROP CONSTRAINT "_pages_v_blocks_cta_band_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_cta_band_image_idx";
  DROP INDEX "_pages_v_blocks_cta_band_image_idx";
  ALTER TABLE "pages_blocks_proof_strip" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "lines_consulting_delivery";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "lines_managed_services";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "lines_platforms";
  ALTER TABLE "pages_blocks_family_cards" DROP COLUMN "lines_training";
  ALTER TABLE "pages_blocks_problem_rows" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_service_accordion" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_platform_row" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_industry_rail" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_proof_band" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_upcoming_sessions" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_latest_articles" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_cta_band" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_cta_band" DROP COLUMN "image_id";
  ALTER TABLE "_pages_v_blocks_proof_strip" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "lines_consulting_delivery";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "lines_managed_services";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "lines_platforms";
  ALTER TABLE "_pages_v_blocks_family_cards" DROP COLUMN "lines_training";
  ALTER TABLE "_pages_v_blocks_problem_rows" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_service_accordion" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_platform_row" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_industry_rail" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_proof_band" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_upcoming_sessions" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_latest_articles" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_cta_band" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_cta_band" DROP COLUMN "image_id";`)
}
