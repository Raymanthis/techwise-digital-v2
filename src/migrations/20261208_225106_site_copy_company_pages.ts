import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_copy" ADD COLUMN "case_study_page_challenge_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_approach_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_outcome_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_results_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_related_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_cta_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "case_study_page_cta_body" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_summary_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_responsibilities_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_requirements_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_location_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_salary_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_closing_label" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_apply_heading" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_apply_body" varchar;
  ALTER TABLE "site_copy" ADD COLUMN "role_page_apply_cta" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_challenge_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_approach_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_outcome_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_results_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_related_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_cta_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_case_study_page_cta_body" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_summary_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_responsibilities_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_requirements_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_location_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_salary_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_closing_label" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_apply_heading" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_apply_body" varchar;
  ALTER TABLE "_site_copy_v" ADD COLUMN "version_role_page_apply_cta" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_copy" DROP COLUMN "case_study_page_challenge_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_approach_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_outcome_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_results_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_related_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_cta_heading";
  ALTER TABLE "site_copy" DROP COLUMN "case_study_page_cta_body";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_summary_heading";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_responsibilities_heading";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_requirements_heading";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_location_label";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_salary_label";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_closing_label";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_apply_heading";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_apply_body";
  ALTER TABLE "site_copy" DROP COLUMN "role_page_apply_cta";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_challenge_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_approach_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_outcome_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_results_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_related_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_cta_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_case_study_page_cta_body";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_summary_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_responsibilities_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_requirements_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_location_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_salary_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_closing_label";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_apply_heading";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_apply_body";
  ALTER TABLE "_site_copy_v" DROP COLUMN "version_role_page_apply_cta";`)
}
