import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_needs" AS ENUM('build-new', 'improve', 'keep-running', 'skill-up');
  CREATE TYPE "public"."enum_services_group" AS ENUM('consulting-delivery', 'managed-services');
  CREATE TYPE "public"."enum_services_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_needs" AS ENUM('build-new', 'improve', 'keep-running', 'skill-up');
  CREATE TYPE "public"."enum__services_v_version_group" AS ENUM('consulting-delivery', 'managed-services');
  CREATE TYPE "public"."enum__services_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_platforms_what_we_do_verb" AS ENUM('implement', 'migrate', 'build', 'support', 'train');
  CREATE TYPE "public"."enum_platforms_family" AS ENUM('modern-work', 'business-applications', 'cloud-development');
  CREATE TYPE "public"."enum_platforms_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_platforms_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__platforms_v_version_what_we_do_verb" AS ENUM('implement', 'migrate', 'build', 'support', 'train');
  CREATE TYPE "public"."enum__platforms_v_version_family" AS ENUM('modern-work', 'business-applications', 'cloud-development');
  CREATE TYPE "public"."enum__platforms_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__platforms_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_industries_group" AS ENUM('financial-professional', 'commerce-industry', 'public-social');
  CREATE TYPE "public"."enum_industries_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_industries_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__industries_v_version_group" AS ENUM('financial-professional', 'commerce-industry', 'public-social');
  CREATE TYPE "public"."enum__industries_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__industries_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_problems_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_faqs_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__faqs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_articles_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('photo', 'plain', 'split');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_variant" AS ENUM('prose', 'statement');
  CREATE TYPE "public"."enum_pages_blocks_media_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_form_embed_form" AS ENUM('enquiry', 'callback', 'team-training', 'register-interest');
  CREATE TYPE "public"."enum_pages_blocks_collection_index_collection" AS ENUM('services', 'platforms', 'industries', 'case-studies', 'articles', 'roles');
  CREATE TYPE "public"."enum_pages_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_variant" AS ENUM('photo', 'plain', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_variant" AS ENUM('prose', 'statement');
  CREATE TYPE "public"."enum__pages_v_blocks_media_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_form_embed_form" AS ENUM('enquiry', 'callback', 'team-training', 'register-interest');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_index_collection" AS ENUM('services', 'platforms', 'industries', 'case-studies', 'articles', 'roles');
  CREATE TYPE "public"."enum__pages_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_courses_topic" AS ENUM('ai', 'power-platform', 'azure', 'microsoft-365');
  CREATE TYPE "public"."enum_courses_level" AS ENUM('beginner', 'intermediate', 'advanced');
  CREATE TYPE "public"."enum_courses_format" AS ENUM('live-online', 'on-site');
  CREATE TYPE "public"."enum_courses_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_courses_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__courses_v_version_topic" AS ENUM('ai', 'power-platform', 'azure', 'microsoft-365');
  CREATE TYPE "public"."enum__courses_v_version_level" AS ENUM('beginner', 'intermediate', 'advanced');
  CREATE TYPE "public"."enum__courses_v_version_format" AS ENUM('live-online', 'on-site');
  CREATE TYPE "public"."enum__courses_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__courses_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_sessions_startsat_tz" AS ENUM('Europe/London');
  CREATE TYPE "public"."enum_sessions_endsat_tz" AS ENUM('Europe/London');
  CREATE TYPE "public"."enum_sessions_status" AS ENUM('scheduled', 'cancelled');
  CREATE TYPE "public"."enum__sessions_v_version_startsat_tz" AS ENUM('Europe/London');
  CREATE TYPE "public"."enum__sessions_v_version_endsat_tz" AS ENUM('Europe/London');
  CREATE TYPE "public"."enum__sessions_v_version_status" AS ENUM('scheduled', 'cancelled');
  CREATE TYPE "public"."enum_bookings_status" AS ENUM('held', 'paid', 'cancelled', 'expired', 'refunded', 'partially-refunded');
  CREATE TYPE "public"."enum__bookings_v_version_status" AS ENUM('held', 'paid', 'cancelled', 'expired', 'refunded', 'partially-refunded');
  CREATE TYPE "public"."enum_waitlist_status" AS ENUM('waiting', 'offered', 'claimed', 'lapsed');
  CREATE TYPE "public"."enum_support_tiers_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_support_tiers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__support_tiers_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__support_tiers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_team_members_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_team_members_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__team_members_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_case_studies_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__case_studies_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_testimonials_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_testimonials_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_certifications_kind" AS ENUM('partner-designation', 'staff-certification', 'award');
  CREATE TYPE "public"."enum_certifications_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_certifications_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__certifications_v_version_kind" AS ENUM('partner-designation', 'staff-certification', 'award');
  CREATE TYPE "public"."enum__certifications_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__certifications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_roles_vacancy_status" AS ENUM('open', 'closed');
  CREATE TYPE "public"."enum_roles_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum_roles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__roles_v_version_provenance_origin" AS ENUM('existing', 'new', 'sample', 'scenario');
  CREATE TYPE "public"."enum__roles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_form_submissions_type" AS ENUM('enquiry', 'callback', 'team-training', 'register-interest', 'application', 'newsletter', 'waitlist', 'assistant-handoff');
  CREATE TYPE "public"."enum_form_submissions_status" AS ENUM('new', 'in-progress', 'done', 'spam');
  CREATE TYPE "public"."enum_header_nav_mega_kind" AS ENUM('none', 'services', 'platforms', 'industries', 'training');
  CREATE TYPE "public"."enum_header_nav_mega_featured_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__header_v_version_nav_mega_kind" AS ENUM('none', 'services', 'platforms', 'industries', 'training');
  CREATE TYPE "public"."enum__header_v_version_nav_mega_featured_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_footer_columns_source" AS ENUM('services', 'platforms', 'industries', 'company');
  CREATE TYPE "public"."enum__footer_v_version_columns_source" AS ENUM('services', 'platforms', 'industries', 'company');
  CREATE TYPE "public"."enum_switches_forms_newsletter_mode" AS ENUM('store', 'provider');
  CREATE TYPE "public"."enum__switches_v_version_forms_newsletter_mode" AS ENUM('store', 'provider');
  CREATE TABLE "services_needs" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_services_needs",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_is_this_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "services_delivery_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"duration" varchar,
  	"duration_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "services_engagement_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"cta" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"group" "enum_services_group",
  	"outcome" varchar,
  	"nav_summary" varchar,
  	"icon" varchar,
  	"image_id" integer,
  	"order" numeric,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_services_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"industries_id" integer,
  	"faqs_id" integer,
  	"support_tiers_id" integer,
  	"case_studies_id" integer,
  	"courses_id" integer
  );
  
  CREATE TABLE "_services_v_version_needs" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__services_v_version_needs",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_services_v_version_is_this_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_delivery_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"duration" varchar,
  	"duration_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_engagement_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"cta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_group" "enum__services_v_version_group",
  	"version_outcome" varchar,
  	"version_nav_summary" varchar,
  	"version_icon" varchar,
  	"version_image_id" integer,
  	"version_order" numeric,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__services_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_services_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"industries_id" integer,
  	"faqs_id" integer,
  	"support_tiers_id" integer,
  	"case_studies_id" integer,
  	"courses_id" integer
  );
  
  CREATE TABLE "platforms_uses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "platforms_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"verb" "enum_platforms_what_we_do_verb",
  	"line" varchar,
  	"service_id" integer
  );
  
  CREATE TABLE "platforms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"family" "enum_platforms_family",
  	"outcome" varchar,
  	"nav_summary" varchar,
  	"icon" varchar,
  	"image_id" integer,
  	"where_to_start_title" varchar,
  	"where_to_start_body" varchar,
  	"where_to_start_cta_label" varchar,
  	"parent_id" integer,
  	"order" numeric,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_platforms_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_platforms_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "platforms_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "platforms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"faqs_id" integer,
  	"courses_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "_platforms_v_version_uses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"verb" "enum__platforms_v_version_what_we_do_verb",
  	"line" varchar,
  	"service_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_family" "enum__platforms_v_version_family",
  	"version_outcome" varchar,
  	"version_nav_summary" varchar,
  	"version_icon" varchar,
  	"version_image_id" integer,
  	"version_where_to_start_title" varchar,
  	"version_where_to_start_body" varchar,
  	"version_where_to_start_cta_label" varchar,
  	"version_parent_id" integer,
  	"version_order" numeric,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__platforms_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__platforms_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_platforms_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_platforms_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"faqs_id" integer,
  	"courses_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "industries_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_scenarios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "industries_compliance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"body" varchar,
  	"requires_client_review" boolean DEFAULT true
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"group" "enum_industries_group",
  	"summary" varchar,
  	"icon" varchar,
  	"image_id" integer,
  	"order" numeric,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_industries_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_industries_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "industries_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"platforms_id" integer,
  	"faqs_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "_industries_v_version_challenges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v_version_scenarios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v_version_compliance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"body" varchar,
  	"requires_client_review" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_industries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_group" "enum__industries_v_version_group",
  	"version_summary" varchar,
  	"version_icon" varchar,
  	"version_image_id" integer,
  	"version_order" numeric,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__industries_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__industries_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_industries_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"platforms_id" integer,
  	"faqs_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "problems" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"statement" varchar NOT NULL,
  	"fix_service_id" integer,
  	"fix_platform_id" integer,
  	"show_on_home" boolean DEFAULT false,
  	"order" numeric,
  	"provenance_origin" "enum_problems_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "problems_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"industries_id" integer
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"order" numeric,
  	"provenance_origin" "enum_faqs_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_faqs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "faqs_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_faqs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_question" varchar,
  	"version_answer" jsonb,
  	"version_order" numeric,
  	"version_provenance_origin" "enum__faqs_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__faqs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_faqs_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "topics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_topics_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_order" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"topic_id" integer,
  	"author_name" varchar DEFAULT 'TechWise Digital team',
  	"author_member_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"excerpt" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"reading_time" numeric,
  	"related_service_id" integer,
  	"related_course_id" integer,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_articles_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "articles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_topic_id" integer,
  	"version_author_name" varchar DEFAULT 'TechWise Digital team',
  	"version_author_member_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_reading_time" numeric,
  	"version_related_service_id" integer,
  	"version_related_course_id" integer,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__articles_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_articles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_hero_variant" DEFAULT 'photo',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_proof_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_family_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_problem_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_service_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_platform_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_industry_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_proof_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_upcoming_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_rich_text_variant" DEFAULT 'prose',
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"image_side" "enum_pages_blocks_media_text_image_side" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_facts_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "pages_blocks_facts_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"body" varchar,
  	"is_sample" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_certifications_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_contact" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form" "enum_pages_blocks_form_embed_form",
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_collection_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"collection" "enum_pages_blocks_collection_index_collection",
  	"heading" varchar,
  	"intro" varchar,
  	"show_filters" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_tiers_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"parent_id" integer,
  	"path" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_pages_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"faqs_id" integer,
  	"support_tiers_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_hero_variant" DEFAULT 'photo',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_proof_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_family_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_problem_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_platform_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_industry_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_proof_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_upcoming_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_rich_text_variant" DEFAULT 'prose',
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"image_side" "enum__pages_v_blocks_media_text_image_side" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facts_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_facts_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"body" varchar,
  	"is_sample" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certifications_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_contact" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form" "enum__pages_v_blocks_form_embed_form",
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_collection_index" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"collection" "enum__pages_v_blocks_collection_index_collection",
  	"heading" varchar,
  	"intro" varchar,
  	"show_filters" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tiers_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_parent_id" integer,
  	"version_path" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__pages_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"faqs_id" integer,
  	"support_tiers_id" integer
  );
  
  CREATE TABLE "courses_who_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "courses_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "courses_outline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "courses_outline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "courses_prerequisites" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "courses_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "courses" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"topic" "enum_courses_topic",
  	"level" "enum_courses_level",
  	"format" "enum_courses_format" DEFAULT 'live-online',
  	"duration_label" varchar,
  	"base_price" numeric,
  	"price_is_sample" boolean DEFAULT true,
  	"summary" varchar,
  	"trainer_id" integer,
  	"image_id" integer,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"provenance_origin" "enum_courses_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_courses_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "courses_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"courses_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "_courses_v_version_who_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v_version_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v_version_outline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v_version_outline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v_version_prerequisites" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_topic" "enum__courses_v_version_topic",
  	"version_level" "enum__courses_v_version_level",
  	"version_format" "enum__courses_v_version_format" DEFAULT 'live-online',
  	"version_duration_label" varchar,
  	"version_base_price" numeric,
  	"version_price_is_sample" boolean DEFAULT true,
  	"version_summary" varchar,
  	"version_trainer_id" integer,
  	"version_image_id" integer,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_provenance_origin" "enum__courses_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__courses_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_courses_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"courses_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"course_id" integer NOT NULL,
  	"starts_at" timestamp(3) with time zone NOT NULL,
  	"startsat_tz" "enum_sessions_startsat_tz" DEFAULT 'Europe/London' NOT NULL,
  	"ends_at" timestamp(3) with time zone NOT NULL,
  	"endsat_tz" "enum_sessions_endsat_tz" DEFAULT 'Europe/London' NOT NULL,
  	"capacity" numeric NOT NULL,
  	"price_override" numeric,
  	"status" "enum_sessions_status" DEFAULT 'scheduled' NOT NULL,
  	"joining_link" varchar,
  	"is_test" boolean DEFAULT false,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_sessions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_course_id" integer NOT NULL,
  	"version_starts_at" timestamp(3) with time zone NOT NULL,
  	"version_startsat_tz" "enum__sessions_v_version_startsat_tz" DEFAULT 'Europe/London' NOT NULL,
  	"version_ends_at" timestamp(3) with time zone NOT NULL,
  	"version_endsat_tz" "enum__sessions_v_version_endsat_tz" DEFAULT 'Europe/London' NOT NULL,
  	"version_capacity" numeric NOT NULL,
  	"version_price_override" numeric,
  	"version_status" "enum__sessions_v_version_status" DEFAULT 'scheduled' NOT NULL,
  	"version_joining_link" varchar,
  	"version_is_test" boolean DEFAULT false,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "bookings_attendees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "bookings_refunds" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"attendee_index" numeric,
  	"at" timestamp(3) with time zone,
  	"stripe_refund_id" varchar
  );
  
  CREATE TABLE "bookings_emails_sent" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"at" timestamp(3) with time zone
  );
  
  CREATE TABLE "bookings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"session_id" integer NOT NULL,
  	"buyer_name" varchar NOT NULL,
  	"buyer_email" varchar NOT NULL,
  	"buyer_phone" varchar,
  	"buyer_company" varchar,
  	"buyer_vat_number" varchar,
  	"buyer_invoice_requested" boolean DEFAULT false,
  	"quantity" numeric,
  	"amount" numeric,
  	"currency" varchar DEFAULT 'gbp',
  	"terms_accepted_at" timestamp(3) with time zone,
  	"terms_version" varchar,
  	"status" "enum_bookings_status" DEFAULT 'held' NOT NULL,
  	"hold_expires_at" timestamp(3) with time zone,
  	"cancel_token" varchar,
  	"stripe_checkout_id" varchar,
  	"stripe_payment_intent" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_bookings_v_version_attendees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bookings_v_version_refunds" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"attendee_index" numeric,
  	"at" timestamp(3) with time zone,
  	"stripe_refund_id" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bookings_v_version_emails_sent" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"at" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bookings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_session_id" integer NOT NULL,
  	"version_buyer_name" varchar NOT NULL,
  	"version_buyer_email" varchar NOT NULL,
  	"version_buyer_phone" varchar,
  	"version_buyer_company" varchar,
  	"version_buyer_vat_number" varchar,
  	"version_buyer_invoice_requested" boolean DEFAULT false,
  	"version_quantity" numeric,
  	"version_amount" numeric,
  	"version_currency" varchar DEFAULT 'gbp',
  	"version_terms_accepted_at" timestamp(3) with time zone,
  	"version_terms_version" varchar,
  	"version_status" "enum__bookings_v_version_status" DEFAULT 'held' NOT NULL,
  	"version_hold_expires_at" timestamp(3) with time zone,
  	"version_cancel_token" varchar,
  	"version_stripe_checkout_id" varchar,
  	"version_stripe_payment_intent" varchar,
  	"version_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "waitlist" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"session_id" integer NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1,
  	"notified_at" timestamp(3) with time zone,
  	"claim_token" varchar,
  	"claim_expires_at" timestamp(3) with time zone,
  	"status" "enum_waitlist_status" DEFAULT 'waiting' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "support_tiers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"order" numeric DEFAULT 0,
  	"recommended" boolean DEFAULT false,
  	"hours_of_cover" varchar,
  	"response_targets_p1" varchar,
  	"response_targets_p2" varchar,
  	"response_targets_p3" varchar,
  	"account_management" boolean DEFAULT false,
  	"quarterly_review" boolean DEFAULT false,
  	"proactive_monitoring" boolean DEFAULT false,
  	"security_audit" boolean DEFAULT false,
  	"price_from" varchar,
  	"provenance_origin" "enum_support_tiers_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_support_tiers_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_support_tiers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_recommended" boolean DEFAULT false,
  	"version_hours_of_cover" varchar,
  	"version_response_targets_p1" varchar,
  	"version_response_targets_p2" varchar,
  	"version_response_targets_p3" varchar,
  	"version_account_management" boolean DEFAULT false,
  	"version_quarterly_review" boolean DEFAULT false,
  	"version_proactive_monitoring" boolean DEFAULT false,
  	"version_security_audit" boolean DEFAULT false,
  	"version_price_from" varchar,
  	"version_provenance_origin" "enum__support_tiers_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__support_tiers_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "webhook_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"event_id" varchar NOT NULL,
  	"type" varchar,
  	"received_at" timestamp(3) with time zone,
  	"processed_at" timestamp(3) with time zone,
  	"result" varchar,
  	"payload" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"role" varchar,
  	"bio" varchar,
  	"photo_id" integer,
  	"linkedin" varchar,
  	"order" numeric DEFAULT 100,
  	"is_trainer" boolean DEFAULT false,
  	"trainer_bio" varchar,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"provenance_origin" "enum_team_members_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_team_members_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "team_members_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_team_members_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_role" varchar,
  	"version_bio" varchar,
  	"version_photo_id" integer,
  	"version_linkedin" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_is_trainer" boolean DEFAULT false,
  	"version_trainer_bio" varchar,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_provenance_origin" "enum__team_members_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__team_members_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_team_members_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure" varchar,
  	"label" varchar,
  	"client_confirmed" boolean DEFAULT false
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"client" varchar,
  	"client_named" boolean DEFAULT false,
  	"client_approval" boolean DEFAULT false,
  	"sector_id" integer,
  	"challenge" varchar,
  	"approach" varchar,
  	"solution" varchar,
  	"quote_text" varchar,
  	"quote_role" varchar,
  	"image_id" integer,
  	"duration" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_focus_phrase" varchar,
  	"seo_image_id" integer,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"provenance_origin" "enum_case_studies_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "case_studies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "_case_studies_v_version_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"figure" varchar,
  	"label" varchar,
  	"client_confirmed" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_client" varchar,
  	"version_client_named" boolean DEFAULT false,
  	"version_client_approval" boolean DEFAULT false,
  	"version_sector_id" integer,
  	"version_challenge" varchar,
  	"version_approach" varchar,
  	"version_solution" varchar,
  	"version_quote_text" varchar,
  	"version_quote_role" varchar,
  	"version_image_id" integer,
  	"version_duration" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_focus_phrase" varchar,
  	"version_seo_image_id" integer,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_provenance_origin" "enum__case_studies_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_case_studies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"company_descriptor" varchar,
  	"sector_id" integer,
  	"service_id" integer,
  	"approved_for_publication" boolean DEFAULT false,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"provenance_origin" "enum_testimonials_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_testimonials_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_testimonials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_quote" varchar,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_company_descriptor" varchar,
  	"version_sector_id" integer,
  	"version_service_id" integer,
  	"version_approved_for_publication" boolean DEFAULT false,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_provenance_origin" "enum__testimonials_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__testimonials_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "certifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_certifications_kind" DEFAULT 'staff-certification',
  	"title" varchar,
  	"code" varchar,
  	"count" numeric,
  	"issuer" varchar,
  	"evidence_url" varchar,
  	"valid_until" timestamp(3) with time zone,
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"provenance_origin" "enum_certifications_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_certifications_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_certifications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_kind" "enum__certifications_v_version_kind" DEFAULT 'staff-certification',
  	"version_title" varchar,
  	"version_code" varchar,
  	"version_count" numeric,
  	"version_issuer" varchar,
  	"version_evidence_url" varchar,
  	"version_valid_until" timestamp(3) with time zone,
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_provenance_origin" "enum__certifications_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__certifications_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "roles_responsibilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "roles_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "roles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"summary" varchar,
  	"salary_range" varchar,
  	"show_salary" boolean DEFAULT false,
  	"location" varchar,
  	"hybrid" boolean DEFAULT false,
  	"closing_date" timestamp(3) with time zone,
  	"status" "enum_roles_vacancy_status" DEFAULT 'open',
  	"is_sample" boolean DEFAULT true,
  	"sample_note" varchar,
  	"provenance_origin" "enum_roles_provenance_origin",
  	"provenance_source" varchar,
  	"provenance_note" varchar,
  	"seed_key" varchar,
  	"seed_hash" varchar,
  	"seeded_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_roles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_roles_v_version_responsibilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_roles_v_version_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_roles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_salary_range" varchar,
  	"version_show_salary" boolean DEFAULT false,
  	"version_location" varchar,
  	"version_hybrid" boolean DEFAULT false,
  	"version_closing_date" timestamp(3) with time zone,
  	"version_status" "enum_roles_vacancy_status" DEFAULT 'open',
  	"version_is_sample" boolean DEFAULT true,
  	"version_sample_note" varchar,
  	"version_provenance_origin" "enum__roles_v_version_provenance_origin",
  	"version_provenance_source" varchar,
  	"version_provenance_note" varchar,
  	"version_seed_key" varchar,
  	"version_seed_hash" varchar,
  	"version_seeded_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__roles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "private_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_form_submissions_type" NOT NULL,
  	"name" varchar,
  	"email" varchar,
  	"phone" varchar,
  	"company" varchar,
  	"interest" varchar,
  	"message" varchar,
  	"payload" jsonb,
  	"page_url" varchar,
  	"consent_privacy" boolean DEFAULT false,
  	"consent_newsletter" boolean DEFAULT false,
  	"cv_id" integer,
  	"role_id" integer,
  	"status" "enum_form_submissions_status" DEFAULT 'new' NOT NULL,
  	"routed_to" varchar,
  	"ip" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"mega_kind" "enum_header_nav_mega_kind" DEFAULT 'none',
  	"mega_intro_title" varchar,
  	"mega_intro_line" varchar,
  	"mega_hub_label" varchar,
  	"mega_hub_href" varchar,
  	"mega_featured_mode" "enum_header_nav_mega_featured_mode" DEFAULT 'auto',
  	"mega_featured_title" varchar,
  	"mega_featured_href" varchar,
  	"mega_featured_image_id" integer,
  	"mega_featured_eyebrow" varchar,
  	"mega_action_label" varchar,
  	"mega_action_href" varchar
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"utility_show_phone" boolean DEFAULT true,
  	"utility_show_email" boolean DEFAULT true,
  	"utility_notice_text" varchar,
  	"utility_notice_link_label" varchar,
  	"utility_notice_href" varchar,
  	"utility_show_linked_in" boolean DEFAULT true,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_header_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"mega_kind" "enum__header_v_version_nav_mega_kind" DEFAULT 'none',
  	"mega_intro_title" varchar,
  	"mega_intro_line" varchar,
  	"mega_hub_label" varchar,
  	"mega_hub_href" varchar,
  	"mega_featured_mode" "enum__header_v_version_nav_mega_featured_mode" DEFAULT 'auto',
  	"mega_featured_title" varchar,
  	"mega_featured_href" varchar,
  	"mega_featured_image_id" integer,
  	"mega_featured_eyebrow" varchar,
  	"mega_action_label" varchar,
  	"mega_action_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_utility_show_phone" boolean DEFAULT true,
  	"version_utility_show_email" boolean DEFAULT true,
  	"version_utility_notice_text" varchar,
  	"version_utility_notice_link_label" varchar,
  	"version_utility_notice_href" varchar,
  	"version_utility_show_linked_in" boolean DEFAULT true,
  	"version_cta_label" varchar,
  	"version_cta_href" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"source" "enum_footer_columns_source" DEFAULT 'company' NOT NULL,
  	"limit" numeric
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"newsletter_eyebrow" varchar,
  	"newsletter_heading" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_footer_v_version_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"source" "enum__footer_v_version_columns_source" DEFAULT 'company' NOT NULL,
  	"limit" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_newsletter_eyebrow" varchar,
  	"version_newsletter_heading" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "fact_sheet_registered_office_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "fact_sheet_partner_designations_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issuer" varchar
  );
  
  CREATE TABLE "fact_sheet_socials_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" varchar NOT NULL,
  	"handle" varchar,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "fact_sheet_milestones_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "fact_sheet_trading_address_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "fact_sheet" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"registered_name_value" varchar,
  	"registered_name_is_sample" boolean DEFAULT true,
  	"company_number_value" varchar,
  	"company_number_is_sample" boolean DEFAULT true,
  	"registered_office_is_sample" boolean DEFAULT true,
  	"phone_main_value" varchar,
  	"phone_main_is_sample" boolean DEFAULT true,
  	"phone_training_value" varchar,
  	"phone_training_is_sample" boolean DEFAULT true,
  	"email_enquiries_value" varchar,
  	"email_enquiries_is_sample" boolean DEFAULT true,
  	"email_training_value" varchar,
  	"email_training_is_sample" boolean DEFAULT true,
  	"email_careers_value" varchar,
  	"email_careers_is_sample" boolean DEFAULT true,
  	"email_privacy_value" varchar,
  	"email_privacy_is_sample" boolean DEFAULT true,
  	"legal_line_value" varchar,
  	"legal_line_is_sample" boolean DEFAULT true,
  	"partner_status_value" varchar,
  	"partner_status_is_sample" boolean DEFAULT true,
  	"partner_designations_is_sample" boolean DEFAULT true,
  	"reviews_value_source" varchar,
  	"reviews_value_rating" numeric,
  	"reviews_value_count" numeric,
  	"reviews_value_as_of" timestamp(3) with time zone,
  	"reviews_is_sample" boolean DEFAULT true,
  	"socials_is_sample" boolean DEFAULT true,
  	"team_size_range_value" varchar,
  	"team_size_range_is_sample" boolean DEFAULT true,
  	"office_hours_value" varchar,
  	"office_hours_is_sample" boolean DEFAULT true,
  	"milestones_is_sample" boolean DEFAULT true,
  	"geo_value_lat" numeric,
  	"geo_value_lng" numeric,
  	"geo_is_sample" boolean DEFAULT true,
  	"trading_address_is_sample" boolean DEFAULT false,
  	"founded_year" numeric,
  	"tagline" varchar,
  	"working_line" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_fact_sheet_v_version_registered_office_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fact_sheet_v_version_partner_designations_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issuer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fact_sheet_v_version_socials_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"network" varchar NOT NULL,
  	"handle" varchar,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fact_sheet_v_version_milestones_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fact_sheet_v_version_trading_address_value" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fact_sheet_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_registered_name_value" varchar,
  	"version_registered_name_is_sample" boolean DEFAULT true,
  	"version_company_number_value" varchar,
  	"version_company_number_is_sample" boolean DEFAULT true,
  	"version_registered_office_is_sample" boolean DEFAULT true,
  	"version_phone_main_value" varchar,
  	"version_phone_main_is_sample" boolean DEFAULT true,
  	"version_phone_training_value" varchar,
  	"version_phone_training_is_sample" boolean DEFAULT true,
  	"version_email_enquiries_value" varchar,
  	"version_email_enquiries_is_sample" boolean DEFAULT true,
  	"version_email_training_value" varchar,
  	"version_email_training_is_sample" boolean DEFAULT true,
  	"version_email_careers_value" varchar,
  	"version_email_careers_is_sample" boolean DEFAULT true,
  	"version_email_privacy_value" varchar,
  	"version_email_privacy_is_sample" boolean DEFAULT true,
  	"version_legal_line_value" varchar,
  	"version_legal_line_is_sample" boolean DEFAULT true,
  	"version_partner_status_value" varchar,
  	"version_partner_status_is_sample" boolean DEFAULT true,
  	"version_partner_designations_is_sample" boolean DEFAULT true,
  	"version_reviews_value_source" varchar,
  	"version_reviews_value_rating" numeric,
  	"version_reviews_value_count" numeric,
  	"version_reviews_value_as_of" timestamp(3) with time zone,
  	"version_reviews_is_sample" boolean DEFAULT true,
  	"version_socials_is_sample" boolean DEFAULT true,
  	"version_team_size_range_value" varchar,
  	"version_team_size_range_is_sample" boolean DEFAULT true,
  	"version_office_hours_value" varchar,
  	"version_office_hours_is_sample" boolean DEFAULT true,
  	"version_milestones_is_sample" boolean DEFAULT true,
  	"version_geo_value_lat" numeric,
  	"version_geo_value_lng" numeric,
  	"version_geo_is_sample" boolean DEFAULT true,
  	"version_trading_address_is_sample" boolean DEFAULT false,
  	"version_founded_year" numeric,
  	"version_tagline" varchar,
  	"version_working_line" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "how_we_work_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"summary" varchar,
  	"what_happens" varchar,
  	"what_you_get" varchar,
  	"how_long" varchar,
  	"who_is_involved" varchar
  );
  
  CREATE TABLE "how_we_work_add_ons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"line" varchar
  );
  
  CREATE TABLE "how_we_work_working_with_us" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "how_we_work" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_how_we_work_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"summary" varchar,
  	"what_happens" varchar,
  	"what_you_get" varchar,
  	"how_long" varchar,
  	"who_is_involved" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_how_we_work_v_version_add_ons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_how_we_work_v_version_working_with_us" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_how_we_work_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "switches" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"first_load_screen" boolean DEFAULT true,
  	"assistant" boolean DEFAULT false,
  	"booking_open" boolean DEFAULT true,
  	"booking_cutoff_hours" numeric DEFAULT 24,
  	"show_salary_default" boolean DEFAULT false,
  	"forms_enquiry_to" varchar,
  	"forms_training_to" varchar,
  	"forms_careers_to" varchar,
  	"forms_newsletter_mode" "enum_switches_forms_newsletter_mode" DEFAULT 'store',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_switches_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_first_load_screen" boolean DEFAULT true,
  	"version_assistant" boolean DEFAULT false,
  	"version_booking_open" boolean DEFAULT true,
  	"version_booking_cutoff_hours" numeric DEFAULT 24,
  	"version_show_salary_default" boolean DEFAULT false,
  	"version_forms_enquiry_to" varchar,
  	"version_forms_training_to" varchar,
  	"version_forms_careers_to" varchar,
  	"version_forms_newsletter_mode" "enum__switches_v_version_forms_newsletter_mode" DEFAULT 'store',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_defaults" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar,
  	"title_template" varchar,
  	"default_description" varchar,
  	"share_card_headline" varchar,
  	"share_card_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_seo_defaults_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_site_name" varchar,
  	"version_title_template" varchar,
  	"version_default_description" varchar,
  	"version_share_card_headline" varchar,
  	"version_share_card_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "platforms_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "industries_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "problems_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faqs_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "topics_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "articles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "courses_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "sessions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "bookings_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "waitlist_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "support_tiers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "webhook_events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "team_members_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "case_studies_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "certifications_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "roles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "private_files_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "form_submissions_id" integer;
  ALTER TABLE "services_needs" ADD CONSTRAINT "services_needs_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_is_this_you" ADD CONSTRAINT "services_is_this_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables" ADD CONSTRAINT "services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_delivery_steps" ADD CONSTRAINT "services_delivery_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_engagement_options" ADD CONSTRAINT "services_engagement_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_support_tiers_fk" FOREIGN KEY ("support_tiers_id") REFERENCES "public"."support_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_needs" ADD CONSTRAINT "_services_v_version_needs_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_is_this_you" ADD CONSTRAINT "_services_v_version_is_this_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_deliverables" ADD CONSTRAINT "_services_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_delivery_steps" ADD CONSTRAINT "_services_v_version_delivery_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_engagement_options" ADD CONSTRAINT "_services_v_version_engagement_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_texts" ADD CONSTRAINT "_services_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_support_tiers_fk" FOREIGN KEY ("support_tiers_id") REFERENCES "public"."support_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_uses" ADD CONSTRAINT "platforms_uses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_what_we_do" ADD CONSTRAINT "platforms_what_we_do_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_what_we_do" ADD CONSTRAINT "platforms_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_parent_id_platforms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms" ADD CONSTRAINT "platforms_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platforms_texts" ADD CONSTRAINT "platforms_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platforms_rels" ADD CONSTRAINT "platforms_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_uses" ADD CONSTRAINT "_platforms_v_version_uses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_what_we_do" ADD CONSTRAINT "_platforms_v_version_what_we_do_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_what_we_do" ADD CONSTRAINT "_platforms_v_version_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_parent_id_platforms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_parent_id_platforms_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v_texts" ADD CONSTRAINT "_platforms_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_rels" ADD CONSTRAINT "_platforms_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_challenges" ADD CONSTRAINT "industries_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_scenarios" ADD CONSTRAINT "industries_scenarios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_compliance" ADD CONSTRAINT "industries_compliance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_rels" ADD CONSTRAINT "industries_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_challenges" ADD CONSTRAINT "_industries_v_version_challenges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_scenarios" ADD CONSTRAINT "_industries_v_version_scenarios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_version_compliance" ADD CONSTRAINT "_industries_v_version_compliance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_parent_id_industries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_rels" ADD CONSTRAINT "_industries_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "problems" ADD CONSTRAINT "problems_fix_service_id_services_id_fk" FOREIGN KEY ("fix_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "problems" ADD CONSTRAINT "problems_fix_platform_id_platforms_id_fk" FOREIGN KEY ("fix_platform_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "problems_rels" ADD CONSTRAINT "problems_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."problems"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "problems_rels" ADD CONSTRAINT "problems_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_texts" ADD CONSTRAINT "faqs_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_parent_id_faqs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v_texts" ADD CONSTRAINT "_faqs_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_topics_v" ADD CONSTRAINT "_topics_v_parent_id_topics_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_author_member_id_team_members_id_fk" FOREIGN KEY ("author_member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_related_service_id_services_id_fk" FOREIGN KEY ("related_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_related_course_id_courses_id_fk" FOREIGN KEY ("related_course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_author_member_id_team_members_id_fk" FOREIGN KEY ("version_author_member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_related_service_id_services_id_fk" FOREIGN KEY ("version_related_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_related_course_id_courses_id_fk" FOREIGN KEY ("version_related_course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_proof_strip" ADD CONSTRAINT "pages_blocks_proof_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_family_cards" ADD CONSTRAINT "pages_blocks_family_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_problem_rows" ADD CONSTRAINT "pages_blocks_problem_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_accordion" ADD CONSTRAINT "pages_blocks_service_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps" ADD CONSTRAINT "pages_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_platform_row" ADD CONSTRAINT "pages_blocks_platform_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_industry_rail" ADD CONSTRAINT "pages_blocks_industry_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_proof_band" ADD CONSTRAINT "pages_blocks_proof_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_upcoming_sessions" ADD CONSTRAINT "pages_blocks_upcoming_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_articles" ADD CONSTRAINT "pages_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band" ADD CONSTRAINT "pages_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_text" ADD CONSTRAINT "pages_blocks_media_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_text" ADD CONSTRAINT "pages_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facts_grid_items" ADD CONSTRAINT "pages_blocks_facts_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_facts_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_facts_grid" ADD CONSTRAINT "pages_blocks_facts_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_grid" ADD CONSTRAINT "pages_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certifications_strip" ADD CONSTRAINT "pages_blocks_certifications_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_embed" ADD CONSTRAINT "pages_blocks_form_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_collection_index" ADD CONSTRAINT "pages_blocks_collection_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tiers_table" ADD CONSTRAINT "pages_blocks_tiers_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_support_tiers_fk" FOREIGN KEY ("support_tiers_id") REFERENCES "public"."support_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_proof_strip" ADD CONSTRAINT "_pages_v_blocks_proof_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_family_cards" ADD CONSTRAINT "_pages_v_blocks_family_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_problem_rows" ADD CONSTRAINT "_pages_v_blocks_problem_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_accordion" ADD CONSTRAINT "_pages_v_blocks_service_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD CONSTRAINT "_pages_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_platform_row" ADD CONSTRAINT "_pages_v_blocks_platform_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_industry_rail" ADD CONSTRAINT "_pages_v_blocks_industry_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_proof_band" ADD CONSTRAINT "_pages_v_blocks_proof_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_upcoming_sessions" ADD CONSTRAINT "_pages_v_blocks_upcoming_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD CONSTRAINT "_pages_v_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD CONSTRAINT "_pages_v_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_text" ADD CONSTRAINT "_pages_v_blocks_media_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_text" ADD CONSTRAINT "_pages_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facts_grid_items" ADD CONSTRAINT "_pages_v_blocks_facts_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_facts_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_facts_grid" ADD CONSTRAINT "_pages_v_blocks_facts_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_grid" ADD CONSTRAINT "_pages_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certifications_strip" ADD CONSTRAINT "_pages_v_blocks_certifications_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_embed" ADD CONSTRAINT "_pages_v_blocks_form_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collection_index" ADD CONSTRAINT "_pages_v_blocks_collection_index_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tiers_table" ADD CONSTRAINT "_pages_v_blocks_tiers_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_support_tiers_fk" FOREIGN KEY ("support_tiers_id") REFERENCES "public"."support_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_who_for" ADD CONSTRAINT "courses_who_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_outcomes" ADD CONSTRAINT "courses_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_outline_items" ADD CONSTRAINT "courses_outline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses_outline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_outline" ADD CONSTRAINT "courses_outline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_prerequisites" ADD CONSTRAINT "courses_prerequisites_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_included" ADD CONSTRAINT "courses_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses" ADD CONSTRAINT "courses_trainer_id_team_members_id_fk" FOREIGN KEY ("trainer_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "courses" ADD CONSTRAINT "courses_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "courses" ADD CONSTRAINT "courses_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "courses_rels" ADD CONSTRAINT "courses_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_rels" ADD CONSTRAINT "courses_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "courses_rels" ADD CONSTRAINT "courses_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_who_for" ADD CONSTRAINT "_courses_v_version_who_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_outcomes" ADD CONSTRAINT "_courses_v_version_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_outline_items" ADD CONSTRAINT "_courses_v_version_outline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v_version_outline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_outline" ADD CONSTRAINT "_courses_v_version_outline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_prerequisites" ADD CONSTRAINT "_courses_v_version_prerequisites_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_included" ADD CONSTRAINT "_courses_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_parent_id_courses_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_version_trainer_id_team_members_id_fk" FOREIGN KEY ("version_trainer_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_courses_v_rels" ADD CONSTRAINT "_courses_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_rels" ADD CONSTRAINT "_courses_v_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_rels" ADD CONSTRAINT "_courses_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sessions" ADD CONSTRAINT "sessions_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sessions_v" ADD CONSTRAINT "_sessions_v_parent_id_sessions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sessions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sessions_v" ADD CONSTRAINT "_sessions_v_version_course_id_courses_id_fk" FOREIGN KEY ("version_course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bookings_attendees" ADD CONSTRAINT "bookings_attendees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bookings_refunds" ADD CONSTRAINT "bookings_refunds_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bookings_emails_sent" ADD CONSTRAINT "bookings_emails_sent_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bookings" ADD CONSTRAINT "bookings_session_id_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."sessions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bookings_v_version_attendees" ADD CONSTRAINT "_bookings_v_version_attendees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bookings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bookings_v_version_refunds" ADD CONSTRAINT "_bookings_v_version_refunds_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bookings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bookings_v_version_emails_sent" ADD CONSTRAINT "_bookings_v_version_emails_sent_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bookings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bookings_v" ADD CONSTRAINT "_bookings_v_parent_id_bookings_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bookings_v" ADD CONSTRAINT "_bookings_v_version_session_id_sessions_id_fk" FOREIGN KEY ("version_session_id") REFERENCES "public"."sessions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "waitlist" ADD CONSTRAINT "waitlist_session_id_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."sessions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tiers_v" ADD CONSTRAINT "_support_tiers_v_parent_id_support_tiers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."support_tiers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members_texts" ADD CONSTRAINT "team_members_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v_texts" ADD CONSTRAINT "_team_members_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_results" ADD CONSTRAINT "case_studies_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_sector_id_industries_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_results" ADD CONSTRAINT "_case_studies_v_version_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_sector_id_industries_id_fk" FOREIGN KEY ("version_sector_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_sector_id_industries_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_sector_id_industries_id_fk" FOREIGN KEY ("version_sector_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_service_id_services_id_fk" FOREIGN KEY ("version_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_certifications_v" ADD CONSTRAINT "_certifications_v_parent_id_certifications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."certifications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "roles_responsibilities" ADD CONSTRAINT "roles_responsibilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "roles_requirements" ADD CONSTRAINT "roles_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_roles_v_version_responsibilities" ADD CONSTRAINT "_roles_v_version_responsibilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_roles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_roles_v_version_requirements" ADD CONSTRAINT "_roles_v_version_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_roles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_roles_v" ADD CONSTRAINT "_roles_v_parent_id_roles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."roles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_cv_id_private_files_id_fk" FOREIGN KEY ("cv_id") REFERENCES "public"."private_files"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_role_id_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_mega_featured_image_id_media_id_fk" FOREIGN KEY ("mega_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav" ADD CONSTRAINT "_header_v_version_nav_mega_featured_image_id_media_id_fk" FOREIGN KEY ("mega_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav" ADD CONSTRAINT "_header_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_links" ADD CONSTRAINT "_footer_v_version_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns" ADD CONSTRAINT "_footer_v_version_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal_links" ADD CONSTRAINT "_footer_v_version_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fact_sheet_registered_office_value" ADD CONSTRAINT "fact_sheet_registered_office_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fact_sheet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fact_sheet_partner_designations_value" ADD CONSTRAINT "fact_sheet_partner_designations_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fact_sheet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fact_sheet_socials_value" ADD CONSTRAINT "fact_sheet_socials_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fact_sheet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fact_sheet_milestones_value" ADD CONSTRAINT "fact_sheet_milestones_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fact_sheet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fact_sheet_trading_address_value" ADD CONSTRAINT "fact_sheet_trading_address_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fact_sheet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fact_sheet_v_version_registered_office_value" ADD CONSTRAINT "_fact_sheet_v_version_registered_office_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fact_sheet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fact_sheet_v_version_partner_designations_value" ADD CONSTRAINT "_fact_sheet_v_version_partner_designations_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fact_sheet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fact_sheet_v_version_socials_value" ADD CONSTRAINT "_fact_sheet_v_version_socials_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fact_sheet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fact_sheet_v_version_milestones_value" ADD CONSTRAINT "_fact_sheet_v_version_milestones_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fact_sheet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fact_sheet_v_version_trading_address_value" ADD CONSTRAINT "_fact_sheet_v_version_trading_address_value_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fact_sheet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "how_we_work_steps" ADD CONSTRAINT "how_we_work_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "how_we_work_add_ons" ADD CONSTRAINT "how_we_work_add_ons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "how_we_work_working_with_us" ADD CONSTRAINT "how_we_work_working_with_us_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_how_we_work_v_version_steps" ADD CONSTRAINT "_how_we_work_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_how_we_work_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_how_we_work_v_version_add_ons" ADD CONSTRAINT "_how_we_work_v_version_add_ons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_how_we_work_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_how_we_work_v_version_working_with_us" ADD CONSTRAINT "_how_we_work_v_version_working_with_us_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_how_we_work_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_defaults" ADD CONSTRAINT "seo_defaults_share_card_image_id_media_id_fk" FOREIGN KEY ("share_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_seo_defaults_v" ADD CONSTRAINT "_seo_defaults_v_version_share_card_image_id_media_id_fk" FOREIGN KEY ("version_share_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_needs_order_idx" ON "services_needs" USING btree ("order");
  CREATE INDEX "services_needs_parent_idx" ON "services_needs" USING btree ("parent_id");
  CREATE INDEX "services_is_this_you_order_idx" ON "services_is_this_you" USING btree ("_order");
  CREATE INDEX "services_is_this_you_parent_id_idx" ON "services_is_this_you" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_order_idx" ON "services_deliverables" USING btree ("_order");
  CREATE INDEX "services_deliverables_parent_id_idx" ON "services_deliverables" USING btree ("_parent_id");
  CREATE INDEX "services_delivery_steps_order_idx" ON "services_delivery_steps" USING btree ("_order");
  CREATE INDEX "services_delivery_steps_parent_id_idx" ON "services_delivery_steps" USING btree ("_parent_id");
  CREATE INDEX "services_engagement_options_order_idx" ON "services_engagement_options" USING btree ("_order");
  CREATE INDEX "services_engagement_options_parent_id_idx" ON "services_engagement_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_image_idx" ON "services" USING btree ("image_id");
  CREATE INDEX "services_seo_seo_image_idx" ON "services" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "services_seed_key_idx" ON "services" USING btree ("seed_key");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "services_texts_order_parent" ON "services_texts" USING btree ("order","parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_platforms_id_idx" ON "services_rels" USING btree ("platforms_id");
  CREATE INDEX "services_rels_industries_id_idx" ON "services_rels" USING btree ("industries_id");
  CREATE INDEX "services_rels_faqs_id_idx" ON "services_rels" USING btree ("faqs_id");
  CREATE INDEX "services_rels_support_tiers_id_idx" ON "services_rels" USING btree ("support_tiers_id");
  CREATE INDEX "services_rels_case_studies_id_idx" ON "services_rels" USING btree ("case_studies_id");
  CREATE INDEX "services_rels_courses_id_idx" ON "services_rels" USING btree ("courses_id");
  CREATE INDEX "_services_v_version_needs_order_idx" ON "_services_v_version_needs" USING btree ("order");
  CREATE INDEX "_services_v_version_needs_parent_idx" ON "_services_v_version_needs" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_is_this_you_order_idx" ON "_services_v_version_is_this_you" USING btree ("_order");
  CREATE INDEX "_services_v_version_is_this_you_parent_id_idx" ON "_services_v_version_is_this_you" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_deliverables_order_idx" ON "_services_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_services_v_version_deliverables_parent_id_idx" ON "_services_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_delivery_steps_order_idx" ON "_services_v_version_delivery_steps" USING btree ("_order");
  CREATE INDEX "_services_v_version_delivery_steps_parent_id_idx" ON "_services_v_version_delivery_steps" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_engagement_options_order_idx" ON "_services_v_version_engagement_options" USING btree ("_order");
  CREATE INDEX "_services_v_version_engagement_options_parent_id_idx" ON "_services_v_version_engagement_options" USING btree ("_parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_image_idx" ON "_services_v" USING btree ("version_image_id");
  CREATE INDEX "_services_v_version_seo_version_seo_image_idx" ON "_services_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_services_v_version_version_seed_key_idx" ON "_services_v" USING btree ("version_seed_key");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_texts_order_parent" ON "_services_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_platforms_id_idx" ON "_services_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_services_v_rels_industries_id_idx" ON "_services_v_rels" USING btree ("industries_id");
  CREATE INDEX "_services_v_rels_faqs_id_idx" ON "_services_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_services_v_rels_support_tiers_id_idx" ON "_services_v_rels" USING btree ("support_tiers_id");
  CREATE INDEX "_services_v_rels_case_studies_id_idx" ON "_services_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_services_v_rels_courses_id_idx" ON "_services_v_rels" USING btree ("courses_id");
  CREATE INDEX "platforms_uses_order_idx" ON "platforms_uses" USING btree ("_order");
  CREATE INDEX "platforms_uses_parent_id_idx" ON "platforms_uses" USING btree ("_parent_id");
  CREATE INDEX "platforms_what_we_do_order_idx" ON "platforms_what_we_do" USING btree ("_order");
  CREATE INDEX "platforms_what_we_do_parent_id_idx" ON "platforms_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "platforms_what_we_do_service_idx" ON "platforms_what_we_do" USING btree ("service_id");
  CREATE UNIQUE INDEX "platforms_slug_idx" ON "platforms" USING btree ("slug");
  CREATE INDEX "platforms_image_idx" ON "platforms" USING btree ("image_id");
  CREATE INDEX "platforms_parent_idx" ON "platforms" USING btree ("parent_id");
  CREATE INDEX "platforms_seo_seo_image_idx" ON "platforms" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "platforms_seed_key_idx" ON "platforms" USING btree ("seed_key");
  CREATE INDEX "platforms_updated_at_idx" ON "platforms" USING btree ("updated_at");
  CREATE INDEX "platforms_created_at_idx" ON "platforms" USING btree ("created_at");
  CREATE INDEX "platforms__status_idx" ON "platforms" USING btree ("_status");
  CREATE INDEX "platforms_texts_order_parent" ON "platforms_texts" USING btree ("order","parent_id");
  CREATE INDEX "platforms_rels_order_idx" ON "platforms_rels" USING btree ("order");
  CREATE INDEX "platforms_rels_parent_idx" ON "platforms_rels" USING btree ("parent_id");
  CREATE INDEX "platforms_rels_path_idx" ON "platforms_rels" USING btree ("path");
  CREATE INDEX "platforms_rels_services_id_idx" ON "platforms_rels" USING btree ("services_id");
  CREATE INDEX "platforms_rels_faqs_id_idx" ON "platforms_rels" USING btree ("faqs_id");
  CREATE INDEX "platforms_rels_courses_id_idx" ON "platforms_rels" USING btree ("courses_id");
  CREATE INDEX "platforms_rels_articles_id_idx" ON "platforms_rels" USING btree ("articles_id");
  CREATE INDEX "_platforms_v_version_uses_order_idx" ON "_platforms_v_version_uses" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_uses_parent_id_idx" ON "_platforms_v_version_uses" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_what_we_do_order_idx" ON "_platforms_v_version_what_we_do" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_what_we_do_parent_id_idx" ON "_platforms_v_version_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_what_we_do_service_idx" ON "_platforms_v_version_what_we_do" USING btree ("service_id");
  CREATE INDEX "_platforms_v_parent_idx" ON "_platforms_v" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_version_version_slug_idx" ON "_platforms_v" USING btree ("version_slug");
  CREATE INDEX "_platforms_v_version_version_image_idx" ON "_platforms_v" USING btree ("version_image_id");
  CREATE INDEX "_platforms_v_version_version_parent_idx" ON "_platforms_v" USING btree ("version_parent_id");
  CREATE INDEX "_platforms_v_version_seo_version_seo_image_idx" ON "_platforms_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_platforms_v_version_version_seed_key_idx" ON "_platforms_v" USING btree ("version_seed_key");
  CREATE INDEX "_platforms_v_version_version_updated_at_idx" ON "_platforms_v" USING btree ("version_updated_at");
  CREATE INDEX "_platforms_v_version_version_created_at_idx" ON "_platforms_v" USING btree ("version_created_at");
  CREATE INDEX "_platforms_v_version_version__status_idx" ON "_platforms_v" USING btree ("version__status");
  CREATE INDEX "_platforms_v_created_at_idx" ON "_platforms_v" USING btree ("created_at");
  CREATE INDEX "_platforms_v_updated_at_idx" ON "_platforms_v" USING btree ("updated_at");
  CREATE INDEX "_platforms_v_latest_idx" ON "_platforms_v" USING btree ("latest");
  CREATE INDEX "_platforms_v_texts_order_parent" ON "_platforms_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_platforms_v_rels_order_idx" ON "_platforms_v_rels" USING btree ("order");
  CREATE INDEX "_platforms_v_rels_parent_idx" ON "_platforms_v_rels" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_rels_path_idx" ON "_platforms_v_rels" USING btree ("path");
  CREATE INDEX "_platforms_v_rels_services_id_idx" ON "_platforms_v_rels" USING btree ("services_id");
  CREATE INDEX "_platforms_v_rels_faqs_id_idx" ON "_platforms_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_platforms_v_rels_courses_id_idx" ON "_platforms_v_rels" USING btree ("courses_id");
  CREATE INDEX "_platforms_v_rels_articles_id_idx" ON "_platforms_v_rels" USING btree ("articles_id");
  CREATE INDEX "industries_challenges_order_idx" ON "industries_challenges" USING btree ("_order");
  CREATE INDEX "industries_challenges_parent_id_idx" ON "industries_challenges" USING btree ("_parent_id");
  CREATE INDEX "industries_scenarios_order_idx" ON "industries_scenarios" USING btree ("_order");
  CREATE INDEX "industries_scenarios_parent_id_idx" ON "industries_scenarios" USING btree ("_parent_id");
  CREATE INDEX "industries_compliance_order_idx" ON "industries_compliance" USING btree ("_order");
  CREATE INDEX "industries_compliance_parent_id_idx" ON "industries_compliance" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries" USING btree ("slug");
  CREATE INDEX "industries_image_idx" ON "industries" USING btree ("image_id");
  CREATE INDEX "industries_seo_seo_image_idx" ON "industries" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "industries_seed_key_idx" ON "industries" USING btree ("seed_key");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "industries__status_idx" ON "industries" USING btree ("_status");
  CREATE INDEX "industries_rels_order_idx" ON "industries_rels" USING btree ("order");
  CREATE INDEX "industries_rels_parent_idx" ON "industries_rels" USING btree ("parent_id");
  CREATE INDEX "industries_rels_path_idx" ON "industries_rels" USING btree ("path");
  CREATE INDEX "industries_rels_services_id_idx" ON "industries_rels" USING btree ("services_id");
  CREATE INDEX "industries_rels_platforms_id_idx" ON "industries_rels" USING btree ("platforms_id");
  CREATE INDEX "industries_rels_faqs_id_idx" ON "industries_rels" USING btree ("faqs_id");
  CREATE INDEX "industries_rels_case_studies_id_idx" ON "industries_rels" USING btree ("case_studies_id");
  CREATE INDEX "_industries_v_version_challenges_order_idx" ON "_industries_v_version_challenges" USING btree ("_order");
  CREATE INDEX "_industries_v_version_challenges_parent_id_idx" ON "_industries_v_version_challenges" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_scenarios_order_idx" ON "_industries_v_version_scenarios" USING btree ("_order");
  CREATE INDEX "_industries_v_version_scenarios_parent_id_idx" ON "_industries_v_version_scenarios" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_version_compliance_order_idx" ON "_industries_v_version_compliance" USING btree ("_order");
  CREATE INDEX "_industries_v_version_compliance_parent_id_idx" ON "_industries_v_version_compliance" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_parent_idx" ON "_industries_v" USING btree ("parent_id");
  CREATE INDEX "_industries_v_version_version_slug_idx" ON "_industries_v" USING btree ("version_slug");
  CREATE INDEX "_industries_v_version_version_image_idx" ON "_industries_v" USING btree ("version_image_id");
  CREATE INDEX "_industries_v_version_seo_version_seo_image_idx" ON "_industries_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_industries_v_version_version_seed_key_idx" ON "_industries_v" USING btree ("version_seed_key");
  CREATE INDEX "_industries_v_version_version_updated_at_idx" ON "_industries_v" USING btree ("version_updated_at");
  CREATE INDEX "_industries_v_version_version_created_at_idx" ON "_industries_v" USING btree ("version_created_at");
  CREATE INDEX "_industries_v_version_version__status_idx" ON "_industries_v" USING btree ("version__status");
  CREATE INDEX "_industries_v_created_at_idx" ON "_industries_v" USING btree ("created_at");
  CREATE INDEX "_industries_v_updated_at_idx" ON "_industries_v" USING btree ("updated_at");
  CREATE INDEX "_industries_v_latest_idx" ON "_industries_v" USING btree ("latest");
  CREATE INDEX "_industries_v_rels_order_idx" ON "_industries_v_rels" USING btree ("order");
  CREATE INDEX "_industries_v_rels_parent_idx" ON "_industries_v_rels" USING btree ("parent_id");
  CREATE INDEX "_industries_v_rels_path_idx" ON "_industries_v_rels" USING btree ("path");
  CREATE INDEX "_industries_v_rels_services_id_idx" ON "_industries_v_rels" USING btree ("services_id");
  CREATE INDEX "_industries_v_rels_platforms_id_idx" ON "_industries_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_industries_v_rels_faqs_id_idx" ON "_industries_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_industries_v_rels_case_studies_id_idx" ON "_industries_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "problems_fix_service_idx" ON "problems" USING btree ("fix_service_id");
  CREATE INDEX "problems_fix_platform_idx" ON "problems" USING btree ("fix_platform_id");
  CREATE UNIQUE INDEX "problems_seed_key_idx" ON "problems" USING btree ("seed_key");
  CREATE INDEX "problems_updated_at_idx" ON "problems" USING btree ("updated_at");
  CREATE INDEX "problems_created_at_idx" ON "problems" USING btree ("created_at");
  CREATE INDEX "problems_rels_order_idx" ON "problems_rels" USING btree ("order");
  CREATE INDEX "problems_rels_parent_idx" ON "problems_rels" USING btree ("parent_id");
  CREATE INDEX "problems_rels_path_idx" ON "problems_rels" USING btree ("path");
  CREATE INDEX "problems_rels_industries_id_idx" ON "problems_rels" USING btree ("industries_id");
  CREATE UNIQUE INDEX "faqs_seed_key_idx" ON "faqs" USING btree ("seed_key");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "faqs__status_idx" ON "faqs" USING btree ("_status");
  CREATE INDEX "faqs_texts_order_parent" ON "faqs_texts" USING btree ("order","parent_id");
  CREATE INDEX "_faqs_v_parent_idx" ON "_faqs_v" USING btree ("parent_id");
  CREATE INDEX "_faqs_v_version_version_seed_key_idx" ON "_faqs_v" USING btree ("version_seed_key");
  CREATE INDEX "_faqs_v_version_version_updated_at_idx" ON "_faqs_v" USING btree ("version_updated_at");
  CREATE INDEX "_faqs_v_version_version_created_at_idx" ON "_faqs_v" USING btree ("version_created_at");
  CREATE INDEX "_faqs_v_version_version__status_idx" ON "_faqs_v" USING btree ("version__status");
  CREATE INDEX "_faqs_v_created_at_idx" ON "_faqs_v" USING btree ("created_at");
  CREATE INDEX "_faqs_v_updated_at_idx" ON "_faqs_v" USING btree ("updated_at");
  CREATE INDEX "_faqs_v_latest_idx" ON "_faqs_v" USING btree ("latest");
  CREATE INDEX "_faqs_v_texts_order_parent" ON "_faqs_v_texts" USING btree ("order","parent_id");
  CREATE UNIQUE INDEX "topics_slug_idx" ON "topics" USING btree ("slug");
  CREATE INDEX "topics_updated_at_idx" ON "topics" USING btree ("updated_at");
  CREATE INDEX "topics_created_at_idx" ON "topics" USING btree ("created_at");
  CREATE INDEX "_topics_v_parent_idx" ON "_topics_v" USING btree ("parent_id");
  CREATE INDEX "_topics_v_version_version_slug_idx" ON "_topics_v" USING btree ("version_slug");
  CREATE INDEX "_topics_v_version_version_updated_at_idx" ON "_topics_v" USING btree ("version_updated_at");
  CREATE INDEX "_topics_v_version_version_created_at_idx" ON "_topics_v" USING btree ("version_created_at");
  CREATE INDEX "_topics_v_created_at_idx" ON "_topics_v" USING btree ("created_at");
  CREATE INDEX "_topics_v_updated_at_idx" ON "_topics_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_topic_idx" ON "articles" USING btree ("topic_id");
  CREATE INDEX "articles_author_member_idx" ON "articles" USING btree ("author_member_id");
  CREATE INDEX "articles_image_idx" ON "articles" USING btree ("image_id");
  CREATE INDEX "articles_related_service_idx" ON "articles" USING btree ("related_service_id");
  CREATE INDEX "articles_related_course_idx" ON "articles" USING btree ("related_course_id");
  CREATE INDEX "articles_seo_seo_image_idx" ON "articles" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "articles_seed_key_idx" ON "articles" USING btree ("seed_key");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "articles_rels_order_idx" ON "articles_rels" USING btree ("order");
  CREATE INDEX "articles_rels_parent_idx" ON "articles_rels" USING btree ("parent_id");
  CREATE INDEX "articles_rels_path_idx" ON "articles_rels" USING btree ("path");
  CREATE INDEX "articles_rels_platforms_id_idx" ON "articles_rels" USING btree ("platforms_id");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_version_topic_idx" ON "_articles_v" USING btree ("version_topic_id");
  CREATE INDEX "_articles_v_version_version_author_member_idx" ON "_articles_v" USING btree ("version_author_member_id");
  CREATE INDEX "_articles_v_version_version_image_idx" ON "_articles_v" USING btree ("version_image_id");
  CREATE INDEX "_articles_v_version_version_related_service_idx" ON "_articles_v" USING btree ("version_related_service_id");
  CREATE INDEX "_articles_v_version_version_related_course_idx" ON "_articles_v" USING btree ("version_related_course_id");
  CREATE INDEX "_articles_v_version_seo_version_seo_image_idx" ON "_articles_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_articles_v_version_version_seed_key_idx" ON "_articles_v" USING btree ("version_seed_key");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_rels_order_idx" ON "_articles_v_rels" USING btree ("order");
  CREATE INDEX "_articles_v_rels_parent_idx" ON "_articles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_articles_v_rels_path_idx" ON "_articles_v_rels" USING btree ("path");
  CREATE INDEX "_articles_v_rels_platforms_id_idx" ON "_articles_v_rels" USING btree ("platforms_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_proof_strip_order_idx" ON "pages_blocks_proof_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_proof_strip_parent_id_idx" ON "pages_blocks_proof_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_proof_strip_path_idx" ON "pages_blocks_proof_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_family_cards_order_idx" ON "pages_blocks_family_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_family_cards_parent_id_idx" ON "pages_blocks_family_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_family_cards_path_idx" ON "pages_blocks_family_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_problem_rows_order_idx" ON "pages_blocks_problem_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_problem_rows_parent_id_idx" ON "pages_blocks_problem_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_problem_rows_path_idx" ON "pages_blocks_problem_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_accordion_order_idx" ON "pages_blocks_service_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_accordion_parent_id_idx" ON "pages_blocks_service_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_accordion_path_idx" ON "pages_blocks_service_accordion" USING btree ("_path");
  CREATE INDEX "pages_blocks_process_steps_order_idx" ON "pages_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_steps_parent_id_idx" ON "pages_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_steps_path_idx" ON "pages_blocks_process_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_platform_row_order_idx" ON "pages_blocks_platform_row" USING btree ("_order");
  CREATE INDEX "pages_blocks_platform_row_parent_id_idx" ON "pages_blocks_platform_row" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_platform_row_path_idx" ON "pages_blocks_platform_row" USING btree ("_path");
  CREATE INDEX "pages_blocks_industry_rail_order_idx" ON "pages_blocks_industry_rail" USING btree ("_order");
  CREATE INDEX "pages_blocks_industry_rail_parent_id_idx" ON "pages_blocks_industry_rail" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_industry_rail_path_idx" ON "pages_blocks_industry_rail" USING btree ("_path");
  CREATE INDEX "pages_blocks_proof_band_order_idx" ON "pages_blocks_proof_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_proof_band_parent_id_idx" ON "pages_blocks_proof_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_proof_band_path_idx" ON "pages_blocks_proof_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_upcoming_sessions_order_idx" ON "pages_blocks_upcoming_sessions" USING btree ("_order");
  CREATE INDEX "pages_blocks_upcoming_sessions_parent_id_idx" ON "pages_blocks_upcoming_sessions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_upcoming_sessions_path_idx" ON "pages_blocks_upcoming_sessions" USING btree ("_path");
  CREATE INDEX "pages_blocks_latest_articles_order_idx" ON "pages_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "pages_blocks_latest_articles_parent_id_idx" ON "pages_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_latest_articles_path_idx" ON "pages_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_band_order_idx" ON "pages_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_band_parent_id_idx" ON "pages_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_band_path_idx" ON "pages_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_text_order_idx" ON "pages_blocks_media_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_text_parent_id_idx" ON "pages_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_text_path_idx" ON "pages_blocks_media_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_text_image_idx" ON "pages_blocks_media_text" USING btree ("image_id");
  CREATE INDEX "pages_blocks_facts_grid_items_order_idx" ON "pages_blocks_facts_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_grid_items_parent_id_idx" ON "pages_blocks_facts_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_grid_order_idx" ON "pages_blocks_facts_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_grid_parent_id_idx" ON "pages_blocks_facts_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_grid_path_idx" ON "pages_blocks_facts_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_timeline_items_order_idx" ON "pages_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_items_parent_id_idx" ON "pages_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_grid_order_idx" ON "pages_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_grid_parent_id_idx" ON "pages_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_grid_path_idx" ON "pages_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_certifications_strip_order_idx" ON "pages_blocks_certifications_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_certifications_strip_parent_id_idx" ON "pages_blocks_certifications_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certifications_strip_path_idx" ON "pages_blocks_certifications_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_embed_order_idx" ON "pages_blocks_form_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_embed_parent_id_idx" ON "pages_blocks_form_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_embed_path_idx" ON "pages_blocks_form_embed" USING btree ("_path");
  CREATE INDEX "pages_blocks_collection_index_order_idx" ON "pages_blocks_collection_index" USING btree ("_order");
  CREATE INDEX "pages_blocks_collection_index_parent_id_idx" ON "pages_blocks_collection_index" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_collection_index_path_idx" ON "pages_blocks_collection_index" USING btree ("_path");
  CREATE INDEX "pages_blocks_tiers_table_order_idx" ON "pages_blocks_tiers_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_tiers_table_parent_id_idx" ON "pages_blocks_tiers_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tiers_table_path_idx" ON "pages_blocks_tiers_table" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_seo_seo_image_idx" ON "pages" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "pages_seed_key_idx" ON "pages" USING btree ("seed_key");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id");
  CREATE INDEX "pages_rels_support_tiers_id_idx" ON "pages_rels" USING btree ("support_tiers_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_proof_strip_order_idx" ON "_pages_v_blocks_proof_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_proof_strip_parent_id_idx" ON "_pages_v_blocks_proof_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_proof_strip_path_idx" ON "_pages_v_blocks_proof_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_family_cards_order_idx" ON "_pages_v_blocks_family_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_family_cards_parent_id_idx" ON "_pages_v_blocks_family_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_family_cards_path_idx" ON "_pages_v_blocks_family_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_problem_rows_order_idx" ON "_pages_v_blocks_problem_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_problem_rows_parent_id_idx" ON "_pages_v_blocks_problem_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_problem_rows_path_idx" ON "_pages_v_blocks_problem_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_accordion_order_idx" ON "_pages_v_blocks_service_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_accordion_parent_id_idx" ON "_pages_v_blocks_service_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_accordion_path_idx" ON "_pages_v_blocks_service_accordion" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_process_steps_order_idx" ON "_pages_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_steps_parent_id_idx" ON "_pages_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_steps_path_idx" ON "_pages_v_blocks_process_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_platform_row_order_idx" ON "_pages_v_blocks_platform_row" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_platform_row_parent_id_idx" ON "_pages_v_blocks_platform_row" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_platform_row_path_idx" ON "_pages_v_blocks_platform_row" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_industry_rail_order_idx" ON "_pages_v_blocks_industry_rail" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_industry_rail_parent_id_idx" ON "_pages_v_blocks_industry_rail" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_industry_rail_path_idx" ON "_pages_v_blocks_industry_rail" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_proof_band_order_idx" ON "_pages_v_blocks_proof_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_proof_band_parent_id_idx" ON "_pages_v_blocks_proof_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_proof_band_path_idx" ON "_pages_v_blocks_proof_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_upcoming_sessions_order_idx" ON "_pages_v_blocks_upcoming_sessions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_upcoming_sessions_parent_id_idx" ON "_pages_v_blocks_upcoming_sessions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_upcoming_sessions_path_idx" ON "_pages_v_blocks_upcoming_sessions" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_latest_articles_order_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_latest_articles_parent_id_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_latest_articles_path_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_band_order_idx" ON "_pages_v_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_band_parent_id_idx" ON "_pages_v_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_band_path_idx" ON "_pages_v_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_text_order_idx" ON "_pages_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_text_parent_id_idx" ON "_pages_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_text_path_idx" ON "_pages_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_text_image_idx" ON "_pages_v_blocks_media_text" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_facts_grid_items_order_idx" ON "_pages_v_blocks_facts_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_grid_items_parent_id_idx" ON "_pages_v_blocks_facts_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_grid_order_idx" ON "_pages_v_blocks_facts_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_grid_parent_id_idx" ON "_pages_v_blocks_facts_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_grid_path_idx" ON "_pages_v_blocks_facts_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_timeline_items_order_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_items_parent_id_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_grid_order_idx" ON "_pages_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_grid_parent_id_idx" ON "_pages_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_grid_path_idx" ON "_pages_v_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_certifications_strip_order_idx" ON "_pages_v_blocks_certifications_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certifications_strip_parent_id_idx" ON "_pages_v_blocks_certifications_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certifications_strip_path_idx" ON "_pages_v_blocks_certifications_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_embed_order_idx" ON "_pages_v_blocks_form_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_embed_parent_id_idx" ON "_pages_v_blocks_form_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_embed_path_idx" ON "_pages_v_blocks_form_embed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_collection_index_order_idx" ON "_pages_v_blocks_collection_index" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_collection_index_parent_id_idx" ON "_pages_v_blocks_collection_index" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_collection_index_path_idx" ON "_pages_v_blocks_collection_index" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_tiers_table_order_idx" ON "_pages_v_blocks_tiers_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tiers_table_parent_id_idx" ON "_pages_v_blocks_tiers_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tiers_table_path_idx" ON "_pages_v_blocks_tiers_table" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_seed_key_idx" ON "_pages_v" USING btree ("version_seed_key");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id");
  CREATE INDEX "_pages_v_rels_faqs_id_idx" ON "_pages_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_pages_v_rels_support_tiers_id_idx" ON "_pages_v_rels" USING btree ("support_tiers_id");
  CREATE INDEX "courses_who_for_order_idx" ON "courses_who_for" USING btree ("_order");
  CREATE INDEX "courses_who_for_parent_id_idx" ON "courses_who_for" USING btree ("_parent_id");
  CREATE INDEX "courses_outcomes_order_idx" ON "courses_outcomes" USING btree ("_order");
  CREATE INDEX "courses_outcomes_parent_id_idx" ON "courses_outcomes" USING btree ("_parent_id");
  CREATE INDEX "courses_outline_items_order_idx" ON "courses_outline_items" USING btree ("_order");
  CREATE INDEX "courses_outline_items_parent_id_idx" ON "courses_outline_items" USING btree ("_parent_id");
  CREATE INDEX "courses_outline_order_idx" ON "courses_outline" USING btree ("_order");
  CREATE INDEX "courses_outline_parent_id_idx" ON "courses_outline" USING btree ("_parent_id");
  CREATE INDEX "courses_prerequisites_order_idx" ON "courses_prerequisites" USING btree ("_order");
  CREATE INDEX "courses_prerequisites_parent_id_idx" ON "courses_prerequisites" USING btree ("_parent_id");
  CREATE INDEX "courses_included_order_idx" ON "courses_included" USING btree ("_order");
  CREATE INDEX "courses_included_parent_id_idx" ON "courses_included" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "courses_slug_idx" ON "courses" USING btree ("slug");
  CREATE INDEX "courses_topic_idx" ON "courses" USING btree ("topic");
  CREATE INDEX "courses_trainer_idx" ON "courses" USING btree ("trainer_id");
  CREATE INDEX "courses_image_idx" ON "courses" USING btree ("image_id");
  CREATE INDEX "courses_seo_seo_image_idx" ON "courses" USING btree ("seo_image_id");
  CREATE INDEX "courses_is_sample_idx" ON "courses" USING btree ("is_sample");
  CREATE UNIQUE INDEX "courses_seed_key_idx" ON "courses" USING btree ("seed_key");
  CREATE INDEX "courses_updated_at_idx" ON "courses" USING btree ("updated_at");
  CREATE INDEX "courses_created_at_idx" ON "courses" USING btree ("created_at");
  CREATE INDEX "courses__status_idx" ON "courses" USING btree ("_status");
  CREATE INDEX "courses_rels_order_idx" ON "courses_rels" USING btree ("order");
  CREATE INDEX "courses_rels_parent_idx" ON "courses_rels" USING btree ("parent_id");
  CREATE INDEX "courses_rels_path_idx" ON "courses_rels" USING btree ("path");
  CREATE INDEX "courses_rels_courses_id_idx" ON "courses_rels" USING btree ("courses_id");
  CREATE INDEX "courses_rels_faqs_id_idx" ON "courses_rels" USING btree ("faqs_id");
  CREATE INDEX "_courses_v_version_who_for_order_idx" ON "_courses_v_version_who_for" USING btree ("_order");
  CREATE INDEX "_courses_v_version_who_for_parent_id_idx" ON "_courses_v_version_who_for" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_outcomes_order_idx" ON "_courses_v_version_outcomes" USING btree ("_order");
  CREATE INDEX "_courses_v_version_outcomes_parent_id_idx" ON "_courses_v_version_outcomes" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_outline_items_order_idx" ON "_courses_v_version_outline_items" USING btree ("_order");
  CREATE INDEX "_courses_v_version_outline_items_parent_id_idx" ON "_courses_v_version_outline_items" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_outline_order_idx" ON "_courses_v_version_outline" USING btree ("_order");
  CREATE INDEX "_courses_v_version_outline_parent_id_idx" ON "_courses_v_version_outline" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_prerequisites_order_idx" ON "_courses_v_version_prerequisites" USING btree ("_order");
  CREATE INDEX "_courses_v_version_prerequisites_parent_id_idx" ON "_courses_v_version_prerequisites" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_included_order_idx" ON "_courses_v_version_included" USING btree ("_order");
  CREATE INDEX "_courses_v_version_included_parent_id_idx" ON "_courses_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_parent_idx" ON "_courses_v" USING btree ("parent_id");
  CREATE INDEX "_courses_v_version_version_slug_idx" ON "_courses_v" USING btree ("version_slug");
  CREATE INDEX "_courses_v_version_version_topic_idx" ON "_courses_v" USING btree ("version_topic");
  CREATE INDEX "_courses_v_version_version_trainer_idx" ON "_courses_v" USING btree ("version_trainer_id");
  CREATE INDEX "_courses_v_version_version_image_idx" ON "_courses_v" USING btree ("version_image_id");
  CREATE INDEX "_courses_v_version_seo_version_seo_image_idx" ON "_courses_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_courses_v_version_version_is_sample_idx" ON "_courses_v" USING btree ("version_is_sample");
  CREATE INDEX "_courses_v_version_version_seed_key_idx" ON "_courses_v" USING btree ("version_seed_key");
  CREATE INDEX "_courses_v_version_version_updated_at_idx" ON "_courses_v" USING btree ("version_updated_at");
  CREATE INDEX "_courses_v_version_version_created_at_idx" ON "_courses_v" USING btree ("version_created_at");
  CREATE INDEX "_courses_v_version_version__status_idx" ON "_courses_v" USING btree ("version__status");
  CREATE INDEX "_courses_v_created_at_idx" ON "_courses_v" USING btree ("created_at");
  CREATE INDEX "_courses_v_updated_at_idx" ON "_courses_v" USING btree ("updated_at");
  CREATE INDEX "_courses_v_latest_idx" ON "_courses_v" USING btree ("latest");
  CREATE INDEX "_courses_v_rels_order_idx" ON "_courses_v_rels" USING btree ("order");
  CREATE INDEX "_courses_v_rels_parent_idx" ON "_courses_v_rels" USING btree ("parent_id");
  CREATE INDEX "_courses_v_rels_path_idx" ON "_courses_v_rels" USING btree ("path");
  CREATE INDEX "_courses_v_rels_courses_id_idx" ON "_courses_v_rels" USING btree ("courses_id");
  CREATE INDEX "_courses_v_rels_faqs_id_idx" ON "_courses_v_rels" USING btree ("faqs_id");
  CREATE INDEX "sessions_course_idx" ON "sessions" USING btree ("course_id");
  CREATE INDEX "sessions_starts_at_idx" ON "sessions" USING btree ("starts_at");
  CREATE INDEX "sessions_status_idx" ON "sessions" USING btree ("status");
  CREATE INDEX "sessions_is_sample_idx" ON "sessions" USING btree ("is_sample");
  CREATE UNIQUE INDEX "sessions_seed_key_idx" ON "sessions" USING btree ("seed_key");
  CREATE INDEX "sessions_updated_at_idx" ON "sessions" USING btree ("updated_at");
  CREATE INDEX "sessions_created_at_idx" ON "sessions" USING btree ("created_at");
  CREATE INDEX "_sessions_v_parent_idx" ON "_sessions_v" USING btree ("parent_id");
  CREATE INDEX "_sessions_v_version_version_course_idx" ON "_sessions_v" USING btree ("version_course_id");
  CREATE INDEX "_sessions_v_version_version_starts_at_idx" ON "_sessions_v" USING btree ("version_starts_at");
  CREATE INDEX "_sessions_v_version_version_status_idx" ON "_sessions_v" USING btree ("version_status");
  CREATE INDEX "_sessions_v_version_version_is_sample_idx" ON "_sessions_v" USING btree ("version_is_sample");
  CREATE INDEX "_sessions_v_version_version_seed_key_idx" ON "_sessions_v" USING btree ("version_seed_key");
  CREATE INDEX "_sessions_v_version_version_updated_at_idx" ON "_sessions_v" USING btree ("version_updated_at");
  CREATE INDEX "_sessions_v_version_version_created_at_idx" ON "_sessions_v" USING btree ("version_created_at");
  CREATE INDEX "_sessions_v_created_at_idx" ON "_sessions_v" USING btree ("created_at");
  CREATE INDEX "_sessions_v_updated_at_idx" ON "_sessions_v" USING btree ("updated_at");
  CREATE INDEX "bookings_attendees_order_idx" ON "bookings_attendees" USING btree ("_order");
  CREATE INDEX "bookings_attendees_parent_id_idx" ON "bookings_attendees" USING btree ("_parent_id");
  CREATE INDEX "bookings_refunds_order_idx" ON "bookings_refunds" USING btree ("_order");
  CREATE INDEX "bookings_refunds_parent_id_idx" ON "bookings_refunds" USING btree ("_parent_id");
  CREATE INDEX "bookings_emails_sent_order_idx" ON "bookings_emails_sent" USING btree ("_order");
  CREATE INDEX "bookings_emails_sent_parent_id_idx" ON "bookings_emails_sent" USING btree ("_parent_id");
  CREATE INDEX "bookings_session_idx" ON "bookings" USING btree ("session_id");
  CREATE INDEX "bookings_status_idx" ON "bookings" USING btree ("status");
  CREATE INDEX "bookings_hold_expires_at_idx" ON "bookings" USING btree ("hold_expires_at");
  CREATE UNIQUE INDEX "bookings_cancel_token_idx" ON "bookings" USING btree ("cancel_token");
  CREATE UNIQUE INDEX "bookings_stripe_checkout_id_idx" ON "bookings" USING btree ("stripe_checkout_id");
  CREATE INDEX "bookings_updated_at_idx" ON "bookings" USING btree ("updated_at");
  CREATE INDEX "bookings_created_at_idx" ON "bookings" USING btree ("created_at");
  CREATE INDEX "_bookings_v_version_attendees_order_idx" ON "_bookings_v_version_attendees" USING btree ("_order");
  CREATE INDEX "_bookings_v_version_attendees_parent_id_idx" ON "_bookings_v_version_attendees" USING btree ("_parent_id");
  CREATE INDEX "_bookings_v_version_refunds_order_idx" ON "_bookings_v_version_refunds" USING btree ("_order");
  CREATE INDEX "_bookings_v_version_refunds_parent_id_idx" ON "_bookings_v_version_refunds" USING btree ("_parent_id");
  CREATE INDEX "_bookings_v_version_emails_sent_order_idx" ON "_bookings_v_version_emails_sent" USING btree ("_order");
  CREATE INDEX "_bookings_v_version_emails_sent_parent_id_idx" ON "_bookings_v_version_emails_sent" USING btree ("_parent_id");
  CREATE INDEX "_bookings_v_parent_idx" ON "_bookings_v" USING btree ("parent_id");
  CREATE INDEX "_bookings_v_version_version_session_idx" ON "_bookings_v" USING btree ("version_session_id");
  CREATE INDEX "_bookings_v_version_version_status_idx" ON "_bookings_v" USING btree ("version_status");
  CREATE INDEX "_bookings_v_version_version_hold_expires_at_idx" ON "_bookings_v" USING btree ("version_hold_expires_at");
  CREATE INDEX "_bookings_v_version_version_cancel_token_idx" ON "_bookings_v" USING btree ("version_cancel_token");
  CREATE INDEX "_bookings_v_version_version_stripe_checkout_id_idx" ON "_bookings_v" USING btree ("version_stripe_checkout_id");
  CREATE INDEX "_bookings_v_version_version_updated_at_idx" ON "_bookings_v" USING btree ("version_updated_at");
  CREATE INDEX "_bookings_v_version_version_created_at_idx" ON "_bookings_v" USING btree ("version_created_at");
  CREATE INDEX "_bookings_v_created_at_idx" ON "_bookings_v" USING btree ("created_at");
  CREATE INDEX "_bookings_v_updated_at_idx" ON "_bookings_v" USING btree ("updated_at");
  CREATE INDEX "waitlist_session_idx" ON "waitlist" USING btree ("session_id");
  CREATE INDEX "waitlist_status_idx" ON "waitlist" USING btree ("status");
  CREATE INDEX "waitlist_updated_at_idx" ON "waitlist" USING btree ("updated_at");
  CREATE INDEX "waitlist_created_at_idx" ON "waitlist" USING btree ("created_at");
  CREATE INDEX "support_tiers_order_idx" ON "support_tiers" USING btree ("order");
  CREATE INDEX "support_tiers_is_sample_idx" ON "support_tiers" USING btree ("is_sample");
  CREATE UNIQUE INDEX "support_tiers_seed_key_idx" ON "support_tiers" USING btree ("seed_key");
  CREATE INDEX "support_tiers_updated_at_idx" ON "support_tiers" USING btree ("updated_at");
  CREATE INDEX "support_tiers_created_at_idx" ON "support_tiers" USING btree ("created_at");
  CREATE INDEX "support_tiers__status_idx" ON "support_tiers" USING btree ("_status");
  CREATE INDEX "_support_tiers_v_parent_idx" ON "_support_tiers_v" USING btree ("parent_id");
  CREATE INDEX "_support_tiers_v_version_version_order_idx" ON "_support_tiers_v" USING btree ("version_order");
  CREATE INDEX "_support_tiers_v_version_version_is_sample_idx" ON "_support_tiers_v" USING btree ("version_is_sample");
  CREATE INDEX "_support_tiers_v_version_version_seed_key_idx" ON "_support_tiers_v" USING btree ("version_seed_key");
  CREATE INDEX "_support_tiers_v_version_version_updated_at_idx" ON "_support_tiers_v" USING btree ("version_updated_at");
  CREATE INDEX "_support_tiers_v_version_version_created_at_idx" ON "_support_tiers_v" USING btree ("version_created_at");
  CREATE INDEX "_support_tiers_v_version_version__status_idx" ON "_support_tiers_v" USING btree ("version__status");
  CREATE INDEX "_support_tiers_v_created_at_idx" ON "_support_tiers_v" USING btree ("created_at");
  CREATE INDEX "_support_tiers_v_updated_at_idx" ON "_support_tiers_v" USING btree ("updated_at");
  CREATE INDEX "_support_tiers_v_latest_idx" ON "_support_tiers_v" USING btree ("latest");
  CREATE UNIQUE INDEX "webhook_events_event_id_idx" ON "webhook_events" USING btree ("event_id");
  CREATE INDEX "webhook_events_updated_at_idx" ON "webhook_events" USING btree ("updated_at");
  CREATE INDEX "webhook_events_created_at_idx" ON "webhook_events" USING btree ("created_at");
  CREATE UNIQUE INDEX "team_members_slug_idx" ON "team_members" USING btree ("slug");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_is_sample_idx" ON "team_members" USING btree ("is_sample");
  CREATE UNIQUE INDEX "team_members_seed_key_idx" ON "team_members" USING btree ("seed_key");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "team_members__status_idx" ON "team_members" USING btree ("_status");
  CREATE INDEX "team_members_texts_order_parent" ON "team_members_texts" USING btree ("order","parent_id");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_slug_idx" ON "_team_members_v" USING btree ("version_slug");
  CREATE INDEX "_team_members_v_version_version_photo_idx" ON "_team_members_v" USING btree ("version_photo_id");
  CREATE INDEX "_team_members_v_version_version_is_sample_idx" ON "_team_members_v" USING btree ("version_is_sample");
  CREATE INDEX "_team_members_v_version_version_seed_key_idx" ON "_team_members_v" USING btree ("version_seed_key");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_version_version__status_idx" ON "_team_members_v" USING btree ("version__status");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "_team_members_v_latest_idx" ON "_team_members_v" USING btree ("latest");
  CREATE INDEX "_team_members_v_texts_order_parent" ON "_team_members_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "case_studies_results_order_idx" ON "case_studies_results" USING btree ("_order");
  CREATE INDEX "case_studies_results_parent_id_idx" ON "case_studies_results" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_sector_idx" ON "case_studies" USING btree ("sector_id");
  CREATE INDEX "case_studies_image_idx" ON "case_studies" USING btree ("image_id");
  CREATE INDEX "case_studies_seo_seo_image_idx" ON "case_studies" USING btree ("seo_image_id");
  CREATE INDEX "case_studies_is_sample_idx" ON "case_studies" USING btree ("is_sample");
  CREATE UNIQUE INDEX "case_studies_seed_key_idx" ON "case_studies" USING btree ("seed_key");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "case_studies" USING btree ("_status");
  CREATE INDEX "case_studies_rels_order_idx" ON "case_studies_rels" USING btree ("order");
  CREATE INDEX "case_studies_rels_parent_idx" ON "case_studies_rels" USING btree ("parent_id");
  CREATE INDEX "case_studies_rels_path_idx" ON "case_studies_rels" USING btree ("path");
  CREATE INDEX "case_studies_rels_platforms_id_idx" ON "case_studies_rels" USING btree ("platforms_id");
  CREATE INDEX "case_studies_rels_services_id_idx" ON "case_studies_rels" USING btree ("services_id");
  CREATE INDEX "_case_studies_v_version_results_order_idx" ON "_case_studies_v_version_results" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_results_parent_id_idx" ON "_case_studies_v_version_results" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_parent_idx" ON "_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_sector_idx" ON "_case_studies_v" USING btree ("version_sector_id");
  CREATE INDEX "_case_studies_v_version_version_image_idx" ON "_case_studies_v" USING btree ("version_image_id");
  CREATE INDEX "_case_studies_v_version_seo_version_seo_image_idx" ON "_case_studies_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_case_studies_v_version_version_is_sample_idx" ON "_case_studies_v" USING btree ("version_is_sample");
  CREATE INDEX "_case_studies_v_version_version_seed_key_idx" ON "_case_studies_v" USING btree ("version_seed_key");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_rels_order_idx" ON "_case_studies_v_rels" USING btree ("order");
  CREATE INDEX "_case_studies_v_rels_parent_idx" ON "_case_studies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_rels_path_idx" ON "_case_studies_v_rels" USING btree ("path");
  CREATE INDEX "_case_studies_v_rels_platforms_id_idx" ON "_case_studies_v_rels" USING btree ("platforms_id");
  CREATE INDEX "_case_studies_v_rels_services_id_idx" ON "_case_studies_v_rels" USING btree ("services_id");
  CREATE INDEX "testimonials_sector_idx" ON "testimonials" USING btree ("sector_id");
  CREATE INDEX "testimonials_service_idx" ON "testimonials" USING btree ("service_id");
  CREATE INDEX "testimonials_is_sample_idx" ON "testimonials" USING btree ("is_sample");
  CREATE UNIQUE INDEX "testimonials_seed_key_idx" ON "testimonials" USING btree ("seed_key");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "testimonials__status_idx" ON "testimonials" USING btree ("_status");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_sector_idx" ON "_testimonials_v" USING btree ("version_sector_id");
  CREATE INDEX "_testimonials_v_version_version_service_idx" ON "_testimonials_v" USING btree ("version_service_id");
  CREATE INDEX "_testimonials_v_version_version_is_sample_idx" ON "_testimonials_v" USING btree ("version_is_sample");
  CREATE INDEX "_testimonials_v_version_version_seed_key_idx" ON "_testimonials_v" USING btree ("version_seed_key");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_version_version__status_idx" ON "_testimonials_v" USING btree ("version__status");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "_testimonials_v_latest_idx" ON "_testimonials_v" USING btree ("latest");
  CREATE INDEX "certifications_is_sample_idx" ON "certifications" USING btree ("is_sample");
  CREATE UNIQUE INDEX "certifications_seed_key_idx" ON "certifications" USING btree ("seed_key");
  CREATE INDEX "certifications_updated_at_idx" ON "certifications" USING btree ("updated_at");
  CREATE INDEX "certifications_created_at_idx" ON "certifications" USING btree ("created_at");
  CREATE INDEX "certifications__status_idx" ON "certifications" USING btree ("_status");
  CREATE INDEX "_certifications_v_parent_idx" ON "_certifications_v" USING btree ("parent_id");
  CREATE INDEX "_certifications_v_version_version_is_sample_idx" ON "_certifications_v" USING btree ("version_is_sample");
  CREATE INDEX "_certifications_v_version_version_seed_key_idx" ON "_certifications_v" USING btree ("version_seed_key");
  CREATE INDEX "_certifications_v_version_version_updated_at_idx" ON "_certifications_v" USING btree ("version_updated_at");
  CREATE INDEX "_certifications_v_version_version_created_at_idx" ON "_certifications_v" USING btree ("version_created_at");
  CREATE INDEX "_certifications_v_version_version__status_idx" ON "_certifications_v" USING btree ("version__status");
  CREATE INDEX "_certifications_v_created_at_idx" ON "_certifications_v" USING btree ("created_at");
  CREATE INDEX "_certifications_v_updated_at_idx" ON "_certifications_v" USING btree ("updated_at");
  CREATE INDEX "_certifications_v_latest_idx" ON "_certifications_v" USING btree ("latest");
  CREATE INDEX "roles_responsibilities_order_idx" ON "roles_responsibilities" USING btree ("_order");
  CREATE INDEX "roles_responsibilities_parent_id_idx" ON "roles_responsibilities" USING btree ("_parent_id");
  CREATE INDEX "roles_requirements_order_idx" ON "roles_requirements" USING btree ("_order");
  CREATE INDEX "roles_requirements_parent_id_idx" ON "roles_requirements" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "roles_slug_idx" ON "roles" USING btree ("slug");
  CREATE INDEX "roles_is_sample_idx" ON "roles" USING btree ("is_sample");
  CREATE UNIQUE INDEX "roles_seed_key_idx" ON "roles" USING btree ("seed_key");
  CREATE INDEX "roles_updated_at_idx" ON "roles" USING btree ("updated_at");
  CREATE INDEX "roles_created_at_idx" ON "roles" USING btree ("created_at");
  CREATE INDEX "roles__status_idx" ON "roles" USING btree ("_status");
  CREATE INDEX "_roles_v_version_responsibilities_order_idx" ON "_roles_v_version_responsibilities" USING btree ("_order");
  CREATE INDEX "_roles_v_version_responsibilities_parent_id_idx" ON "_roles_v_version_responsibilities" USING btree ("_parent_id");
  CREATE INDEX "_roles_v_version_requirements_order_idx" ON "_roles_v_version_requirements" USING btree ("_order");
  CREATE INDEX "_roles_v_version_requirements_parent_id_idx" ON "_roles_v_version_requirements" USING btree ("_parent_id");
  CREATE INDEX "_roles_v_parent_idx" ON "_roles_v" USING btree ("parent_id");
  CREATE INDEX "_roles_v_version_version_slug_idx" ON "_roles_v" USING btree ("version_slug");
  CREATE INDEX "_roles_v_version_version_is_sample_idx" ON "_roles_v" USING btree ("version_is_sample");
  CREATE INDEX "_roles_v_version_version_seed_key_idx" ON "_roles_v" USING btree ("version_seed_key");
  CREATE INDEX "_roles_v_version_version_updated_at_idx" ON "_roles_v" USING btree ("version_updated_at");
  CREATE INDEX "_roles_v_version_version_created_at_idx" ON "_roles_v" USING btree ("version_created_at");
  CREATE INDEX "_roles_v_version_version__status_idx" ON "_roles_v" USING btree ("version__status");
  CREATE INDEX "_roles_v_created_at_idx" ON "_roles_v" USING btree ("created_at");
  CREATE INDEX "_roles_v_updated_at_idx" ON "_roles_v" USING btree ("updated_at");
  CREATE INDEX "_roles_v_latest_idx" ON "_roles_v" USING btree ("latest");
  CREATE INDEX "private_files_updated_at_idx" ON "private_files" USING btree ("updated_at");
  CREATE INDEX "private_files_created_at_idx" ON "private_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "private_files_filename_idx" ON "private_files" USING btree ("filename");
  CREATE INDEX "form_submissions_type_idx" ON "form_submissions" USING btree ("type");
  CREATE INDEX "form_submissions_cv_idx" ON "form_submissions" USING btree ("cv_id");
  CREATE INDEX "form_submissions_role_idx" ON "form_submissions" USING btree ("role_id");
  CREATE INDEX "form_submissions_status_idx" ON "form_submissions" USING btree ("status");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "header_nav_order_idx" ON "header_nav" USING btree ("_order");
  CREATE INDEX "header_nav_parent_id_idx" ON "header_nav" USING btree ("_parent_id");
  CREATE INDEX "header_nav_mega_mega_featured_image_idx" ON "header_nav" USING btree ("mega_featured_image_id");
  CREATE INDEX "_header_v_version_nav_order_idx" ON "_header_v_version_nav" USING btree ("_order");
  CREATE INDEX "_header_v_version_nav_parent_id_idx" ON "_header_v_version_nav" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_nav_mega_mega_featured_image_idx" ON "_header_v_version_nav" USING btree ("mega_featured_image_id");
  CREATE INDEX "_header_v_created_at_idx" ON "_header_v" USING btree ("created_at");
  CREATE INDEX "_header_v_updated_at_idx" ON "_header_v" USING btree ("updated_at");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_columns_links_order_idx" ON "_footer_v_version_columns_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_links_parent_id_idx" ON "_footer_v_version_columns_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_columns_order_idx" ON "_footer_v_version_columns" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_parent_id_idx" ON "_footer_v_version_columns" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_legal_links_order_idx" ON "_footer_v_version_legal_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_legal_links_parent_id_idx" ON "_footer_v_version_legal_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "fact_sheet_registered_office_value_order_idx" ON "fact_sheet_registered_office_value" USING btree ("_order");
  CREATE INDEX "fact_sheet_registered_office_value_parent_id_idx" ON "fact_sheet_registered_office_value" USING btree ("_parent_id");
  CREATE INDEX "fact_sheet_partner_designations_value_order_idx" ON "fact_sheet_partner_designations_value" USING btree ("_order");
  CREATE INDEX "fact_sheet_partner_designations_value_parent_id_idx" ON "fact_sheet_partner_designations_value" USING btree ("_parent_id");
  CREATE INDEX "fact_sheet_socials_value_order_idx" ON "fact_sheet_socials_value" USING btree ("_order");
  CREATE INDEX "fact_sheet_socials_value_parent_id_idx" ON "fact_sheet_socials_value" USING btree ("_parent_id");
  CREATE INDEX "fact_sheet_milestones_value_order_idx" ON "fact_sheet_milestones_value" USING btree ("_order");
  CREATE INDEX "fact_sheet_milestones_value_parent_id_idx" ON "fact_sheet_milestones_value" USING btree ("_parent_id");
  CREATE INDEX "fact_sheet_trading_address_value_order_idx" ON "fact_sheet_trading_address_value" USING btree ("_order");
  CREATE INDEX "fact_sheet_trading_address_value_parent_id_idx" ON "fact_sheet_trading_address_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_version_registered_office_value_order_idx" ON "_fact_sheet_v_version_registered_office_value" USING btree ("_order");
  CREATE INDEX "_fact_sheet_v_version_registered_office_value_parent_id_idx" ON "_fact_sheet_v_version_registered_office_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_version_partner_designations_value_order_idx" ON "_fact_sheet_v_version_partner_designations_value" USING btree ("_order");
  CREATE INDEX "_fact_sheet_v_version_partner_designations_value_parent_id_idx" ON "_fact_sheet_v_version_partner_designations_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_version_socials_value_order_idx" ON "_fact_sheet_v_version_socials_value" USING btree ("_order");
  CREATE INDEX "_fact_sheet_v_version_socials_value_parent_id_idx" ON "_fact_sheet_v_version_socials_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_version_milestones_value_order_idx" ON "_fact_sheet_v_version_milestones_value" USING btree ("_order");
  CREATE INDEX "_fact_sheet_v_version_milestones_value_parent_id_idx" ON "_fact_sheet_v_version_milestones_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_version_trading_address_value_order_idx" ON "_fact_sheet_v_version_trading_address_value" USING btree ("_order");
  CREATE INDEX "_fact_sheet_v_version_trading_address_value_parent_id_idx" ON "_fact_sheet_v_version_trading_address_value" USING btree ("_parent_id");
  CREATE INDEX "_fact_sheet_v_created_at_idx" ON "_fact_sheet_v" USING btree ("created_at");
  CREATE INDEX "_fact_sheet_v_updated_at_idx" ON "_fact_sheet_v" USING btree ("updated_at");
  CREATE INDEX "how_we_work_steps_order_idx" ON "how_we_work_steps" USING btree ("_order");
  CREATE INDEX "how_we_work_steps_parent_id_idx" ON "how_we_work_steps" USING btree ("_parent_id");
  CREATE INDEX "how_we_work_add_ons_order_idx" ON "how_we_work_add_ons" USING btree ("_order");
  CREATE INDEX "how_we_work_add_ons_parent_id_idx" ON "how_we_work_add_ons" USING btree ("_parent_id");
  CREATE INDEX "how_we_work_working_with_us_order_idx" ON "how_we_work_working_with_us" USING btree ("_order");
  CREATE INDEX "how_we_work_working_with_us_parent_id_idx" ON "how_we_work_working_with_us" USING btree ("_parent_id");
  CREATE INDEX "_how_we_work_v_version_steps_order_idx" ON "_how_we_work_v_version_steps" USING btree ("_order");
  CREATE INDEX "_how_we_work_v_version_steps_parent_id_idx" ON "_how_we_work_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_how_we_work_v_version_add_ons_order_idx" ON "_how_we_work_v_version_add_ons" USING btree ("_order");
  CREATE INDEX "_how_we_work_v_version_add_ons_parent_id_idx" ON "_how_we_work_v_version_add_ons" USING btree ("_parent_id");
  CREATE INDEX "_how_we_work_v_version_working_with_us_order_idx" ON "_how_we_work_v_version_working_with_us" USING btree ("_order");
  CREATE INDEX "_how_we_work_v_version_working_with_us_parent_id_idx" ON "_how_we_work_v_version_working_with_us" USING btree ("_parent_id");
  CREATE INDEX "_how_we_work_v_created_at_idx" ON "_how_we_work_v" USING btree ("created_at");
  CREATE INDEX "_how_we_work_v_updated_at_idx" ON "_how_we_work_v" USING btree ("updated_at");
  CREATE INDEX "_switches_v_created_at_idx" ON "_switches_v" USING btree ("created_at");
  CREATE INDEX "_switches_v_updated_at_idx" ON "_switches_v" USING btree ("updated_at");
  CREATE INDEX "seo_defaults_share_card_share_card_image_idx" ON "seo_defaults" USING btree ("share_card_image_id");
  CREATE INDEX "_seo_defaults_v_version_share_card_version_share_card_im_idx" ON "_seo_defaults_v" USING btree ("version_share_card_image_id");
  CREATE INDEX "_seo_defaults_v_created_at_idx" ON "_seo_defaults_v" USING btree ("created_at");
  CREATE INDEX "_seo_defaults_v_updated_at_idx" ON "_seo_defaults_v" USING btree ("updated_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_problems_fk" FOREIGN KEY ("problems_id") REFERENCES "public"."problems"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_topics_fk" FOREIGN KEY ("topics_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sessions_fk" FOREIGN KEY ("sessions_id") REFERENCES "public"."sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_bookings_fk" FOREIGN KEY ("bookings_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_waitlist_fk" FOREIGN KEY ("waitlist_id") REFERENCES "public"."waitlist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_support_tiers_fk" FOREIGN KEY ("support_tiers_id") REFERENCES "public"."support_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_webhook_events_fk" FOREIGN KEY ("webhook_events_id") REFERENCES "public"."webhook_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certifications_fk" FOREIGN KEY ("certifications_id") REFERENCES "public"."certifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_roles_fk" FOREIGN KEY ("roles_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_private_files_fk" FOREIGN KEY ("private_files_id") REFERENCES "public"."private_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_platforms_id_idx" ON "payload_locked_documents_rels" USING btree ("platforms_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_problems_id_idx" ON "payload_locked_documents_rels" USING btree ("problems_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_topics_id_idx" ON "payload_locked_documents_rels" USING btree ("topics_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_courses_id_idx" ON "payload_locked_documents_rels" USING btree ("courses_id");
  CREATE INDEX "payload_locked_documents_rels_sessions_id_idx" ON "payload_locked_documents_rels" USING btree ("sessions_id");
  CREATE INDEX "payload_locked_documents_rels_bookings_id_idx" ON "payload_locked_documents_rels" USING btree ("bookings_id");
  CREATE INDEX "payload_locked_documents_rels_waitlist_id_idx" ON "payload_locked_documents_rels" USING btree ("waitlist_id");
  CREATE INDEX "payload_locked_documents_rels_support_tiers_id_idx" ON "payload_locked_documents_rels" USING btree ("support_tiers_id");
  CREATE INDEX "payload_locked_documents_rels_webhook_events_id_idx" ON "payload_locked_documents_rels" USING btree ("webhook_events_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_certifications_id_idx" ON "payload_locked_documents_rels" USING btree ("certifications_id");
  CREATE INDEX "payload_locked_documents_rels_roles_id_idx" ON "payload_locked_documents_rels" USING btree ("roles_id");
  CREATE INDEX "payload_locked_documents_rels_private_files_id_idx" ON "payload_locked_documents_rels" USING btree ("private_files_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_is_this_you" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_deliverables" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_delivery_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_engagement_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_needs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_is_this_you" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_deliverables" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_delivery_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_engagement_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "platforms_uses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "platforms_what_we_do" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "platforms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "platforms_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "platforms_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_version_uses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_version_what_we_do" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "industries_challenges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "industries_scenarios" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "industries_compliance" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "industries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "industries_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_industries_v_version_challenges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_industries_v_version_scenarios" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_industries_v_version_compliance" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_industries_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_industries_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "problems_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faqs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faqs_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "topics" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_topics_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_proof_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_family_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_problem_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_service_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_platform_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_industry_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_proof_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_upcoming_sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_facts_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_facts_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_team_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_certifications_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_form_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_collection_index" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tiers_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_proof_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_family_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_problem_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_service_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_platform_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_industry_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_proof_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_upcoming_sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_latest_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_facts_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_facts_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_team_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_certifications_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_form_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_collection_index" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tiers_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_who_for" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_outcomes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_outline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_outline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_prerequisites" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "courses_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_who_for" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_outcomes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_outline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_outline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_prerequisites" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sessions_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bookings_attendees" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bookings_refunds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bookings_emails_sent" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bookings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bookings_v_version_attendees" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bookings_v_version_refunds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bookings_v_version_emails_sent" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bookings_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "waitlist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "support_tiers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_support_tiers_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "webhook_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_members_v_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_studies_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_version_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_case_studies_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "certifications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_certifications_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "roles_responsibilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "roles_requirements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "roles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_roles_v_version_responsibilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_roles_v_version_requirements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_roles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "private_files" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_submissions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet_registered_office_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet_partner_designations_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet_socials_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet_milestones_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet_trading_address_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "fact_sheet" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v_version_registered_office_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v_version_partner_designations_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v_version_socials_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v_version_milestones_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v_version_trading_address_value" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_fact_sheet_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "how_we_work_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "how_we_work_add_ons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "how_we_work_working_with_us" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "how_we_work" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_how_we_work_v_version_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_how_we_work_v_version_add_ons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_how_we_work_v_version_working_with_us" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_how_we_work_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "switches" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_switches_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "seo_defaults" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_seo_defaults_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_needs" CASCADE;
  DROP TABLE "services_is_this_you" CASCADE;
  DROP TABLE "services_deliverables" CASCADE;
  DROP TABLE "services_delivery_steps" CASCADE;
  DROP TABLE "services_engagement_options" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_needs" CASCADE;
  DROP TABLE "_services_v_version_is_this_you" CASCADE;
  DROP TABLE "_services_v_version_deliverables" CASCADE;
  DROP TABLE "_services_v_version_delivery_steps" CASCADE;
  DROP TABLE "_services_v_version_engagement_options" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_texts" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "platforms_uses" CASCADE;
  DROP TABLE "platforms_what_we_do" CASCADE;
  DROP TABLE "platforms" CASCADE;
  DROP TABLE "platforms_texts" CASCADE;
  DROP TABLE "platforms_rels" CASCADE;
  DROP TABLE "_platforms_v_version_uses" CASCADE;
  DROP TABLE "_platforms_v_version_what_we_do" CASCADE;
  DROP TABLE "_platforms_v" CASCADE;
  DROP TABLE "_platforms_v_texts" CASCADE;
  DROP TABLE "_platforms_v_rels" CASCADE;
  DROP TABLE "industries_challenges" CASCADE;
  DROP TABLE "industries_scenarios" CASCADE;
  DROP TABLE "industries_compliance" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "industries_rels" CASCADE;
  DROP TABLE "_industries_v_version_challenges" CASCADE;
  DROP TABLE "_industries_v_version_scenarios" CASCADE;
  DROP TABLE "_industries_v_version_compliance" CASCADE;
  DROP TABLE "_industries_v" CASCADE;
  DROP TABLE "_industries_v_rels" CASCADE;
  DROP TABLE "problems" CASCADE;
  DROP TABLE "problems_rels" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_texts" CASCADE;
  DROP TABLE "_faqs_v" CASCADE;
  DROP TABLE "_faqs_v_texts" CASCADE;
  DROP TABLE "topics" CASCADE;
  DROP TABLE "_topics_v" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_rels" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "_articles_v_rels" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_proof_strip" CASCADE;
  DROP TABLE "pages_blocks_family_cards" CASCADE;
  DROP TABLE "pages_blocks_problem_rows" CASCADE;
  DROP TABLE "pages_blocks_service_accordion" CASCADE;
  DROP TABLE "pages_blocks_process_steps" CASCADE;
  DROP TABLE "pages_blocks_platform_row" CASCADE;
  DROP TABLE "pages_blocks_industry_rail" CASCADE;
  DROP TABLE "pages_blocks_proof_band" CASCADE;
  DROP TABLE "pages_blocks_upcoming_sessions" CASCADE;
  DROP TABLE "pages_blocks_latest_articles" CASCADE;
  DROP TABLE "pages_blocks_cta_band" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_media_text" CASCADE;
  DROP TABLE "pages_blocks_facts_grid_items" CASCADE;
  DROP TABLE "pages_blocks_facts_grid" CASCADE;
  DROP TABLE "pages_blocks_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_team_grid" CASCADE;
  DROP TABLE "pages_blocks_certifications_strip" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_map" CASCADE;
  DROP TABLE "pages_blocks_form_embed" CASCADE;
  DROP TABLE "pages_blocks_collection_index" CASCADE;
  DROP TABLE "pages_blocks_tiers_table" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_proof_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_family_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_problem_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_service_accordion" CASCADE;
  DROP TABLE "_pages_v_blocks_process_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_platform_row" CASCADE;
  DROP TABLE "_pages_v_blocks_industry_rail" CASCADE;
  DROP TABLE "_pages_v_blocks_proof_band" CASCADE;
  DROP TABLE "_pages_v_blocks_upcoming_sessions" CASCADE;
  DROP TABLE "_pages_v_blocks_latest_articles" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_band" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_media_text" CASCADE;
  DROP TABLE "_pages_v_blocks_facts_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_facts_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_items" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_team_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_certifications_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_map" CASCADE;
  DROP TABLE "_pages_v_blocks_form_embed" CASCADE;
  DROP TABLE "_pages_v_blocks_collection_index" CASCADE;
  DROP TABLE "_pages_v_blocks_tiers_table" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "courses_who_for" CASCADE;
  DROP TABLE "courses_outcomes" CASCADE;
  DROP TABLE "courses_outline_items" CASCADE;
  DROP TABLE "courses_outline" CASCADE;
  DROP TABLE "courses_prerequisites" CASCADE;
  DROP TABLE "courses_included" CASCADE;
  DROP TABLE "courses" CASCADE;
  DROP TABLE "courses_rels" CASCADE;
  DROP TABLE "_courses_v_version_who_for" CASCADE;
  DROP TABLE "_courses_v_version_outcomes" CASCADE;
  DROP TABLE "_courses_v_version_outline_items" CASCADE;
  DROP TABLE "_courses_v_version_outline" CASCADE;
  DROP TABLE "_courses_v_version_prerequisites" CASCADE;
  DROP TABLE "_courses_v_version_included" CASCADE;
  DROP TABLE "_courses_v" CASCADE;
  DROP TABLE "_courses_v_rels" CASCADE;
  DROP TABLE "sessions" CASCADE;
  DROP TABLE "_sessions_v" CASCADE;
  DROP TABLE "bookings_attendees" CASCADE;
  DROP TABLE "bookings_refunds" CASCADE;
  DROP TABLE "bookings_emails_sent" CASCADE;
  DROP TABLE "bookings" CASCADE;
  DROP TABLE "_bookings_v_version_attendees" CASCADE;
  DROP TABLE "_bookings_v_version_refunds" CASCADE;
  DROP TABLE "_bookings_v_version_emails_sent" CASCADE;
  DROP TABLE "_bookings_v" CASCADE;
  DROP TABLE "waitlist" CASCADE;
  DROP TABLE "support_tiers" CASCADE;
  DROP TABLE "_support_tiers_v" CASCADE;
  DROP TABLE "webhook_events" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "team_members_texts" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "_team_members_v_texts" CASCADE;
  DROP TABLE "case_studies_results" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "case_studies_rels" CASCADE;
  DROP TABLE "_case_studies_v_version_results" CASCADE;
  DROP TABLE "_case_studies_v" CASCADE;
  DROP TABLE "_case_studies_v_rels" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "certifications" CASCADE;
  DROP TABLE "_certifications_v" CASCADE;
  DROP TABLE "roles_responsibilities" CASCADE;
  DROP TABLE "roles_requirements" CASCADE;
  DROP TABLE "roles" CASCADE;
  DROP TABLE "_roles_v_version_responsibilities" CASCADE;
  DROP TABLE "_roles_v_version_requirements" CASCADE;
  DROP TABLE "_roles_v" CASCADE;
  DROP TABLE "private_files" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "header_nav" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "_header_v_version_nav" CASCADE;
  DROP TABLE "_header_v" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "_footer_v_version_columns_links" CASCADE;
  DROP TABLE "_footer_v_version_columns" CASCADE;
  DROP TABLE "_footer_v_version_legal_links" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "fact_sheet_registered_office_value" CASCADE;
  DROP TABLE "fact_sheet_partner_designations_value" CASCADE;
  DROP TABLE "fact_sheet_socials_value" CASCADE;
  DROP TABLE "fact_sheet_milestones_value" CASCADE;
  DROP TABLE "fact_sheet_trading_address_value" CASCADE;
  DROP TABLE "fact_sheet" CASCADE;
  DROP TABLE "_fact_sheet_v_version_registered_office_value" CASCADE;
  DROP TABLE "_fact_sheet_v_version_partner_designations_value" CASCADE;
  DROP TABLE "_fact_sheet_v_version_socials_value" CASCADE;
  DROP TABLE "_fact_sheet_v_version_milestones_value" CASCADE;
  DROP TABLE "_fact_sheet_v_version_trading_address_value" CASCADE;
  DROP TABLE "_fact_sheet_v" CASCADE;
  DROP TABLE "how_we_work_steps" CASCADE;
  DROP TABLE "how_we_work_add_ons" CASCADE;
  DROP TABLE "how_we_work_working_with_us" CASCADE;
  DROP TABLE "how_we_work" CASCADE;
  DROP TABLE "_how_we_work_v_version_steps" CASCADE;
  DROP TABLE "_how_we_work_v_version_add_ons" CASCADE;
  DROP TABLE "_how_we_work_v_version_working_with_us" CASCADE;
  DROP TABLE "_how_we_work_v" CASCADE;
  DROP TABLE "switches" CASCADE;
  DROP TABLE "_switches_v" CASCADE;
  DROP TABLE "seo_defaults" CASCADE;
  DROP TABLE "_seo_defaults_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_platforms_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_industries_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_problems_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_faqs_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_topics_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_articles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_courses_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_sessions_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_bookings_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_waitlist_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_support_tiers_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_webhook_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_team_members_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_case_studies_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testimonials_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_certifications_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_roles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_private_files_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_form_submissions_fk";
  
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_platforms_id_idx";
  DROP INDEX "payload_locked_documents_rels_industries_id_idx";
  DROP INDEX "payload_locked_documents_rels_problems_id_idx";
  DROP INDEX "payload_locked_documents_rels_faqs_id_idx";
  DROP INDEX "payload_locked_documents_rels_topics_id_idx";
  DROP INDEX "payload_locked_documents_rels_articles_id_idx";
  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_courses_id_idx";
  DROP INDEX "payload_locked_documents_rels_sessions_id_idx";
  DROP INDEX "payload_locked_documents_rels_bookings_id_idx";
  DROP INDEX "payload_locked_documents_rels_waitlist_id_idx";
  DROP INDEX "payload_locked_documents_rels_support_tiers_id_idx";
  DROP INDEX "payload_locked_documents_rels_webhook_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_team_members_id_idx";
  DROP INDEX "payload_locked_documents_rels_case_studies_id_idx";
  DROP INDEX "payload_locked_documents_rels_testimonials_id_idx";
  DROP INDEX "payload_locked_documents_rels_certifications_id_idx";
  DROP INDEX "payload_locked_documents_rels_roles_id_idx";
  DROP INDEX "payload_locked_documents_rels_private_files_id_idx";
  DROP INDEX "payload_locked_documents_rels_form_submissions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "platforms_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "industries_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "problems_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faqs_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "topics_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "articles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "courses_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "sessions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "bookings_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "waitlist_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "support_tiers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "webhook_events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "team_members_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "case_studies_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "certifications_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "roles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "private_files_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "form_submissions_id";
  DROP TYPE "public"."enum_services_needs";
  DROP TYPE "public"."enum_services_group";
  DROP TYPE "public"."enum_services_provenance_origin";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_needs";
  DROP TYPE "public"."enum__services_v_version_group";
  DROP TYPE "public"."enum__services_v_version_provenance_origin";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_platforms_what_we_do_verb";
  DROP TYPE "public"."enum_platforms_family";
  DROP TYPE "public"."enum_platforms_provenance_origin";
  DROP TYPE "public"."enum_platforms_status";
  DROP TYPE "public"."enum__platforms_v_version_what_we_do_verb";
  DROP TYPE "public"."enum__platforms_v_version_family";
  DROP TYPE "public"."enum__platforms_v_version_provenance_origin";
  DROP TYPE "public"."enum__platforms_v_version_status";
  DROP TYPE "public"."enum_industries_group";
  DROP TYPE "public"."enum_industries_provenance_origin";
  DROP TYPE "public"."enum_industries_status";
  DROP TYPE "public"."enum__industries_v_version_group";
  DROP TYPE "public"."enum__industries_v_version_provenance_origin";
  DROP TYPE "public"."enum__industries_v_version_status";
  DROP TYPE "public"."enum_problems_provenance_origin";
  DROP TYPE "public"."enum_faqs_provenance_origin";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum__faqs_v_version_provenance_origin";
  DROP TYPE "public"."enum__faqs_v_version_status";
  DROP TYPE "public"."enum_articles_provenance_origin";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_provenance_origin";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_rich_text_variant";
  DROP TYPE "public"."enum_pages_blocks_media_text_image_side";
  DROP TYPE "public"."enum_pages_blocks_form_embed_form";
  DROP TYPE "public"."enum_pages_blocks_collection_index_collection";
  DROP TYPE "public"."enum_pages_provenance_origin";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_variant";
  DROP TYPE "public"."enum__pages_v_blocks_media_text_image_side";
  DROP TYPE "public"."enum__pages_v_blocks_form_embed_form";
  DROP TYPE "public"."enum__pages_v_blocks_collection_index_collection";
  DROP TYPE "public"."enum__pages_v_version_provenance_origin";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_courses_topic";
  DROP TYPE "public"."enum_courses_level";
  DROP TYPE "public"."enum_courses_format";
  DROP TYPE "public"."enum_courses_provenance_origin";
  DROP TYPE "public"."enum_courses_status";
  DROP TYPE "public"."enum__courses_v_version_topic";
  DROP TYPE "public"."enum__courses_v_version_level";
  DROP TYPE "public"."enum__courses_v_version_format";
  DROP TYPE "public"."enum__courses_v_version_provenance_origin";
  DROP TYPE "public"."enum__courses_v_version_status";
  DROP TYPE "public"."enum_sessions_startsat_tz";
  DROP TYPE "public"."enum_sessions_endsat_tz";
  DROP TYPE "public"."enum_sessions_status";
  DROP TYPE "public"."enum__sessions_v_version_startsat_tz";
  DROP TYPE "public"."enum__sessions_v_version_endsat_tz";
  DROP TYPE "public"."enum__sessions_v_version_status";
  DROP TYPE "public"."enum_bookings_status";
  DROP TYPE "public"."enum__bookings_v_version_status";
  DROP TYPE "public"."enum_waitlist_status";
  DROP TYPE "public"."enum_support_tiers_provenance_origin";
  DROP TYPE "public"."enum_support_tiers_status";
  DROP TYPE "public"."enum__support_tiers_v_version_provenance_origin";
  DROP TYPE "public"."enum__support_tiers_v_version_status";
  DROP TYPE "public"."enum_team_members_provenance_origin";
  DROP TYPE "public"."enum_team_members_status";
  DROP TYPE "public"."enum__team_members_v_version_provenance_origin";
  DROP TYPE "public"."enum__team_members_v_version_status";
  DROP TYPE "public"."enum_case_studies_provenance_origin";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum__case_studies_v_version_provenance_origin";
  DROP TYPE "public"."enum__case_studies_v_version_status";
  DROP TYPE "public"."enum_testimonials_provenance_origin";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_provenance_origin";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum_certifications_kind";
  DROP TYPE "public"."enum_certifications_provenance_origin";
  DROP TYPE "public"."enum_certifications_status";
  DROP TYPE "public"."enum__certifications_v_version_kind";
  DROP TYPE "public"."enum__certifications_v_version_provenance_origin";
  DROP TYPE "public"."enum__certifications_v_version_status";
  DROP TYPE "public"."enum_roles_vacancy_status";
  DROP TYPE "public"."enum_roles_provenance_origin";
  DROP TYPE "public"."enum_roles_status";
  DROP TYPE "public"."enum__roles_v_version_provenance_origin";
  DROP TYPE "public"."enum__roles_v_version_status";
  DROP TYPE "public"."enum_form_submissions_type";
  DROP TYPE "public"."enum_form_submissions_status";
  DROP TYPE "public"."enum_header_nav_mega_kind";
  DROP TYPE "public"."enum_header_nav_mega_featured_mode";
  DROP TYPE "public"."enum__header_v_version_nav_mega_kind";
  DROP TYPE "public"."enum__header_v_version_nav_mega_featured_mode";
  DROP TYPE "public"."enum_footer_columns_source";
  DROP TYPE "public"."enum__footer_v_version_columns_source";
  DROP TYPE "public"."enum_switches_forms_newsletter_mode";
  DROP TYPE "public"."enum__switches_v_version_forms_newsletter_mode";`)
}
