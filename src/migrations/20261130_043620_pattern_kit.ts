import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_jump" AS ENUM('none', 'serviceGroups', 'platformFamilies', 'industryGroups');
  CREATE TYPE "public"."enum_pages_blocks_proof_strip_layout" AS ENUM('centred', 'split');
  CREATE TYPE "public"."enum_pages_blocks_problem_rows_source" AS ENUM('home', 'services', 'platforms');
  CREATE TYPE "public"."enum_pages_blocks_process_steps_layout" AS ENUM('row', 'track');
  CREATE TYPE "public"."enum_pages_blocks_latest_articles_layout" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum_pages_blocks_collection_index_layout" AS ENUM('cards', 'index', 'tiles');
  CREATE TYPE "public"."enum_pages_blocks_first_step_layout" AS ENUM('panel', 'band', 'photo');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_jump" AS ENUM('none', 'serviceGroups', 'platformFamilies', 'industryGroups');
  CREATE TYPE "public"."enum__pages_v_blocks_proof_strip_layout" AS ENUM('centred', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_problem_rows_source" AS ENUM('home', 'services', 'platforms');
  CREATE TYPE "public"."enum__pages_v_blocks_process_steps_layout" AS ENUM('row', 'track');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_articles_layout" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_index_layout" AS ENUM('cards', 'index', 'tiles');
  CREATE TYPE "public"."enum__pages_v_blocks_first_step_layout" AS ENUM('panel', 'band', 'photo');
  CREATE TABLE "pages_blocks_family_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"platform_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_first_step" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_pages_blocks_first_step_layout" DEFAULT 'panel',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_scenario_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_family_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"platform_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_first_step" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__pages_v_blocks_first_step_layout" DEFAULT 'panel',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_scenario_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "jump" "enum_pages_blocks_hero_jump" DEFAULT 'none';
  ALTER TABLE "pages_blocks_proof_strip" ADD COLUMN "layout" "enum_pages_blocks_proof_strip_layout" DEFAULT 'centred';
  ALTER TABLE "pages_blocks_proof_strip" ADD COLUMN "show_proof" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_problem_rows" ADD COLUMN "source" "enum_pages_blocks_problem_rows_source" DEFAULT 'home';
  ALTER TABLE "pages_blocks_process_steps" ADD COLUMN "layout" "enum_pages_blocks_process_steps_layout" DEFAULT 'row';
  ALTER TABLE "pages_blocks_latest_articles" ADD COLUMN "layout" "enum_pages_blocks_latest_articles_layout" DEFAULT 'cards';
  ALTER TABLE "pages_blocks_collection_index" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_collection_index" ADD COLUMN "layout" "enum_pages_blocks_collection_index_layout" DEFAULT 'cards';
  ALTER TABLE "pages_rels" ADD COLUMN "industries_id" integer;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "jump" "enum__pages_v_blocks_hero_jump" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_proof_strip" ADD COLUMN "layout" "enum__pages_v_blocks_proof_strip_layout" DEFAULT 'centred';
  ALTER TABLE "_pages_v_blocks_proof_strip" ADD COLUMN "show_proof" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_problem_rows" ADD COLUMN "source" "enum__pages_v_blocks_problem_rows_source" DEFAULT 'home';
  ALTER TABLE "_pages_v_blocks_process_steps" ADD COLUMN "layout" "enum__pages_v_blocks_process_steps_layout" DEFAULT 'row';
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD COLUMN "layout" "enum__pages_v_blocks_latest_articles_layout" DEFAULT 'cards';
  ALTER TABLE "_pages_v_blocks_collection_index" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_collection_index" ADD COLUMN "layout" "enum__pages_v_blocks_collection_index_layout" DEFAULT 'cards';
  ALTER TABLE "_pages_v_rels" ADD COLUMN "industries_id" integer;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_uses_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_what_we_do_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_start_eyebrow" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_start_next" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_family_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_part_of" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_also_covers" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_problems_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_sectors_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_learn_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_course_tag" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_article_tag" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_faq_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_cta_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "platform_page_cta_body" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_challenges_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_scenarios_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_scenario_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_scenarios_note" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_services_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_platforms_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_compliance_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_compliance_note" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_case_study_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_faq_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_cta_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "industry_page_cta_body" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_jump_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_filter_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_filter_all" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_filter_result" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_count_services" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_count_platforms" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_count_industries" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "hubs_explore_sector" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_uses_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_what_we_do_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_start_eyebrow" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_start_next" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_family_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_part_of" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_also_covers" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_problems_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_sectors_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_learn_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_course_tag" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_article_tag" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_faq_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_cta_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_platform_page_cta_body" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_challenges_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_scenarios_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_scenario_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_scenarios_note" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_services_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_platforms_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_compliance_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_compliance_note" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_case_study_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_faq_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_cta_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_industry_page_cta_body" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_jump_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_filter_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_filter_all" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_filter_result" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_count_services" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_count_platforms" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_count_industries" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_hubs_explore_sector" varchar;
  ALTER TABLE "pages_blocks_family_map" ADD CONSTRAINT "pages_blocks_family_map_platform_id_platforms_id_fk" FOREIGN KEY ("platform_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_family_map" ADD CONSTRAINT "pages_blocks_family_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_first_step" ADD CONSTRAINT "pages_blocks_first_step_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_first_step" ADD CONSTRAINT "pages_blocks_first_step_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_scenario_spotlight" ADD CONSTRAINT "pages_blocks_scenario_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_family_map" ADD CONSTRAINT "_pages_v_blocks_family_map_platform_id_platforms_id_fk" FOREIGN KEY ("platform_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_family_map" ADD CONSTRAINT "_pages_v_blocks_family_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_first_step" ADD CONSTRAINT "_pages_v_blocks_first_step_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_first_step" ADD CONSTRAINT "_pages_v_blocks_first_step_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_scenario_spotlight" ADD CONSTRAINT "_pages_v_blocks_scenario_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_family_map_order_idx" ON "pages_blocks_family_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_family_map_parent_id_idx" ON "pages_blocks_family_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_family_map_path_idx" ON "pages_blocks_family_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_family_map_platform_idx" ON "pages_blocks_family_map" USING btree ("platform_id");
  CREATE INDEX "pages_blocks_first_step_order_idx" ON "pages_blocks_first_step" USING btree ("_order");
  CREATE INDEX "pages_blocks_first_step_parent_id_idx" ON "pages_blocks_first_step" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_first_step_path_idx" ON "pages_blocks_first_step" USING btree ("_path");
  CREATE INDEX "pages_blocks_first_step_image_idx" ON "pages_blocks_first_step" USING btree ("image_id");
  CREATE INDEX "pages_blocks_scenario_spotlight_order_idx" ON "pages_blocks_scenario_spotlight" USING btree ("_order");
  CREATE INDEX "pages_blocks_scenario_spotlight_parent_id_idx" ON "pages_blocks_scenario_spotlight" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_scenario_spotlight_path_idx" ON "pages_blocks_scenario_spotlight" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_family_map_order_idx" ON "_pages_v_blocks_family_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_family_map_parent_id_idx" ON "_pages_v_blocks_family_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_family_map_path_idx" ON "_pages_v_blocks_family_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_family_map_platform_idx" ON "_pages_v_blocks_family_map" USING btree ("platform_id");
  CREATE INDEX "_pages_v_blocks_first_step_order_idx" ON "_pages_v_blocks_first_step" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_first_step_parent_id_idx" ON "_pages_v_blocks_first_step" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_first_step_path_idx" ON "_pages_v_blocks_first_step" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_first_step_image_idx" ON "_pages_v_blocks_first_step" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_scenario_spotlight_order_idx" ON "_pages_v_blocks_scenario_spotlight" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_scenario_spotlight_parent_id_idx" ON "_pages_v_blocks_scenario_spotlight" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_scenario_spotlight_path_idx" ON "_pages_v_blocks_scenario_spotlight" USING btree ("_path");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_industries_id_idx" ON "pages_rels" USING btree ("industries_id");
  CREATE INDEX "_pages_v_rels_industries_id_idx" ON "_pages_v_rels" USING btree ("industries_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_family_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_first_step" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_scenario_spotlight" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_family_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_first_step" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_scenario_spotlight" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_family_map" CASCADE;
  DROP TABLE "pages_blocks_first_step" CASCADE;
  DROP TABLE "pages_blocks_scenario_spotlight" CASCADE;
  DROP TABLE "_pages_v_blocks_family_map" CASCADE;
  DROP TABLE "_pages_v_blocks_first_step" CASCADE;
  DROP TABLE "_pages_v_blocks_scenario_spotlight" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_industries_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_industries_fk";
  
  DROP INDEX "pages_rels_industries_id_idx";
  DROP INDEX "_pages_v_rels_industries_id_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "jump";
  ALTER TABLE "pages_blocks_proof_strip" DROP COLUMN "layout";
  ALTER TABLE "pages_blocks_proof_strip" DROP COLUMN "show_proof";
  ALTER TABLE "pages_blocks_problem_rows" DROP COLUMN "source";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "layout";
  ALTER TABLE "pages_blocks_latest_articles" DROP COLUMN "layout";
  ALTER TABLE "pages_blocks_collection_index" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_collection_index" DROP COLUMN "layout";
  ALTER TABLE "pages_rels" DROP COLUMN "industries_id";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "jump";
  ALTER TABLE "_pages_v_blocks_proof_strip" DROP COLUMN "layout";
  ALTER TABLE "_pages_v_blocks_proof_strip" DROP COLUMN "show_proof";
  ALTER TABLE "_pages_v_blocks_problem_rows" DROP COLUMN "source";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "layout";
  ALTER TABLE "_pages_v_blocks_latest_articles" DROP COLUMN "layout";
  ALTER TABLE "_pages_v_blocks_collection_index" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_collection_index" DROP COLUMN "layout";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "industries_id";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_uses_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_what_we_do_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_start_eyebrow";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_start_next";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_family_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_part_of";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_also_covers";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_problems_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_sectors_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_learn_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_course_tag";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_article_tag";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_faq_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_cta_heading";
  ALTER TABLE "site_copy" DROP COLUMN "platform_page_cta_body";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_challenges_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_scenarios_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_scenario_label";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_scenarios_note";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_services_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_platforms_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_compliance_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_compliance_note";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_case_study_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_faq_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_cta_heading";
  ALTER TABLE "site_copy" DROP COLUMN "industry_page_cta_body";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_jump_label";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_filter_label";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_filter_all";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_filter_result";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_count_services";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_count_platforms";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_count_industries";
  ALTER TABLE "site_copy" DROP COLUMN "hubs_explore_sector";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_uses_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_what_we_do_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_start_eyebrow";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_start_next";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_family_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_part_of";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_also_covers";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_problems_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_sectors_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_learn_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_course_tag";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_article_tag";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_faq_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_cta_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_platform_page_cta_body";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_challenges_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_scenarios_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_scenario_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_scenarios_note";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_services_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_platforms_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_compliance_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_compliance_note";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_case_study_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_faq_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_cta_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_industry_page_cta_body";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_jump_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_filter_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_filter_all";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_filter_result";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_count_services";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_count_platforms";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_count_industries";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_hubs_explore_sector";
  DROP TYPE "public"."enum_pages_blocks_hero_jump";
  DROP TYPE "public"."enum_pages_blocks_proof_strip_layout";
  DROP TYPE "public"."enum_pages_blocks_problem_rows_source";
  DROP TYPE "public"."enum_pages_blocks_process_steps_layout";
  DROP TYPE "public"."enum_pages_blocks_latest_articles_layout";
  DROP TYPE "public"."enum_pages_blocks_collection_index_layout";
  DROP TYPE "public"."enum_pages_blocks_first_step_layout";
  DROP TYPE "public"."enum__pages_v_blocks_hero_jump";
  DROP TYPE "public"."enum__pages_v_blocks_proof_strip_layout";
  DROP TYPE "public"."enum__pages_v_blocks_problem_rows_source";
  DROP TYPE "public"."enum__pages_v_blocks_process_steps_layout";
  DROP TYPE "public"."enum__pages_v_blocks_latest_articles_layout";
  DROP TYPE "public"."enum__pages_v_blocks_collection_index_layout";
  DROP TYPE "public"."enum__pages_v_blocks_first_step_layout";`)
}
