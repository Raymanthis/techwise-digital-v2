import * as migration_20261128_194150_initial from './20261128_194150_initial';
import * as migration_20261128_211053_phase2_schema from './20261128_211053_phase2_schema';
import * as migration_20261128_221936_home_block_fields from './20261128_221936_home_block_fields';
import * as migration_20261128_233039_block_eyebrows from './20261128_233039_block_eyebrows';
import * as migration_20261128_233127_site_copy from './20261128_233127_site_copy';
import * as migration_20261129_224018_enquiry_form from './20261129_224018_enquiry_form';
import * as migration_20261130_043620_pattern_kit from './20261130_043620_pattern_kit';
import * as migration_20261208_220135_bunny_media_prefix from './20261208_220135_bunny_media_prefix';
import * as migration_20261208_225106_site_copy_company_pages from './20261208_225106_site_copy_company_pages';

export const migrations = [
  {
    up: migration_20261128_194150_initial.up,
    down: migration_20261128_194150_initial.down,
    name: '20261128_194150_initial',
  },
  {
    up: migration_20261128_211053_phase2_schema.up,
    down: migration_20261128_211053_phase2_schema.down,
    name: '20261128_211053_phase2_schema',
  },
  {
    up: migration_20261128_221936_home_block_fields.up,
    down: migration_20261128_221936_home_block_fields.down,
    name: '20261128_221936_home_block_fields',
  },
  {
    up: migration_20261128_233039_block_eyebrows.up,
    down: migration_20261128_233039_block_eyebrows.down,
    name: '20261128_233039_block_eyebrows',
  },
  {
    up: migration_20261128_233127_site_copy.up,
    down: migration_20261128_233127_site_copy.down,
    name: '20261128_233127_site_copy',
  },
  {
    up: migration_20261129_224018_enquiry_form.up,
    down: migration_20261129_224018_enquiry_form.down,
    name: '20261129_224018_enquiry_form',
  },
  {
    up: migration_20261130_043620_pattern_kit.up,
    down: migration_20261130_043620_pattern_kit.down,
    name: '20261130_043620_pattern_kit',
  },
  {
    up: migration_20261208_220135_bunny_media_prefix.up,
    down: migration_20261208_220135_bunny_media_prefix.down,
    name: '20261208_220135_bunny_media_prefix',
  },
  {
    up: migration_20261208_225106_site_copy_company_pages.up,
    down: migration_20261208_225106_site_copy_company_pages.down,
    name: '20261208_225106_site_copy_company_pages'
  },
];
