import * as migration_20261204_125559_localize_publication_cover from './20261204_125559_localize_publication_cover';

export const migrations = [
  {
    up: migration_20261204_125559_localize_publication_cover.up,
    down: migration_20261204_125559_localize_publication_cover.down,
    name: '20261204_125559_localize_publication_cover'
  },
];
