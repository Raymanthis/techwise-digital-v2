import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_copy_not_found_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_copy" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cookie_notice_title" varchar,
  	"cookie_notice_body" varchar,
  	"cookie_notice_accept" varchar,
  	"cookie_notice_reject" varchar,
  	"cookie_notice_choose" varchar,
  	"cookie_prefs_title" varchar,
  	"cookie_prefs_necessary_title" varchar,
  	"cookie_prefs_necessary_line" varchar,
  	"cookie_prefs_analytics_title" varchar,
  	"cookie_prefs_analytics_line" varchar,
  	"cookie_prefs_media_title" varchar,
  	"cookie_prefs_media_line" varchar,
  	"cookie_prefs_marketing_title" varchar,
  	"cookie_prefs_marketing_line" varchar,
  	"cookie_prefs_always_on" varchar,
  	"cookie_prefs_reject_all" varchar,
  	"cookie_prefs_save" varchar,
  	"cookie_prefs_accept_all" varchar,
  	"cookie_prefs_close" varchar,
  	"newsletter_email_label" varchar,
  	"newsletter_placeholder" varchar,
  	"newsletter_button" varchar,
  	"newsletter_consent" varchar,
  	"newsletter_privacy_label" varchar,
  	"newsletter_privacy_href" varchar,
  	"newsletter_success" varchar,
  	"not_found_eyebrow" varchar,
  	"not_found_heading" varchar,
  	"not_found_body" varchar,
  	"loaders_skip" varchar,
  	"loaders_loading" varchar,
  	"labels_skip_to_content" varchar,
  	"labels_open_menu" varchar,
  	"labels_close_menu" varchar,
  	"labels_menu" varchar,
  	"labels_home_link" varchar,
  	"labels_next_course" varchar,
  	"labels_since" varchar,
  	"labels_reviews" varchar,
  	"labels_explore_service" varchar,
  	"labels_step" varchar,
  	"labels_case_study" varchar,
  	"labels_read_case_study" varchar,
  	"labels_next_date" varchar,
  	"labels_duration" varchar,
  	"labels_seats_left" varchar,
  	"labels_seats_full" varchar,
  	"labels_vat" varchar,
  	"labels_enrol" varchar,
  	"labels_waitlist" varchar,
  	"labels_register_interest" varchar,
  	"labels_register_interest_href" varchar,
  	"labels_register_interest_note" varchar,
  	"labels_read_time" varchar,
  	"labels_all_of" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_copy_v_version_not_found_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_copy_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_cookie_notice_title" varchar,
  	"version_cookie_notice_body" varchar,
  	"version_cookie_notice_accept" varchar,
  	"version_cookie_notice_reject" varchar,
  	"version_cookie_notice_choose" varchar,
  	"version_cookie_prefs_title" varchar,
  	"version_cookie_prefs_necessary_title" varchar,
  	"version_cookie_prefs_necessary_line" varchar,
  	"version_cookie_prefs_analytics_title" varchar,
  	"version_cookie_prefs_analytics_line" varchar,
  	"version_cookie_prefs_media_title" varchar,
  	"version_cookie_prefs_media_line" varchar,
  	"version_cookie_prefs_marketing_title" varchar,
  	"version_cookie_prefs_marketing_line" varchar,
  	"version_cookie_prefs_always_on" varchar,
  	"version_cookie_prefs_reject_all" varchar,
  	"version_cookie_prefs_save" varchar,
  	"version_cookie_prefs_accept_all" varchar,
  	"version_cookie_prefs_close" varchar,
  	"version_newsletter_email_label" varchar,
  	"version_newsletter_placeholder" varchar,
  	"version_newsletter_button" varchar,
  	"version_newsletter_consent" varchar,
  	"version_newsletter_privacy_label" varchar,
  	"version_newsletter_privacy_href" varchar,
  	"version_newsletter_success" varchar,
  	"version_not_found_eyebrow" varchar,
  	"version_not_found_heading" varchar,
  	"version_not_found_body" varchar,
  	"version_loaders_skip" varchar,
  	"version_loaders_loading" varchar,
  	"version_labels_skip_to_content" varchar,
  	"version_labels_open_menu" varchar,
  	"version_labels_close_menu" varchar,
  	"version_labels_menu" varchar,
  	"version_labels_home_link" varchar,
  	"version_labels_next_course" varchar,
  	"version_labels_since" varchar,
  	"version_labels_reviews" varchar,
  	"version_labels_explore_service" varchar,
  	"version_labels_step" varchar,
  	"version_labels_case_study" varchar,
  	"version_labels_read_case_study" varchar,
  	"version_labels_next_date" varchar,
  	"version_labels_duration" varchar,
  	"version_labels_seats_left" varchar,
  	"version_labels_seats_full" varchar,
  	"version_labels_vat" varchar,
  	"version_labels_enrol" varchar,
  	"version_labels_waitlist" varchar,
  	"version_labels_register_interest" varchar,
  	"version_labels_register_interest_href" varchar,
  	"version_labels_register_interest_note" varchar,
  	"version_labels_read_time" varchar,
  	"version_labels_all_of" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "site_copy_not_found_links" ADD CONSTRAINT "site_copy_not_found_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_copy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_copy_v_version_not_found_links" ADD CONSTRAINT "_site_copy_v_version_not_found_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_copy_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_copy_not_found_links_order_idx" ON "site_copy_not_found_links" USING btree ("_order");
  CREATE INDEX "site_copy_not_found_links_parent_id_idx" ON "site_copy_not_found_links" USING btree ("_parent_id");
  CREATE INDEX "_site_copy_v_version_not_found_links_order_idx" ON "_site_copy_v_version_not_found_links" USING btree ("_order");
  CREATE INDEX "_site_copy_v_version_not_found_links_parent_id_idx" ON "_site_copy_v_version_not_found_links" USING btree ("_parent_id");
  CREATE INDEX "_site_copy_v_created_at_idx" ON "_site_copy_v" USING btree ("created_at");
  CREATE INDEX "_site_copy_v_updated_at_idx" ON "_site_copy_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_copy_not_found_links" CASCADE;
  DROP TABLE "site_copy" CASCADE;
  DROP TABLE "_site_copy_v_version_not_found_links" CASCADE;
  DROP TABLE "_site_copy_v" CASCADE;`)
}
