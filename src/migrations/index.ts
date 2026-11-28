import * as migration_20261128_194150_initial from './20261128_194150_initial';
import * as migration_20261128_211053_phase2_schema from './20261128_211053_phase2_schema';

export const migrations = [
  {
    up: migration_20261128_194150_initial.up,
    down: migration_20261128_194150_initial.down,
    name: '20261128_194150_initial',
  },
  {
    up: migration_20261128_211053_phase2_schema.up,
    down: migration_20261128_211053_phase2_schema.down,
    name: '20261128_211053_phase2_schema'
  },
];
