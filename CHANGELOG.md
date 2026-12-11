# Changelog

## [1.14.0](https://github.com/ch-sagw/sagw/compare/v1.13.1...v1.14.0) (2026-12-11)


### Documentation

* add infrastructure diagrams ([cf82ef7](https://github.com/ch-sagw/sagw/commit/cf82ef7c402b95d731da6761d3c8e431af2f1497))
* update infrastructure graphs ([fe3d761](https://github.com/ch-sagw/sagw/commit/fe3d76147cf22449712bb4b619a29345b56d45c7))
* update infrastructure graphs ([f6793a5](https://github.com/ch-sagw/sagw/commit/f6793a5aceb857dda8b8a555f119dd9a498abdb8))
* update infrastructure images ([df62fcf](https://github.com/ch-sagw/sagw/commit/df62fcffd2fedd8c3a5b71339eb99209c8dcf900))


### Features

* add past/upcoming filter and status column to events list ([#1403](https://github.com/ch-sagw/sagw/issues/1403)) ([a2d0c07](https://github.com/ch-sagw/sagw/commit/a2d0c07884a36e9d7fa29030761ab4d19e96ccf4))
* allow image-block on event detail pages ([#1408](https://github.com/ch-sagw/sagw/issues/1408)) ([79d47f6](https://github.com/ch-sagw/sagw/commit/79d47f6e80d52431b5a6fef33503b6101327a5e3))
* improve footer-nav items, show level-1 if at least one level-2 is present ([86ee191](https://github.com/ch-sagw/sagw/commit/86ee191a6611c276b21199e48ce36428c51a7e91))
* localize publication image, implement payload db migrations ([df62fcf](https://github.com/ch-sagw/sagw/commit/df62fcffd2fedd8c3a5b71339eb99209c8dcf900))


### Bug Fixes

* keep ampersand in rte fields after saving, add test ([#1400](https://github.com/ch-sagw/sagw/issues/1400)) ([342fe91](https://github.com/ch-sagw/sagw/commit/342fe91195735a2fcc0f1cee7bb940a654c8df98))

## [1.13.1](https://github.com/ch-sagw/sagw/compare/v1.13.0...v1.13.1) (2026-12-05)


### Chore

* add fixture images ([df9e9e8](https://github.com/ch-sagw/sagw/commit/df9e9e8a5407b2b7683c417190060e665d05f5e1))


### Test

* fix tests by readding missing image in local blob-store ([cd081a7](https://github.com/ch-sagw/sagw/commit/cd081a7d7d70c074b14d56812fe3d55b442a4d6d))
* updates screenshots ([79675bc](https://github.com/ch-sagw/sagw/commit/79675bcabd9037aa94d039b65bb85e34c08c6e01))

## [1.13.0](https://github.com/ch-sagw/sagw/compare/v1.12.0...v1.13.0) (2026-12-03)


### Chore

* **deps-dev:** bump the development-dependencies group with 7 updates ([#1396](https://github.com/ch-sagw/sagw/issues/1396)) ([ce173dc](https://github.com/ch-sagw/sagw/commit/ce173dc8d0d0aa73c056377695500dd0ef1333a0))
* **deps:** bump the production-dependencies group with 2 updates ([#1395](https://github.com/ch-sagw/sagw/issues/1395)) ([c7606f9](https://github.com/ch-sagw/sagw/commit/c7606f95be29f23b4fde8dcf6470cdebc77a885d))


### CI

* run assets-clenaup on test once a month ([45c4b6f](https://github.com/ch-sagw/sagw/commit/45c4b6fcb113e9f489f70406dcb6ee40f5ca04b3))


### Features

* maintenance/security updates for dependencies ([c3d6849](https://github.com/ch-sagw/sagw/commit/c3d684977f2b39c74eecffb5241f51aa41b7a72c))
* set minAgeDays for non-prod to 21 days ([45c4b6f](https://github.com/ch-sagw/sagw/commit/45c4b6fcb113e9f489f70406dcb6ee40f5ca04b3))


### Bug Fixes

* do not render divider if metanav and langnav are missing, add stories & tests ([b0f7bf8](https://github.com/ch-sagw/sagw/commit/b0f7bf84909ec97ad11bab7cf5898f5f5e9f118d))
* generate legal page slugs in beforeRead hook to fix footer links, add tests ([#1397](https://github.com/ch-sagw/sagw/issues/1397)) ([69fae57](https://github.com/ch-sagw/sagw/commit/69fae57ee5c5aaeb1aee37c266896f9a54b29a0b))
* make sure ul is not rendered if no filter is rendered, add tests and stories ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))
* render filter only if there are more entries than the default op… ([#1376](https://github.com/ch-sagw/sagw/issues/1376)) ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))
* render filter only if there are more entries than the default option ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))
* render language navigation only when there are multiple language… ([#1380](https://github.com/ch-sagw/sagw/issues/1380)) ([b0f7bf8](https://github.com/ch-sagw/sagw/commit/b0f7bf84909ec97ad11bab7cf5898f5f5e9f118d))
* render language navigation only when there are multiple languages available ([b0f7bf8](https://github.com/ch-sagw/sagw/commit/b0f7bf84909ec97ad11bab7cf5898f5f5e9f118d))


### Style

* fixing accordion item text decoration color ([dd0f1a4](https://github.com/ch-sagw/sagw/commit/dd0f1a420756dec96d2eb97d51e080e496343774))
* fixing accordion item text decoration color ([#1378](https://github.com/ch-sagw/sagw/issues/1378)) ([dd0f1a4](https://github.com/ch-sagw/sagw/commit/dd0f1a420756dec96d2eb97d51e080e496343774))
* overwrite select color in option for edge ([#1383](https://github.com/ch-sagw/sagw/issues/1383)) ([f381f84](https://github.com/ch-sagw/sagw/commit/f381f8411e351671819efe2aa6cb6313a36d0e04))


### Test

* fix a11y scan issues in firefox ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))
* fixing page-vrt.be publications overview test ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))
* increase local workers ([46ae782](https://github.com/ch-sagw/sagw/commit/46ae782ee494e5225f54829af91f1f018087ee79))

## [1.12.0](https://github.com/ch-sagw/sagw/compare/v1.11.0...v1.12.0) (2026-11-20)


### Features

* manually update payload, fix user access rules ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))
* update node and all dependencies ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))
* update node and all dependencies ([#1379](https://github.com/ch-sagw/sagw/issues/1379)) ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))


### Bug Fixes

* adhere to new blog file structure with folders ([#1384](https://github.com/ch-sagw/sagw/issues/1384)) ([86d20e5](https://github.com/ch-sagw/sagw/commit/86d20e556b4f247df319788bfa75078aae9a33c2))


### Test

* disable obsolete rule ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))
* regenerate screenshots ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))
* update be-screenshots ([638b838](https://github.com/ch-sagw/sagw/commit/638b8383127baad2b876156d30edb16abf8a1e03))

## [1.11.0](https://github.com/ch-sagw/sagw/compare/v1.10.1...v1.11.0) (2026-11-10)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 7 updates ([#1343](https://github.com/ch-sagw/sagw/issues/1343)) ([92c5077](https://github.com/ch-sagw/sagw/commit/92c5077225960b530c4185df0b338853fddca103))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#1346](https://github.com/ch-sagw/sagw/issues/1346)) ([338e0de](https://github.com/ch-sagw/sagw/commit/338e0de99c30379290ecb792e493180c98c1f9e8))
* **deps:** bump fast-copy from 3.0.2 to 3.1.0 ([#1340](https://github.com/ch-sagw/sagw/issues/1340)) ([9b5f821](https://github.com/ch-sagw/sagw/commit/9b5f821f9cf380e2a577d0b0d5147b49cbc10bac))
* **deps:** bump postcss-selector-parser from 7.1.5 to 7.1.6 ([#1341](https://github.com/ch-sagw/sagw/issues/1341)) ([e09aa2e](https://github.com/ch-sagw/sagw/commit/e09aa2e0dfed9af8355cf72354987739faa354ea))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#1344](https://github.com/ch-sagw/sagw/issues/1344)) ([8488936](https://github.com/ch-sagw/sagw/commit/84889365b271505d13a0f1a5c2080d418021c2b9))
* **deps:** bump the production-dependencies group across 1 directory with 3 updates ([#1342](https://github.com/ch-sagw/sagw/issues/1342)) ([c8d80cb](https://github.com/ch-sagw/sagw/commit/c8d80cb30ac198cf43078d7928285c98b4454816))
* **deps:** bump the production-dependencies group across 1 directory with 3 updates ([#1345](https://github.com/ch-sagw/sagw/issues/1345)) ([c3b6468](https://github.com/ch-sagw/sagw/commit/c3b64683d95744aa7179254a80ac6c1fd728aad8))
* update playwright ([dde63cf](https://github.com/ch-sagw/sagw/commit/dde63cf13249fde273f164808d49863c3534cdbc))


### Documentation

* mention automatic screenshots update ([dde63cf](https://github.com/ch-sagw/sagw/commit/dde63cf13249fde273f164808d49863c3534cdbc))


### Features

* implement deletion of language version for page sets ([#1337](https://github.com/ch-sagw/sagw/issues/1337)) ([39848e2](https://github.com/ch-sagw/sagw/commit/39848e240532d0fa109feb7e1e3a03ae66aaeb80))
* integrate assets-cleanup mechanism ([#1331](https://github.com/ch-sagw/sagw/issues/1331)) ([8669c9b](https://github.com/ch-sagw/sagw/commit/8669c9b8a5164a11e8d116d6b95ff7b87124d521))
* integrate custom tracking events ([#1355](https://github.com/ch-sagw/sagw/issues/1355)) ([d308e6b](https://github.com/ch-sagw/sagw/commit/d308e6b49d85234716e19f895a615c5d6f1a495b))
* merge all deps updates and fix issues ([dde63cf](https://github.com/ch-sagw/sagw/commit/dde63cf13249fde273f164808d49863c3534cdbc))
* track the original urls of reached 404 pages ([6b677b9](https://github.com/ch-sagw/sagw/commit/6b677b9138235200b01e59024195c73d5291cc72))
* workaround max function timeout on vercel ([545020a](https://github.com/ch-sagw/sagw/commit/545020a8d071c97d4bcf51cacc6fdeb8a64131e6))


### Bug Fixes

* fix issue with consent cookie expiration ([#1367](https://github.com/ch-sagw/sagw/issues/1367)) ([6fb32f3](https://github.com/ch-sagw/sagw/commit/6fb32f3d8077e78f020b657ccf48e46562528f9f))
* increase timeout limits for assets-cleanup ([445fc70](https://github.com/ch-sagw/sagw/commit/445fc705deef6b4bb322996221873b9386dfa167))
* make sure that client-side page redirects do track 404s ([1f0163b](https://github.com/ch-sagw/sagw/commit/1f0163bf80f5d06213f5fd7acfca86a954c3ca0a))
* optimizing main nav interaction for laptops with touch screen ([a9cbef2](https://github.com/ch-sagw/sagw/commit/a9cbef268b473fb08fd29fdaa35369f95830d451))


### Test

* increase max-old-space ([dde63cf](https://github.com/ch-sagw/sagw/commit/dde63cf13249fde273f164808d49863c3534cdbc))
* update screenshots ([dde63cf](https://github.com/ch-sagw/sagw/commit/dde63cf13249fde273f164808d49863c3534cdbc))

## [1.10.1](https://github.com/ch-sagw/sagw/compare/v1.10.0...v1.10.1) (2026-09-10)


### Bug Fixes

* fix paths in host-based rules ([c01c9cd](https://github.com/ch-sagw/sagw/commit/c01c9cd34713bad676d35c8750e982bb16a7d91d))
* fix paths in host-based rules ([#1320](https://github.com/ch-sagw/sagw/issues/1320)) ([c01c9cd](https://github.com/ch-sagw/sagw/commit/c01c9cd34713bad676d35c8750e982bb16a7d91d))


### Test

* temporarly disable zenodo tests ([a66352f](https://github.com/ch-sagw/sagw/commit/a66352fd68e265f99827ff1ee351a0afae08f698))

## [1.10.0](https://github.com/ch-sagw/sagw/compare/v1.9.0...v1.10.0) (2026-09-09)


### Features

* adding additional redirect check ([#1310](https://github.com/ch-sagw/sagw/issues/1310)) ([8b3945b](https://github.com/ch-sagw/sagw/commit/8b3945bdd537db566fda736b56a136f2edb6a843))
* only redirect root to de when the host is sagw ([8b3945b](https://github.com/ch-sagw/sagw/commit/8b3945bdd537db566fda736b56a136f2edb6a843))


### Bug Fixes

* send user agent in headers to zenodo api ([#1319](https://github.com/ch-sagw/sagw/issues/1319)) ([71c5f50](https://github.com/ch-sagw/sagw/commit/71c5f504be20e9ee946ea6eb4b3098ac9aee3514))


### Style

* fixing width of footer nav columns in large viewport ([#1311](https://github.com/ch-sagw/sagw/issues/1311)) ([41fa0d8](https://github.com/ch-sagw/sagw/commit/41fa0d8634402b133ba1eabc9ab964289e4b01c7))

## [1.9.0](https://github.com/ch-sagw/sagw/compare/v1.8.1...v1.9.0) (2026-08-31)


### Chore

* bump node to v24 ([#1305](https://github.com/ch-sagw/sagw/issues/1305)) ([d5568da](https://github.com/ch-sagw/sagw/commit/d5568da8ea4e0badd2eb6f2005f0a1af2bf22994))
* **deps-dev:** bump brace-expansion from 1.1.13 to 1.1.18 ([#1304](https://github.com/ch-sagw/sagw/issues/1304)) ([5d3f6e8](https://github.com/ch-sagw/sagw/commit/5d3f6e81c797dd4c3f1e87a1080ee737165df034))
* **deps-dev:** bump the development-dependencies group across 1 directory with 24 updates ([#1258](https://github.com/ch-sagw/sagw/issues/1258)) ([4b0b5ce](https://github.com/ch-sagw/sagw/commit/4b0b5cebd71a059f4a016ee91eb585f39fa13fe9))
* **deps:** august maintenance updates 1 ([#1301](https://github.com/ch-sagw/sagw/issues/1301)) ([97bc2f1](https://github.com/ch-sagw/sagw/commit/97bc2f146e074d483dfec27b9bc5588dffd61834))
* **deps:** bump the production-dependencies group across 1 directory with 19 updates ([#1303](https://github.com/ch-sagw/sagw/issues/1303)) ([e9110b3](https://github.com/ch-sagw/sagw/commit/e9110b3db759ff61d22fa29277e74b69e3fd7de5))
* **deps:** bump the production-dependencies group with 2 updates ([#1306](https://github.com/ch-sagw/sagw/issues/1306)) ([73ae1f9](https://github.com/ch-sagw/sagw/commit/73ae1f9ac7b6f1f7c018468488413a6b7d0260c1))


### Features

* adding host based redirect for top level domains ([eed4b1c](https://github.com/ch-sagw/sagw/commit/eed4b1cb9af4b42d8a65fb3abf6ed4fb0d55dedd))
* adding host based redirect for top level domains ([#1276](https://github.com/ch-sagw/sagw/issues/1276)) ([eed4b1c](https://github.com/ch-sagw/sagw/commit/eed4b1cb9af4b42d8a65fb3abf6ed4fb0d55dedd))
* adding improved favicons ([d6fd728](https://github.com/ch-sagw/sagw/commit/d6fd728955c9069f76171399f3cd0b09f421723a))
* changing temp redirects to new structure and make them permanent ([e0f5b2a](https://github.com/ch-sagw/sagw/commit/e0f5b2ab1fd8d6fd7f4920b25ffef586b4c5f3e7))
* changing temp redirects to new structure and make them permanent ([#1309](https://github.com/ch-sagw/sagw/issues/1309)) ([e0f5b2a](https://github.com/ch-sagw/sagw/commit/e0f5b2ab1fd8d6fd7f4920b25ffef586b4c5f3e7))
* removing temp from fg names ([#1308](https://github.com/ch-sagw/sagw/issues/1308)) ([af95dd0](https://github.com/ch-sagw/sagw/commit/af95dd0fe1587d196b256086a3de947e6ad975db))
* replacing sgg logo files ([d6fd728](https://github.com/ch-sagw/sagw/commit/d6fd728955c9069f76171399f3cd0b09f421723a))

## [1.8.1](https://github.com/ch-sagw/sagw/compare/v1.8.0...v1.8.1) (2026-08-28)


### Bug Fixes

* fix bioethics redirect ([#1299](https://github.com/ch-sagw/sagw/issues/1299)) ([2a7fdd9](https://github.com/ch-sagw/sagw/commit/2a7fdd97fc6f75242f0afdb17211c43a2540ae27))

## [1.8.0](https://github.com/ch-sagw/sagw/compare/v1.7.0...v1.8.0) (2026-08-27)


### Features

* add host based redirect for bioethics ([#1294](https://github.com/ch-sagw/sagw/issues/1294)) ([f50bed3](https://github.com/ch-sagw/sagw/commit/f50bed3f0df6780a014b10c3d9baadbf42b4d7bf))
* adding new sthg svg markup ([#1287](https://github.com/ch-sagw/sagw/issues/1287)) ([0f947d6](https://github.com/ch-sagw/sagw/commit/0f947d661e7c566d67a350dcd1639cfbd77c66d5))


### Style

* adjusting hero styling ([0574e83](https://github.com/ch-sagw/sagw/commit/0574e83f8c6252dca06cad4dad9ee01e51daacd5))
* fixing stroke color of breadcrumb divider icon ([0574e83](https://github.com/ch-sagw/sagw/commit/0574e83f8c6252dca06cad4dad9ee01e51daacd5))


### Test

* adding new reference screenshots ([0574e83](https://github.com/ch-sagw/sagw/commit/0574e83f8c6252dca06cad4dad9ee01e51daacd5))

## [1.7.0](https://github.com/ch-sagw/sagw/compare/v1.6.0...v1.7.0) (2026-08-12)


### Features

* allow special transliteration characters on latin ([#1278](https://github.com/ch-sagw/sagw/issues/1278)) ([757afae](https://github.com/ch-sagw/sagw/commit/757afaeb4e0f1b3d8893a191141ec2b0f9d7a1f7))
* obfuscate mail address by outsourcing getting value to server ([#1280](https://github.com/ch-sagw/sagw/issues/1280)) ([2f61eaf](https://github.com/ch-sagw/sagw/commit/2f61eaf9e6da8605530c9efcfd146e69192af689))


### Bug Fixes

* also allow decomposed character rendering ([#1281](https://github.com/ch-sagw/sagw/issues/1281)) ([bfdab86](https://github.com/ch-sagw/sagw/commit/bfdab860b3335570aa552c1fb7e8bbe19a846331))

## [1.6.0](https://github.com/ch-sagw/sagw/compare/v1.5.0...v1.6.0) (2026-07-31)


### Features

* temporarily add additional env var in release-please.yml ([#1271](https://github.com/ch-sagw/sagw/issues/1271)) ([2ed309f](https://github.com/ch-sagw/sagw/commit/2ed309f1cd329ce257bea84c171a31f26dee0751))

## [1.5.0](https://github.com/ch-sagw/sagw/compare/v1.4.0...v1.5.0) (2026-07-31)


### Features

* adding proper redirects for fg go-live end of july ([94c5773](https://github.com/ch-sagw/sagw/commit/94c57739935dcf3529dc23914036d7f95fd22dfe))
* keeping origin logo references to avoid build issues before renaming ([4a7290a](https://github.com/ch-sagw/sagw/commit/4a7290aea625587633fbf940923154239dc84f36))
* temporarily matching renamed fg logos ([4a7290a](https://github.com/ch-sagw/sagw/commit/4a7290aea625587633fbf940923154239dc84f36))
* temporarily renaming some fg favicon folders ([4a7290a](https://github.com/ch-sagw/sagw/commit/4a7290aea625587633fbf940923154239dc84f36))


### Bug Fixes

* adjusting hero styling to improve spacing behaviour ([358a83b](https://github.com/ch-sagw/sagw/commit/358a83b9524938171567e5c996910b6325d2e697))
* adjusting hero styling to improve spacing behaviour ([#1263](https://github.com/ch-sagw/sagw/issues/1263)) ([358a83b](https://github.com/ch-sagw/sagw/commit/358a83b9524938171567e5c996910b6325d2e697))


### Test

* temporarily disabling flaky visual be test rte to html ([#1268](https://github.com/ch-sagw/sagw/issues/1268)) ([9b625e1](https://github.com/ch-sagw/sagw/commit/9b625e1ba41b60299cd4c1d13da74d1ee9a409e8))

## [1.4.0](https://github.com/ch-sagw/sagw/compare/v1.3.1...v1.4.0) (2026-07-10)


### Chore

* remove obsolete fetch helper ([ce58bdc](https://github.com/ch-sagw/sagw/commit/ce58bdcf4a44bce92a6bb17c769335fb8b346dcc))


### Features

* add desired sort order for magazine overview ([ce58bdc](https://github.com/ch-sagw/sagw/commit/ce58bdcf4a44bce92a6bb17c769335fb8b346dcc))
* add desired sort order for magazine teasers ([ce58bdc](https://github.com/ch-sagw/sagw/commit/ce58bdcf4a44bce92a6bb17c769335fb8b346dcc))


### Test

* update screenshots ([ce58bdc](https://github.com/ch-sagw/sagw/commit/ce58bdcf4a44bce92a6bb17c769335fb8b346dcc))

## [1.3.1](https://github.com/ch-sagw/sagw/compare/v1.3.0...v1.3.1) (2026-07-08)


### Bug Fixes

* renaming sgtk to mimos ([#1253](https://github.com/ch-sagw/sagw/issues/1253)) ([9ff8223](https://github.com/ch-sagw/sagw/commit/9ff8223bfcbd7a8636872126d568f52b29505bf8))

## [1.3.0](https://github.com/ch-sagw/sagw/compare/v1.2.0...v1.3.0) (2026-07-02)


### CI

* enable lint and tests on release-please branch ([#1251](https://github.com/ch-sagw/sagw/issues/1251)) ([0c207ce](https://github.com/ch-sagw/sagw/commit/0c207ce8aee797630f834de9b8fa2548826b0fca))
* increase retries for better test stability ([0d0bce4](https://github.com/ch-sagw/sagw/commit/0d0bce4115dccd67560f56e0f92559f364660bba))


### Features

* allow download block in overview page ([2c18885](https://github.com/ch-sagw/sagw/commit/2c18885e0b5d534cdadb5d2643752a0f3c8d4b0b))
* allow download block on overview page ([#1247](https://github.com/ch-sagw/sagw/issues/1247)) ([2c18885](https://github.com/ch-sagw/sagw/commit/2c18885e0b5d534cdadb5d2643752a0f3c8d4b0b))
* integrate vercel bot protection ([#1249](https://github.com/ch-sagw/sagw/issues/1249)) ([e621432](https://github.com/ch-sagw/sagw/commit/e6214323d5fa17dddb14576dfbd0f1c0bbcf6518))


### Bug Fixes

* people title not rendered ([#1246](https://github.com/ch-sagw/sagw/issues/1246)) ([0d0bce4](https://github.com/ch-sagw/sagw/commit/0d0bce4115dccd67560f56e0f92559f364660bba))
* renaming svav to svaw ([#1245](https://github.com/ch-sagw/sagw/issues/1245)) ([cdd266f](https://github.com/ch-sagw/sagw/commit/cdd266fb3e2710f6c67cffa5484859a9459a5de4))
* render prefix properly ([0d0bce4](https://github.com/ch-sagw/sagw/commit/0d0bce4115dccd67560f56e0f92559f364660bba))


### Test

* add tests for download block on overview page ([2c18885](https://github.com/ch-sagw/sagw/commit/2c18885e0b5d534cdadb5d2643752a0f3c8d4b0b))
* adopt be-tests for people prefix ([0d0bce4](https://github.com/ch-sagw/sagw/commit/0d0bce4115dccd67560f56e0f92559f364660bba))
* update fe screenshots for people prefix ([0d0bce4](https://github.com/ch-sagw/sagw/commit/0d0bce4115dccd67560f56e0f92559f364660bba))

## [1.2.0](https://github.com/ch-sagw/sagw/compare/v1.1.1...v1.2.0) (2026-06-30)


### Chore

* **deps-dev:** bump form-data from 4.0.5 to 4.0.6 ([#1236](https://github.com/ch-sagw/sagw/issues/1236)) ([2692c45](https://github.com/ch-sagw/sagw/commit/2692c45815b9e2220e8c44be189d3ef4b51a1b7c))
* **deps:** bump sanitize-html from 2.17.3 to 2.17.4 ([#1202](https://github.com/ch-sagw/sagw/issues/1202)) ([6cc145e](https://github.com/ch-sagw/sagw/commit/6cc145e5697d0402f8ec5ec8cda811d5e0a624d6))
* **deps:** bump ws from 8.20.0 to 8.21.0 ([#1220](https://github.com/ch-sagw/sagw/issues/1220)) ([e5f13e5](https://github.com/ch-sagw/sagw/commit/e5f13e5561b89851c1e96aafed8d8814438d9e19))


### Features

* adding improved hcm styling ([#1242](https://github.com/ch-sagw/sagw/issues/1242)) ([b23263a](https://github.com/ch-sagw/sagw/commit/b23263a9bb9e98ba8339d09003bf763f3edd977d))
* adding inital batch of favicons and apple touch icons for fg ([ef15954](https://github.com/ch-sagw/sagw/commit/ef15954735f0ef6f1c485ee3f1890145f2ed2a1a))
* adding permanent redirects for sgavl ([#1243](https://github.com/ch-sagw/sagw/issues/1243)) ([615b0ca](https://github.com/ch-sagw/sagw/commit/615b0ca63c300a89cc177b0d397e40e6cf63476b))
* adding webfonts preload links ([728278d](https://github.com/ch-sagw/sagw/commit/728278d3b0dca62f9924d45a9cfeb0ceab7381a2))
* adding webfonts preload links ([#1212](https://github.com/ch-sagw/sagw/issues/1212)) ([728278d](https://github.com/ch-sagw/sagw/commit/728278d3b0dca62f9924d45a9cfeb0ceab7381a2))
* fixing redirect rule for fr/sgavl ([62afe77](https://github.com/ch-sagw/sagw/commit/62afe77c2b5b43ae10c6ab233e0c0b14a841bb0d))
* removing redirect for /fr/sgavl entirely ([92576b6](https://github.com/ch-sagw/sagw/commit/92576b678d0659366fae0a61b7a1a7685fff677a))


### Bug Fixes

* adding origin to buildBreadcrumbItems ([e4fed1c](https://github.com/ch-sagw/sagw/commit/e4fed1c227f1cd52b5f045e7d3b9c7a23aac2039))
* correcting breadcrumb link urls ([#1213](https://github.com/ch-sagw/sagw/issues/1213)) ([e4fed1c](https://github.com/ch-sagw/sagw/commit/e4fed1c227f1cd52b5f045e7d3b9c7a23aac2039))
* only render social links in footer if there are any ([2a9aa52](https://github.com/ch-sagw/sagw/commit/2a9aa52b65f17ce32ece48b80a0445983e8febbf))
* remove consent/cookie tokens out of dom to prevent brave/EasyList from finding consent banner ([#1228](https://github.com/ch-sagw/sagw/issues/1228)) ([73cc66b](https://github.com/ch-sagw/sagw/commit/73cc66b648ebefcedb1e99f963592f3742562166))
* remove hero animation checkbox ([#1229](https://github.com/ch-sagw/sagw/issues/1229)) ([e84e93a](https://github.com/ch-sagw/sagw/commit/e84e93a31eb48f051950306c2dfaeee219eecc66))
* render founding year conditionally ([#1214](https://github.com/ch-sagw/sagw/issues/1214)) ([c7c1e18](https://github.com/ch-sagw/sagw/commit/c7c1e18d6920756f45465e635d493cb2278f7a5c))


### Style

* set grid-template-rows in footer meta section to auto from large upwards ([2a9aa52](https://github.com/ch-sagw/sagw/commit/2a9aa52b65f17ce32ece48b80a0445983e8febbf))

## [1.1.1](https://github.com/ch-sagw/sagw/compare/v1.1.0...v1.1.1) (2026-06-02)


### Bug Fixes

* correcting storybook gumlet image urls ([acf4c9c](https://github.com/ch-sagw/sagw/commit/acf4c9ca322e4f22c2aba2a1b55595202c1681b4))
* only fetch published docs in news teasers and overview blocks ([acf4c9c](https://github.com/ch-sagw/sagw/commit/acf4c9ca322e4f22c2aba2a1b55595202c1681b4))


### Style

* make home teaser classes more specific to fix indentation of text on grid ([1b3cfdd](https://github.com/ch-sagw/sagw/commit/1b3cfdd7022edaaa0ffd6eceda5521e658ba0114))
* removing obsolete infoBlock position declaration ([1b3cfdd](https://github.com/ch-sagw/sagw/commit/1b3cfdd7022edaaa0ffd6eceda5521e658ba0114))


### Test

* add tests for checking that unpublished news are not rendered in teasers ([acf4c9c](https://github.com/ch-sagw/sagw/commit/acf4c9ca322e4f22c2aba2a1b55595202c1681b4))

## [1.1.0](https://github.com/ch-sagw/sagw/compare/v1.0.3...v1.1.0) (2026-05-10)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 10 updates ([#1195](https://github.com/ch-sagw/sagw/issues/1195)) ([72bdb42](https://github.com/ch-sagw/sagw/commit/72bdb4289bc61f5f40dc327cc59aa72aa7f55713))
* **deps-dev:** bump the development-dependencies group with 11 updates ([#1180](https://github.com/ch-sagw/sagw/issues/1180)) ([5a470c3](https://github.com/ch-sagw/sagw/commit/5a470c310cde4dae852282aa7ed456d2c8770646))
* **deps:** bump the production-dependencies group with 4 updates ([#1179](https://github.com/ch-sagw/sagw/issues/1179)) ([6c19424](https://github.com/ch-sagw/sagw/commit/6c19424559a8c0a8cb0e721fad4602e9381c2757))
* **deps:** bump the production-dependencies group with 9 updates ([#1194](https://github.com/ch-sagw/sagw/issues/1194)) ([5521083](https://github.com/ch-sagw/sagw/commit/5521083530bb746e19044d402f83ebb6493bdb6f))


### Features

* adding additional header logos for fg ([#1189](https://github.com/ch-sagw/sagw/issues/1189)) ([66e5031](https://github.com/ch-sagw/sagw/commit/66e5031155391f67452e1a936a5a35ecb69e8b85))


### Style

* fix delayed info-block display ([#1187](https://github.com/ch-sagw/sagw/issues/1187)) ([1dd18de](https://github.com/ch-sagw/sagw/commit/1dd18de7b7c66018fa48724e71e7f6a49834bb55))

## [1.0.3](https://github.com/ch-sagw/sagw/compare/v1.0.2...v1.0.3) (2026-05-02)


### Chore

* add more debugs ([49a435b](https://github.com/ch-sagw/sagw/commit/49a435bd3daeb9e7898b506caa375829b152425a))
* clean-up after video issue debug ([baaabf7](https://github.com/ch-sagw/sagw/commit/baaabf7339f7bf9234952ac14a03c8c10d1504c7))


### Bug Fixes

* pass req object to payload update ([741e884](https://github.com/ch-sagw/sagw/commit/741e884f6424f52eab6c6347b93171e7b448418e))
* try to skip cloud storage ([938e289](https://github.com/ch-sagw/sagw/commit/938e289fbb3177e92dda6ab0d98663c21ab4db84))

## [1.0.2](https://github.com/ch-sagw/sagw/compare/v1.0.1...v1.0.2) (2026-05-01)


### Chore

* add debug logs ([d0bf5be](https://github.com/ch-sagw/sagw/commit/d0bf5bedfc29a2c2489cbbd5739dcd23146840da))
* add debug logs ([0b2f91a](https://github.com/ch-sagw/sagw/commit/0b2f91aeb9ad6c0a37e2e48560fbe7bab358a2a0))
* add debug logs ([40e7ffb](https://github.com/ch-sagw/sagw/commit/40e7ffb9f5a666bca085b575114fb879c62b0aa8))
* add more debugs ([8c6a7b9](https://github.com/ch-sagw/sagw/commit/8c6a7b97846e4356e6ddde46e21484e5d4f9d307))
* add more logs ([7da36b2](https://github.com/ch-sagw/sagw/commit/7da36b2e76d0768f32b00131cbeb7aaff283a6b3))
* adding debug log for video doc ([6cc5bee](https://github.com/ch-sagw/sagw/commit/6cc5beefb890afb4868ac0e200c974626bb2e370))
* hardcode gumlet api url as test ([b896e59](https://github.com/ch-sagw/sagw/commit/b896e59577023c731f47f378b7b1280d9faaf494))
* log fetch payload ([511fd1d](https://github.com/ch-sagw/sagw/commit/511fd1d46402a9752973fa52ca15a82c13c2d650))
* re-adding throws to debug video upload ([6eec1b9](https://github.com/ch-sagw/sagw/commit/6eec1b92105db108a6ad22d20df83876af7e6c47))
* revert payload refetch ([17f5cc5](https://github.com/ch-sagw/sagw/commit/17f5cc548e620e37571992c2dac579b8ced0e493))
* temporary disable hooks on video collection ([333b8cb](https://github.com/ch-sagw/sagw/commit/333b8cb034c5e2609563bf76fd4cb23403279a52))


### CI

* proper redirect from root to /de ([df943a2](https://github.com/ch-sagw/sagw/commit/df943a2154e65e806ff914023b9a37acf4f346d6))
* proper redirect from root to /de ([#1176](https://github.com/ch-sagw/sagw/issues/1176)) ([81744cc](https://github.com/ch-sagw/sagw/commit/81744cc5f9aa281e5b8f62992479d3a75c2d14f8))


### Bug Fixes

* add debugs ([b192aa4](https://github.com/ch-sagw/sagw/commit/b192aa47dded3ff444e1e8b49578acc69df7ad82))
* do not return on errors ([fd542bb](https://github.com/ch-sagw/sagw/commit/fd542bbf54caa59d8053739ce8bd3facdb0a577b))
* enable client uploads ([9953f8e](https://github.com/ch-sagw/sagw/commit/9953f8e23979d7ee1fd3e8ac52d983812450ac7e))
* enable client uploads, add logs ([98eb158](https://github.com/ch-sagw/sagw/commit/98eb1586112af457a210b41034dee28756f5d647))
* enable hooks again ([34799aa](https://github.com/ch-sagw/sagw/commit/34799aa7a1efdad26c2fa245c29469dcad8de95d))
* fetch fresh doc before uploading to gumlet ([b75094c](https://github.com/ch-sagw/sagw/commit/b75094cd44f8e063c55dbb719a7de3b482f0e225))
* fix type issue ([5b9883e](https://github.com/ch-sagw/sagw/commit/5b9883efe26910bd0dff66b1903a00008374ef8b))
* replacing doc.fileUrl with doc.url ([fec2a5f](https://github.com/ch-sagw/sagw/commit/fec2a5fba380a66161f4cc494f126b620e4d81af))
* replacing fileName with fileUrl in video upload ([1bdb140](https://github.com/ch-sagw/sagw/commit/1bdb14025e984bc7bbc698744f1b221e6207d627))
* return doc instead of props ([29b0588](https://github.com/ch-sagw/sagw/commit/29b0588fe1ce8d5b906851e19a179b7b390ae522))
* return props in hook ([7f963eb](https://github.com/ch-sagw/sagw/commit/7f963eb201a993fa032d9aff00b3c181c2bf215a))
* skip gumlet upload on first run ([51db1ae](https://github.com/ch-sagw/sagw/commit/51db1ae5af827cc038f9299db4a4366e805a6886))
* work with BLOB_URL instead of NEXT_PUBLIC_GUMLET_URL ([#1174](https://github.com/ch-sagw/sagw/issues/1174)) ([8b74a01](https://github.com/ch-sagw/sagw/commit/8b74a018337572d0bee73c3372c8f39ad8aadb63))

## [1.0.1](https://github.com/ch-sagw/sagw/compare/v1.0.0...v1.0.1) (2026-05-01)


### Bug Fixes

* adding redirect fixes ([be667ae](https://github.com/ch-sagw/sagw/commit/be667aef2cf7ffc773cc4d3d80be551b8abf61b3))
* removing path from gumlet upload url ([be667ae](https://github.com/ch-sagw/sagw/commit/be667aef2cf7ffc773cc4d3d80be551b8abf61b3))

## [1.0.0](https://github.com/ch-sagw/sagw/compare/v0.51.0...v1.0.0) (2026-04-30)


### Chore

* release 1.0.0 ([a51df03](https://github.com/ch-sagw/sagw/commit/a51df039ed8fc4fbdddf3bdc987f681bbc8716e3))
* release 1.0.0 ([f24e0a5](https://github.com/ch-sagw/sagw/commit/f24e0a5054c5b549fa59a4aee2c55c399866498e))


### CI

* set explicit job time out for be-job to not run jobs infinitely ([f24e0a5](https://github.com/ch-sagw/sagw/commit/f24e0a5054c5b549fa59a4aee2c55c399866498e))


### Features

* enable meta-index on prod ([f24e0a5](https://github.com/ch-sagw/sagw/commit/f24e0a5054c5b549fa59a4aee2c55c399866498e))
* enable meta-index on prod ([0811f75](https://github.com/ch-sagw/sagw/commit/0811f7581737f89d6cd67f92f0612928fbbfd2d8))


### Test

* disable flaky subscribe test for prod release ([f24e0a5](https://github.com/ch-sagw/sagw/commit/f24e0a5054c5b549fa59a4aee2c55c399866498e))

## [0.51.0](https://github.com/ch-sagw/sagw/compare/v0.50.0...v0.51.0) (2026-04-30)


### Chore

* add more meaningful fields in payload overviews ([#1167](https://github.com/ch-sagw/sagw/issues/1167)) ([63dcbeb](https://github.com/ch-sagw/sagw/commit/63dcbeb8a7f7202d53d0ea97e938861da10abf8d))


### Features

* adapting flying focus and header behaviour again ([97ff198](https://github.com/ch-sagw/sagw/commit/97ff198103d35ec22f7164ac18bdae74f2b93e52))
* adding permanent redirect from root to /de ([#1165](https://github.com/ch-sagw/sagw/issues/1165)) ([37ffb18](https://github.com/ch-sagw/sagw/commit/37ffb184b0b5962a38d6bdcf9ce16e3e4ee110a8))


### Bug Fixes

* make sure tenants render correct preview url's ([e338130](https://github.com/ch-sagw/sagw/commit/e33813017e5c8a08ca5908a10c27d8cc04253f73))


### Test

* add test for correctly opening preview draft/published ([e338130](https://github.com/ch-sagw/sagw/commit/e33813017e5c8a08ca5908a10c27d8cc04253f73))

## [0.50.0](https://github.com/ch-sagw/sagw/compare/v0.49.0...v0.50.0) (2026-04-29)


### Features

* adding adidtional 308 redirects ([#1148](https://github.com/ch-sagw/sagw/issues/1148)) ([3e53d17](https://github.com/ch-sagw/sagw/commit/3e53d178ada1ec2c48cd7c2000eaedf2ff9f89a8))
* implement proper preview draft/published buttons ([#1152](https://github.com/ch-sagw/sagw/issues/1152)) ([15fa1b5](https://github.com/ch-sagw/sagw/commit/15fa1b5b8bc0de0f5f05b96937b5b2de7cab4a40))


### Bug Fixes

* properly prefix mail address with mailto ([#1149](https://github.com/ch-sagw/sagw/issues/1149)) ([e187684](https://github.com/ch-sagw/sagw/commit/e1876848c021c9aa37520b99086c84ff3c91c2a9))


### Style

* fixing flying focus color change ([#1151](https://github.com/ch-sagw/sagw/issues/1151)) ([b0ded96](https://github.com/ch-sagw/sagw/commit/b0ded9600e326b550519c03094be1a553849ab44))

## [0.49.0](https://github.com/ch-sagw/sagw/compare/v0.48.1...v0.49.0) (2026-04-28)


### Features

* adding permanent re-directs for old sagw folders ([41281e7](https://github.com/ch-sagw/sagw/commit/41281e726b1aec4735ee9f2d22d45c3375e9ff87))
* adding redirects to vercel.json ([41281e7](https://github.com/ch-sagw/sagw/commit/41281e726b1aec4735ee9f2d22d45c3375e9ff87))
* adding redirects to vercel.json ([#1143](https://github.com/ch-sagw/sagw/issues/1143)) ([41281e7](https://github.com/ch-sagw/sagw/commit/41281e726b1aec4735ee9f2d22d45c3375e9ff87))

## [0.48.1](https://github.com/ch-sagw/sagw/compare/v0.48.0...v0.48.1) (2026-04-27)


### Test

* update reference screenshots for header without level 2 ([403a505](https://github.com/ch-sagw/sagw/commit/403a5056c1cf3f753b4b6e1de4ccaec00ef161d2))

## [0.48.0](https://github.com/ch-sagw/sagw/compare/v0.47.1...v0.48.0) (2026-04-27)


### Chore

* add story without level-2 items, add test to cover edge case ([54a56e0](https://github.com/ch-sagw/sagw/commit/54a56e0678bdcdbd9c1df5227f97f1c8e4ac03ab))
* **deps-dev:** bump the development-dependencies group across 1 directory with 7 updates ([#1138](https://github.com/ch-sagw/sagw/issues/1138)) ([7bd6888](https://github.com/ch-sagw/sagw/commit/7bd688835164feac737a5e4577d2cfd3793a0f83))
* **deps:** bump the production-dependencies group with 13 updates ([#1137](https://github.com/ch-sagw/sagw/issues/1137)) ([4517344](https://github.com/ch-sagw/sagw/commit/4517344fc5d315d7dbe6b254d054afb55122c620))
* remove obsolete env var ([20a87ed](https://github.com/ch-sagw/sagw/commit/20a87ed1c75b1f44c0f97b41df892049445ec57d))


### Documentation

* make note about blob token for test-env ([df09f80](https://github.com/ch-sagw/sagw/commit/df09f80195a6291fa36711bcf60b0f1810356ac7))


### Features

* finalize text in code ([#1114](https://github.com/ch-sagw/sagw/issues/1114)) ([12ad577](https://github.com/ch-sagw/sagw/commit/12ad577196bbe55b0b3708c72cd7b42fc4dfae1e))
* reworking keyboard focus styling of elements ([991d4d5](https://github.com/ch-sagw/sagw/commit/991d4d524b3f38bff60d082cfc495e7b18bbc16a))


### Bug Fixes

* allow œ in rte ([#1130](https://github.com/ch-sagw/sagw/issues/1130)) ([960b5eb](https://github.com/ch-sagw/sagw/commit/960b5ebd8635b6c6946508f8a78028bdfcf8afaa))
* do not purge final lists when temp lists are passed ([#1129](https://github.com/ch-sagw/sagw/issues/1129)) ([2f5582b](https://github.com/ch-sagw/sagw/commit/2f5582b15345315c672577d3e896d0dc4eadde92))
* do not render href lang for non-localized pages, add default de hreflang ([2616fd1](https://github.com/ch-sagw/sagw/commit/2616fd17370cf7bc16b233f6d6071c43bbd61da4))
* fix header-height to show lang-nav if nav has only 1 level ([54a56e0](https://github.com/ch-sagw/sagw/commit/54a56e0678bdcdbd9c1df5227f97f1c8e4ac03ab))
* invalidate cache on unpublish ([d7ba11f](https://github.com/ch-sagw/sagw/commit/d7ba11f28c5f9f4721f39eceb97166105eb05ed8))
* only render published pages ([a72ef01](https://github.com/ch-sagw/sagw/commit/a72ef01493c80235017910d49b66c362697c84be))
* properly render configured tenant languages ([3c7f275](https://github.com/ch-sagw/sagw/commit/3c7f2759de152a1aed667ed872bf25e6e46daee0))


### Test

* add test for not rendering an unpublished page ([a72ef01](https://github.com/ch-sagw/sagw/commit/a72ef01493c80235017910d49b66c362697c84be))
* add tests for lang-menu visibility when there are no nav-2 items ([54a56e0](https://github.com/ch-sagw/sagw/commit/54a56e0678bdcdbd9c1df5227f97f1c8e4ac03ab))
* adopt meta tests ([2616fd1](https://github.com/ch-sagw/sagw/commit/2616fd17370cf7bc16b233f6d6071c43bbd61da4))
* extend test to check for rendered lang-nav links ([3c7f275](https://github.com/ch-sagw/sagw/commit/3c7f2759de152a1aed667ed872bf25e6e46daee0))

## [0.47.1](https://github.com/ch-sagw/sagw/compare/v0.47.0...v0.47.1) (2026-04-23)


### Bug Fixes

* fake commit to trigger empty release ([59bad2d](https://github.com/ch-sagw/sagw/commit/59bad2daf3e53988c1059f1802d9736c5bc591ce))

## [0.47.0](https://github.com/ch-sagw/sagw/compare/v0.46.0...v0.47.0) (2026-04-23)


### Chore

* fix some todos ([a8ae14d](https://github.com/ch-sagw/sagw/commit/a8ae14da15d35d7cc9cbd8ff6153553d3d894e0a))
* fix some todos ([#1104](https://github.com/ch-sagw/sagw/issues/1104)) ([a8ae14d](https://github.com/ch-sagw/sagw/commit/a8ae14da15d35d7cc9cbd8ff6153553d3d894e0a))
* remove obsolete slug checker ([732a274](https://github.com/ch-sagw/sagw/commit/732a2743d1439cf642254f052992b1f30d160ead))


### Features

* support for brevo to use french and german lists for subscription ([1f38255](https://github.com/ch-sagw/sagw/commit/1f38255580ee8f049acd8fed7e428ad401de322a))


### Bug Fixes

* ensure unique slug correctly after disabling auto-save ([732a274](https://github.com/ch-sagw/sagw/commit/732a2743d1439cf642254f052992b1f30d160ead))
* fix form submission in other locales ([#1105](https://github.com/ch-sagw/sagw/issues/1105)) ([886bf61](https://github.com/ch-sagw/sagw/commit/886bf61ab307ae78bfbebd217e98089f2ab1e533))
* fix lang-copy in global-content access rights ([#1110](https://github.com/ch-sagw/sagw/issues/1110)) ([5f1ab2c](https://github.com/ch-sagw/sagw/commit/5f1ab2c0ebf6be844a2135f9b0503a4adf493feb))
* fix path lookup for impressum and data-privacy ([a8ae14d](https://github.com/ch-sagw/sagw/commit/a8ae14da15d35d7cc9cbd8ff6153553d3d894e0a))
* make sure to respect "All" filter value correctly ([a666c6e](https://github.com/ch-sagw/sagw/commit/a666c6ee1157443967c215b64308b3f6cac1ecdd))
* render proper canonical link for og ([2aadf84](https://github.com/ch-sagw/sagw/commit/2aadf843e9cb34aa4e54c8d8a6b430c705434e63))
* use correct locale fallback for links in teasers ([bf07486](https://github.com/ch-sagw/sagw/commit/bf07486d0fb44c2b24aec9707d44776c5c115cab))


### Test

* add non-sagw test for publication teaser and filter ([a666c6e](https://github.com/ch-sagw/sagw/commit/a666c6ee1157443967c215b64308b3f6cac1ecdd))
* add test for form submission in other locale ([2aadf84](https://github.com/ch-sagw/sagw/commit/2aadf843e9cb34aa4e54c8d8a6b430c705434e63))
* add test for publication teaser rendering ([a666c6e](https://github.com/ch-sagw/sagw/commit/a666c6ee1157443967c215b64308b3f6cac1ecdd))
* add tests for og properties ([2aadf84](https://github.com/ch-sagw/sagw/commit/2aadf843e9cb34aa4e54c8d8a6b430c705434e63))
* add tests for publication filter ([a666c6e](https://github.com/ch-sagw/sagw/commit/a666c6ee1157443967c215b64308b3f6cac1ecdd))
* add tests for teasers locale fallback ([bf07486](https://github.com/ch-sagw/sagw/commit/bf07486d0fb44c2b24aec9707d44776c5c115cab))
* stabilize form test ([2aadf84](https://github.com/ch-sagw/sagw/commit/2aadf843e9cb34aa4e54c8d8a6b430c705434e63))
* stabilize validate block ui test ([53a874c](https://github.com/ch-sagw/sagw/commit/53a874c521315555f019742f11c614627eed51d4))

## [0.46.0](https://github.com/ch-sagw/sagw/compare/v0.45.3...v0.46.0) (2026-04-21)


### Features

* adding additional logo svgs for strctured data references ([e6b1666](https://github.com/ch-sagw/sagw/commit/e6b16664b08491bce42d537a5cbc8817ae3778d0))
* render canonical and hreflang ([#1076](https://github.com/ch-sagw/sagw/issues/1076)) ([46e840e](https://github.com/ch-sagw/sagw/commit/46e840ea83d7c9778072a39bc3755074f4f40750))
* translate initial tenant data ([#1081](https://github.com/ch-sagw/sagw/issues/1081)) ([134e826](https://github.com/ch-sagw/sagw/commit/134e826bbcf8777014a406fe6fc04247314c248e))


### Bug Fixes

* fix issue with lang-copy in header and footer ([69c10a3](https://github.com/ch-sagw/sagw/commit/69c10a381bb37477f388474e2c2c5ec41e9f0eef))
* properly render structured data link with tenant ([e6b1666](https://github.com/ch-sagw/sagw/commit/e6b16664b08491bce42d537a5cbc8817ae3778d0))
* properly render structured data link with tenant ([#1090](https://github.com/ch-sagw/sagw/issues/1090)) ([e6b1666](https://github.com/ch-sagw/sagw/commit/e6b16664b08491bce42d537a5cbc8817ae3778d0))


### Test

* add tests for lang-copy in header and footer ([69c10a3](https://github.com/ch-sagw/sagw/commit/69c10a381bb37477f388474e2c2c5ec41e9f0eef))

## [0.45.3](https://github.com/ch-sagw/sagw/compare/v0.45.2...v0.45.3) (2026-04-21)


### Chore

* remove obsolete favicon field ([b2bca79](https://github.com/ch-sagw/sagw/commit/b2bca793ea07e19073d226604ebcadb06dc644ca))

## [0.45.2](https://github.com/ch-sagw/sagw/compare/v0.45.1...v0.45.2) (2026-04-21)


### Chore

* refactor tenant collection, don't localize slugs, clean up helpers ([#1086](https://github.com/ch-sagw/sagw/issues/1086)) ([2224f13](https://github.com/ch-sagw/sagw/commit/2224f1313586ba94d22bb9dcd0545970300fc34b))

## [0.45.1](https://github.com/ch-sagw/sagw/compare/v0.45.0...v0.45.1) (2026-04-20)


### Bug Fixes

* fix lang-copy on institute detail and national dictionary detail pages ([0edc87e](https://github.com/ch-sagw/sagw/commit/0edc87e9e152469f6001d68cbdfbb8136af4d933))


### Test

* add tests for the failing collections ([7553572](https://github.com/ch-sagw/sagw/commit/7553572226395da49720d17e2817b456bf0c6d27))

## [0.45.0](https://github.com/ch-sagw/sagw/compare/v0.44.0...v0.45.0) (2026-04-20)


### Chore

* clean up work since static generation is no longer needed ([3da44c6](https://github.com/ch-sagw/sagw/commit/3da44c62d380f940697383ad138b9092a6a77f5d))
* **deps-dev:** bump the development-dependencies group with 9 updates ([#1057](https://github.com/ch-sagw/sagw/issues/1057)) ([0afa80c](https://github.com/ch-sagw/sagw/commit/0afa80c78de93d975eb66f448b113c768fc02a9c))
* **deps:** bump basic-ftp from 5.2.2 to 5.3.0 ([#1042](https://github.com/ch-sagw/sagw/issues/1042)) ([6582b15](https://github.com/ch-sagw/sagw/commit/6582b15eea2c9b02e0ab2537a61a63870351473c))
* **deps:** bump follow-redirects from 1.15.11 to 1.16.0 ([#1019](https://github.com/ch-sagw/sagw/issues/1019)) ([46ae46b](https://github.com/ch-sagw/sagw/commit/46ae46b5157256fd248c06fc2c19c9da78a6e663))
* **deps:** bump sanitize-html from 2.17.2 to 2.17.3 ([#1041](https://github.com/ch-sagw/sagw/issues/1041)) ([3155914](https://github.com/ch-sagw/sagw/commit/31559145b3965b2d68d2ba35c8f7079b2c7ae547))
* **deps:** bump the production-dependencies group with 6 updates ([#1056](https://github.com/ch-sagw/sagw/issues/1056)) ([84479c9](https://github.com/ch-sagw/sagw/commit/84479c9889a3ed4467413360c84dc1e75ffaec57))


### CI

* do not statically generate pages ([3da44c6](https://github.com/ch-sagw/sagw/commit/3da44c62d380f940697383ad138b9092a6a77f5d))


### Features

* add and use sender-field in forms ([8f452ab](https://github.com/ch-sagw/sagw/commit/8f452ab1a341fdc6a7710ea096ce65566a857284))
* generate fresh token on the fly, speed up pdf generation ([#1062](https://github.com/ch-sagw/sagw/issues/1062)) ([78b840d](https://github.com/ch-sagw/sagw/commit/78b840dbdfb1601e4f59ceae228de6d16f9078e7))


### Bug Fixes

* fix issue where stale data check failed due to missing read-access rights ([f4abd71](https://github.com/ch-sagw/sagw/commit/f4abd71e10053fb2eb1698f795a2346b5c9a53d1))
* fix issue where stale data check failed due to missing read-access rights ([#1071](https://github.com/ch-sagw/sagw/issues/1071)) ([f4abd71](https://github.com/ch-sagw/sagw/commit/f4abd71e10053fb2eb1698f795a2346b5c9a53d1))
* passing down page categorization to enable filtering of publication teasers ([#1064](https://github.com/ch-sagw/sagw/issues/1064)) ([0c49b4a](https://github.com/ch-sagw/sagw/commit/0c49b4a049ff79a95a2a16c37f4ca1dd00b7da87))
* properly handle edge cases for users add/remove from list ([3da44c6](https://github.com/ch-sagw/sagw/commit/3da44c62d380f940697383ad138b9092a6a77f5d))
* remove obsolete title and url fields on tenants collection ([41473e9](https://github.com/ch-sagw/sagw/commit/41473e91b6bcf0cf6d4fdae1b8ad83a6d5854617))


### Style

* removing stroke from error icon ([cf78f30](https://github.com/ch-sagw/sagw/commit/cf78f30752a92a5e9b11e5a311aec9b7c6f46b11))
* removing stroke from error icon ([#1072](https://github.com/ch-sagw/sagw/issues/1072)) ([cf78f30](https://github.com/ch-sagw/sagw/commit/cf78f30752a92a5e9b11e5a311aec9b7c6f46b11))


### Test

* adding new error page reference screenshots ([cf78f30](https://github.com/ch-sagw/sagw/commit/cf78f30752a92a5e9b11e5a311aec9b7c6f46b11))
* try to fix brevo e2e test ([3da44c6](https://github.com/ch-sagw/sagw/commit/3da44c62d380f940697383ad138b9092a6a77f5d))

## [0.44.0](https://github.com/ch-sagw/sagw/compare/v0.43.0...v0.44.0) (2026-04-19)


### Features

* implement dedicated document download route ([#1040](https://github.com/ch-sagw/sagw/issues/1040)) ([9af54f6](https://github.com/ch-sagw/sagw/commit/9af54f67d53a1b5ed9703dd666efca27825a1bba))


### Bug Fixes

* fix issue with empty title string ([c68a427](https://github.com/ch-sagw/sagw/commit/c68a42799e97620279c328e0afdd334ece75adb7))
* security finding [#1](https://github.com/ch-sagw/sagw/issues/1) ([3a08972](https://github.com/ch-sagw/sagw/commit/3a08972da85f871da4c64cb672d40098e9ecf8f2))
* security finding [#2](https://github.com/ch-sagw/sagw/issues/2) ([3a08972](https://github.com/ch-sagw/sagw/commit/3a08972da85f871da4c64cb672d40098e9ecf8f2))
* security finding #A ([3a08972](https://github.com/ch-sagw/sagw/commit/3a08972da85f871da4c64cb672d40098e9ecf8f2))
* security finding #B prevent user enumeration on forgot-password route ([3a08972](https://github.com/ch-sagw/sagw/commit/3a08972da85f871da4c64cb672d40098e9ecf8f2))
* use proper tenant home fallback for undefined lang-pages ([#1054](https://github.com/ch-sagw/sagw/issues/1054)) ([d0d31c0](https://github.com/ch-sagw/sagw/commit/d0d31c07ed192615fd4aac3005d365c78ca76595))


### Test

* write tests for form with and without title as first page child ([c68a427](https://github.com/ch-sagw/sagw/commit/c68a42799e97620279c328e0afdd334ece75adb7))

## [0.43.0](https://github.com/ch-sagw/sagw/compare/v0.42.0...v0.43.0) (2026-04-18)


### Chore

* remove staticParams generation ([9701d97](https://github.com/ch-sagw/sagw/commit/9701d97dc4ebe2e11f1f2bb31b26c18d34979dd6))
* Revert "Ci/disable static prebuild and use isr ([#1049](https://github.com/ch-sagw/sagw/issues/1049))" ([ac191a6](https://github.com/ch-sagw/sagw/commit/ac191a68256c821f04331dcb4a4680bc8b366910))


### Features

* do not static render pages, opt in to isr ([9701d97](https://github.com/ch-sagw/sagw/commit/9701d97dc4ebe2e11f1f2bb31b26c18d34979dd6))


### Bug Fixes

* fake-commit to trigger test deployment ([8c61318](https://github.com/ch-sagw/sagw/commit/8c613180cb0656786d454e80af51c831a91b548d))

## [0.42.0](https://github.com/ch-sagw/sagw/compare/v0.41.0...v0.42.0) (2026-04-18)


### Chore

* revert encoding fixes ([b13f28f](https://github.com/ch-sagw/sagw/commit/b13f28f639305f6b08c8529203039f44a34ac559))
* update payload ([#1045](https://github.com/ch-sagw/sagw/issues/1045)) ([0fd156e](https://github.com/ch-sagw/sagw/commit/0fd156eaf25a013cdf48d381edaa7f9b1ee8f25c))


### CI

* disable static builds for test and prod ([535e3c0](https://github.com/ch-sagw/sagw/commit/535e3c0792eca51f0039d62b46c9a3d908e810b3))
* enable prebuilt again ([bbabfff](https://github.com/ch-sagw/sagw/commit/bbabfff25445fe2a2ff7d0a63ec2ac1f61c61872))


### Documentation

* fixing typo in .md file to trigger test deployment ([1b953d3](https://github.com/ch-sagw/sagw/commit/1b953d3c13fda3326ef6bde7a7650a0b9d6587f2))


### Features

* achieve labelling of main element by referencing h1 ([a8e76b0](https://github.com/ch-sagw/sagw/commit/a8e76b076c7a01d0aff788025aa50245d75da240))
* adding additional i18n texts for landmark elements ([a8e76b0](https://github.com/ch-sagw/sagw/commit/a8e76b076c7a01d0aff788025aa50245d75da240))
* adding aria-label for header and footer ([a8e76b0](https://github.com/ch-sagw/sagw/commit/a8e76b076c7a01d0aff788025aa50245d75da240))
* adding favicons for all ported sites ([#1039](https://github.com/ch-sagw/sagw/issues/1039)) ([69a6c8b](https://github.com/ch-sagw/sagw/commit/69a6c8b1c743b02d7f61879d9c96413929bc0bb0))
* adding interaction with gumlet service for video delivery ([72025ea](https://github.com/ch-sagw/sagw/commit/72025ea7893c59703124f07787f40f270ae27e6c))
* modify heading level for teaser elements ([a8e76b0](https://github.com/ch-sagw/sagw/commit/a8e76b076c7a01d0aff788025aa50245d75da240))
* removing cropping option from image edit interface ([#1023](https://github.com/ch-sagw/sagw/issues/1023)) ([f74252b](https://github.com/ch-sagw/sagw/commit/f74252be4877b766a5e4295ed6d988cad1fc7fa5))
* rework breadcrumb to use on-the-fly generation ([a075f1a](https://github.com/ch-sagw/sagw/commit/a075f1ab517f5d826396a0b846a9f642f9da95ee))
* rework breadcrumb to use on-the-fly generation ([#1048](https://github.com/ch-sagw/sagw/issues/1048)) ([a075f1a](https://github.com/ch-sagw/sagw/commit/a075f1ab517f5d826396a0b846a9f642f9da95ee))
* working on i18n files ([a8e76b0](https://github.com/ch-sagw/sagw/commit/a8e76b076c7a01d0aff788025aa50245d75da240))


### Bug Fixes

* disable autosave, configure document lock ([#1036](https://github.com/ch-sagw/sagw/issues/1036)) ([a350b31](https://github.com/ch-sagw/sagw/commit/a350b31831c4edd5358415dfe8664ad0eb2c27d9))
* properly encode image url ([535e3c0](https://github.com/ch-sagw/sagw/commit/535e3c0792eca51f0039d62b46c9a3d908e810b3))
* rewrite image urls to gumlet url ([f6c4964](https://github.com/ch-sagw/sagw/commit/f6c4964b92ba2aec4dba833c2abd4cbf2e965439))
* rewrite image/video urls to gumlet url ([#1030](https://github.com/ch-sagw/sagw/issues/1030)) ([f6c4964](https://github.com/ch-sagw/sagw/commit/f6c4964b92ba2aec4dba833c2abd4cbf2e965439))
* try to disable payload access control ([b13f28f](https://github.com/ch-sagw/sagw/commit/b13f28f639305f6b08c8529203039f44a34ac559))


### Test

* consolidate breadcrumb tests ([a075f1a](https://github.com/ch-sagw/sagw/commit/a075f1ab517f5d826396a0b846a9f642f9da95ee))

## [0.41.0](https://github.com/ch-sagw/sagw/compare/v0.40.0...v0.41.0) (2026-04-14)


### Chore

* **deps-dev:** bump brace-expansion from 1.1.12 to 1.1.13 ([#947](https://github.com/ch-sagw/sagw/issues/947)) ([afa5a7b](https://github.com/ch-sagw/sagw/commit/afa5a7b2554c95c61589a4085b818ad3415a0516))
* **deps-dev:** bump the development-dependencies group across 1 directory with 19 updates ([#1002](https://github.com/ch-sagw/sagw/issues/1002)) ([a64949c](https://github.com/ch-sagw/sagw/commit/a64949cafdd1d193ee51f2fad95a1a2869366458))
* **deps-dev:** bump vite from 8.0.2 to 8.0.5 ([#987](https://github.com/ch-sagw/sagw/issues/987)) ([f0a1c50](https://github.com/ch-sagw/sagw/commit/f0a1c507403d8d2baf1f49bf464438d2b3268ec5))
* **deps:** bump basic-ftp from 5.2.0 to 5.2.1 ([#990](https://github.com/ch-sagw/sagw/issues/990)) ([b3ff367](https://github.com/ch-sagw/sagw/commit/b3ff367c9d9aefce892a44cfa53a013bda2232c1))
* **deps:** bump basic-ftp from 5.2.1 to 5.2.2 ([#1010](https://github.com/ch-sagw/sagw/issues/1010)) ([d579c2d](https://github.com/ch-sagw/sagw/commit/d579c2db3f9f015bd21b934959d5da4e88e27250))
* **deps:** bump happy-dom from 20.8.8 to 20.8.9 ([#956](https://github.com/ch-sagw/sagw/issues/956)) ([34cddfd](https://github.com/ch-sagw/sagw/commit/34cddfd0b23dd081b464d7c6f2b4a5a06042a6e7))
* **deps:** bump lodash from 4.17.23 to 4.18.1 ([#981](https://github.com/ch-sagw/sagw/issues/981)) ([ac01f25](https://github.com/ch-sagw/sagw/commit/ac01f25b5e66ea064375e616b4792393594b16bb))
* **deps:** bump the production-dependencies group across 1 directory with 15 updates ([#979](https://github.com/ch-sagw/sagw/issues/979)) ([b7d1c4b](https://github.com/ch-sagw/sagw/commit/b7d1c4b7d5ac0f0efc5ceee5e70d4c0f7a770143))
* **deps:** bump the production-dependencies group with 15 updates ([#1001](https://github.com/ch-sagw/sagw/issues/1001)) ([f97f993](https://github.com/ch-sagw/sagw/commit/f97f993471136c6de7853886bd8759da76ee757f))
* disable admin route for sentry ([#996](https://github.com/ch-sagw/sagw/issues/996)) ([cbb9320](https://github.com/ch-sagw/sagw/commit/cbb9320158206b5c0d6f2e6a7cd041d280f04b68))


### CI

* archive artifacts before deployment ([2aefdb7](https://github.com/ch-sagw/sagw/commit/2aefdb781dc065f883337b89cc7de14a191d2c23))
* archive artifacts before deployment ([e2114d4](https://github.com/ch-sagw/sagw/commit/e2114d4d672a426a95abd63450ffe7f8a9ef8a75))


### Features

* add redirects collection ([608f9f1](https://github.com/ch-sagw/sagw/commit/608f9f10233e5d2a52a8c0feebc1b9461e25ae99))
* add robots.txt generator ([#1004](https://github.com/ch-sagw/sagw/issues/1004)) ([379d8a9](https://github.com/ch-sagw/sagw/commit/379d8a998d5c1c3452cf3e5b91cefd65e16c3c7b))
* adding schema markup for breadcrumb list ([#986](https://github.com/ch-sagw/sagw/issues/986)) ([e3d1631](https://github.com/ch-sagw/sagw/commit/e3d1631144c4ab71e39206d1c1c0448a8a38245b))
* enable cache on page level ([8734454](https://github.com/ch-sagw/sagw/commit/87344545bb542853b7152ca6c4b4ee3904cf64e7))
* ensure keyvisual is only rendered sagw home ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* ensure rendering of fg logo ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* fixing html and bottom spacing of last rte-block ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* fixing logo links, adding domain name ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* implement redirects ([608f9f1](https://github.com/ch-sagw/sagw/commit/608f9f10233e5d2a52a8c0feebc1b9461e25ae99))
* implement redirects security safe-guards ([608f9f1](https://github.com/ch-sagw/sagw/commit/608f9f10233e5d2a52a8c0feebc1b9461e25ae99))
* implement sitemap generation ([bece220](https://github.com/ch-sagw/sagw/commit/bece220397ef49ecd7203091c42c3e87e6325cd9))
* implement subtle view transitions ([#995](https://github.com/ch-sagw/sagw/issues/995)) ([ae09b81](https://github.com/ch-sagw/sagw/commit/ae09b810eb9b85f883e3f66b4716fef806f69cac))
* implementation of reworked cache invalidation ([8734454](https://github.com/ch-sagw/sagw/commit/87344545bb542853b7152ca6c4b4ee3904cf64e7))
* modifying display of date in event list entry ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* modifying webfont to allow tnum font feature setting ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* removing blue, cyan and sky from theming options ([#974](https://github.com/ch-sagw/sagw/issues/974)) ([a62b08c](https://github.com/ch-sagw/sagw/commit/a62b08c164aa893b611379b327e68068096f186c))
* reworking desktop header animation ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* seed default tenant data on creation, delete collections on tenant deletion ([0e41789](https://github.com/ch-sagw/sagw/commit/0e417892eeb25765e1de4f87d2599952caf9fc3e))
* seed default tenant data on creation, delete collections on tenant deletion ([#975](https://github.com/ch-sagw/sagw/issues/975)) ([0e41789](https://github.com/ch-sagw/sagw/commit/0e417892eeb25765e1de4f87d2599952caf9fc3e))
* using getServerSideURL instead of env var value ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))


### Bug Fixes

* add suffix on upload file names ([9d74f84](https://github.com/ch-sagw/sagw/commit/9d74f846a9ce536a2705c52d6b91f3eb038b1eae))
* chore commit to trigger a test deployment ([8b4543a](https://github.com/ch-sagw/sagw/commit/8b4543ac30fea4c708aaed335ee23bc452218094))
* fix issue for svg rendering in html converter ([39cb25c](https://github.com/ch-sagw/sagw/commit/39cb25c5fa2941786009fdcc68a229aa93dd474f))
* make sure to return vercel injected host if available ([58e44ae](https://github.com/ch-sagw/sagw/commit/58e44ae6c7d261eb6190749db4bd73d249727778))
* remove current cache invalidation implementation ([8734454](https://github.com/ch-sagw/sagw/commit/87344545bb542853b7152ca6c4b4ee3904cf64e7))
* remove current cache invalidation implementation ([#991](https://github.com/ch-sagw/sagw/issues/991)) ([107f93a](https://github.com/ch-sagw/sagw/commit/107f93a2e8f0671b77f9263c1cc529e5477c8bb2))
* render h2 for people teaser name ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* render links including host ([58e44ae](https://github.com/ch-sagw/sagw/commit/58e44ae6c7d261eb6190749db4bd73d249727778))
* render links including host ([#978](https://github.com/ch-sagw/sagw/issues/978)) ([58e44ae](https://github.com/ch-sagw/sagw/commit/58e44ae6c7d261eb6190749db4bd73d249727778))
* set noindex on all non-prod pages ([#1007](https://github.com/ch-sagw/sagw/issues/1007)) ([311fb2c](https://github.com/ch-sagw/sagw/commit/311fb2cde53978b381d3557ba3273c2337d5c2ec))
* try to fix export issue on vercel ([#972](https://github.com/ch-sagw/sagw/issues/972)) ([ce283d5](https://github.com/ch-sagw/sagw/commit/ce283d54e90be7a149f52e5a29fa44ee334fd4d4))
* try to fix url host ([58e44ae](https://github.com/ch-sagw/sagw/commit/58e44ae6c7d261eb6190749db4bd73d249727778))
* use &lt;a&gt; instead of &lt;Link&gt; for downloads ([47744c1](https://github.com/ch-sagw/sagw/commit/47744c107a4459453063097c46f3e7ce427105c8))
* use content-disposition and proper quoting for filenames to get arround download issues ([47744c1](https://github.com/ch-sagw/sagw/commit/47744c107a4459453063097c46f3e7ce427105c8))
* use force-static ([9a97784](https://github.com/ch-sagw/sagw/commit/9a97784b6c00bb775a22c83795640d1b5af76351))


### Style

* avoid large spacing below publications overview ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* fixing dark version of sago logo ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* fixing keyvisual placement in small viewport ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))
* re-adding desired 404 error icon ([8468290](https://github.com/ch-sagw/sagw/commit/846829038905c5d9e5390270e95862a6877be955))


### Test

* add story with rte content ([39cb25c](https://github.com/ch-sagw/sagw/commit/39cb25c5fa2941786009fdcc68a229aa93dd474f))
* add tests for fe rendering of external urls and email addresses ([39cb25c](https://github.com/ch-sagw/sagw/commit/39cb25c5fa2941786009fdcc68a229aa93dd474f))
* add vrt for various backend rendered pages ([9d74f84](https://github.com/ch-sagw/sagw/commit/9d74f846a9ce536a2705c52d6b91f3eb038b1eae))
* add vrt for various backend rendered pages ([#984](https://github.com/ch-sagw/sagw/issues/984)) ([9d74f84](https://github.com/ch-sagw/sagw/commit/9d74f846a9ce536a2705c52d6b91f3eb038b1eae))
* make safeguard tests for sagw and non-sagw ([608f9f1](https://github.com/ch-sagw/sagw/commit/608f9f10233e5d2a52a8c0feebc1b9461e25ae99))
* only log cache-invalidation for cache-invalidation-logs ([#998](https://github.com/ch-sagw/sagw/issues/998)) ([e9398b1](https://github.com/ch-sagw/sagw/commit/e9398b1bc2f09af4ccd5e37c817f68c22b627cde))
* write tests for new cache implementation ([8734454](https://github.com/ch-sagw/sagw/commit/87344545bb542853b7152ca6c4b4ee3904cf64e7))
* write tests for sitemap generation ([bece220](https://github.com/ch-sagw/sagw/commit/bece220397ef49ecd7203091c42c3e87e6325cd9))
* write tests for static site generation ([bece220](https://github.com/ch-sagw/sagw/commit/bece220397ef49ecd7203091c42c3e87e6325cd9))

## [0.40.0](https://github.com/ch-sagw/sagw/compare/v0.39.0...v0.40.0) (2026-03-31)


### Chore

* define homeLink as optional in footer.component as well ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* **deps-dev:** bump the development-dependencies group across 1 directory with 19 updates ([#934](https://github.com/ch-sagw/sagw/issues/934)) ([4ab7e24](https://github.com/ch-sagw/sagw/commit/4ab7e2417a604b25241be86406f5be3a4dd9ac67))
* **deps:** bump the production-dependencies group across 1 directory with 17 updates ([#933](https://github.com/ch-sagw/sagw/issues/933)) ([cfaa85f](https://github.com/ch-sagw/sagw/commit/cfaa85fa4111794bac276a3a47e3cfbc141b84e5))
* removing div wrapper around publicationsOverviewBlock and publicationsTeasersBlock ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))


### Features

* adding fg logo in footer ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding first draft of keyvisual for homepage ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding homeLink property to RenderFooter ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding image border and new reference screenshots ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding image border and new reference screenshots ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding keyvisual base implementation ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* ensure keyvisual is only rendered sagw home ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* ensure rendering of fg logo ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* implement error page ([01620fe](https://github.com/ch-sagw/sagw/commit/01620fef32b338d4299b5084f978cacf4930c97f))
* integrate tracking ([#952](https://github.com/ch-sagw/sagw/issues/952)) ([4adcee7](https://github.com/ch-sagw/sagw/commit/4adcee71369ce93597200f858b0758f5c3361a8a))
* replacing homepage teaser network picto ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))


### Bug Fixes

* hide form title/subtitle if direct sibling of hero ([01620fe](https://github.com/ch-sagw/sagw/commit/01620fef32b338d4299b5084f978cacf4930c97f))
* only show notification if enabled ([#950](https://github.com/ch-sagw/sagw/issues/950)) ([6d0d2c2](https://github.com/ch-sagw/sagw/commit/6d0d2c2fa9ed65ed800d7ec93aac1db07dc20f2e))
* removing obsolete dash replace ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* rewrite brevo integration to fix various issues ([80311b7](https://github.com/ch-sagw/sagw/commit/80311b766faa1dec0fecd34e567c78930f45f29d))
* rewrite brevo integration to fix various issues ([#948](https://github.com/ch-sagw/sagw/issues/948)) ([80311b7](https://github.com/ch-sagw/sagw/commit/80311b766faa1dec0fecd34e567c78930f45f29d))
* support section without title/subtitle ([01620fe](https://github.com/ch-sagw/sagw/commit/01620fef32b338d4299b5084f978cacf4930c97f))


### Refactor

* adapting breadcrumb behaviour ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))


### Style

* adding additional section title wrapper ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding bottom margin to breadcrumb ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding bottom padding for sub navigation before large ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding styling exception to fix tests ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* changing hover/focus style for filters ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* limit title and leadtext width for vertical section title block ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))


### Test

* adding new reference screenshots ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding new reference screenshots ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* adding new reference screenshots ([3e1a486](https://github.com/ch-sagw/sagw/commit/3e1a48665784ea9811e84e300b45ce729f4d477b))
* delete user after regular newsletter send ([80311b7](https://github.com/ch-sagw/sagw/commit/80311b766faa1dec0fecd34e567c78930f45f29d))

## [0.39.0](https://github.com/ch-sagw/sagw/compare/v0.38.2...v0.39.0) (2026-03-25)


### Features

* implement article export ([#911](https://github.com/ch-sagw/sagw/issues/911)) ([4643d71](https://github.com/ch-sagw/sagw/commit/4643d71c627d797e6a4ad2a0b994a27866c077ef))


### Bug Fixes

* fix field access on meta fields to prevent lang-copy error ([b809882](https://github.com/ch-sagw/sagw/commit/b809882c81561adde9e374ee62084fc782c437bf))
* make unique slug on page copy to prevent page copy error, add test ([b809882](https://github.com/ch-sagw/sagw/commit/b809882c81561adde9e374ee62084fc782c437bf))


### Test

* add test for proper language copy ([b809882](https://github.com/ch-sagw/sagw/commit/b809882c81561adde9e374ee62084fc782c437bf))

## [0.38.2](https://github.com/ch-sagw/sagw/compare/v0.38.1...v0.38.2) (2026-03-06)


### Bug Fixes

* set proper env var on prod-release test ([eb988e0](https://github.com/ch-sagw/sagw/commit/eb988e0b887fbea606229b0f603f549bb067ffd8))

## [0.38.1](https://github.com/ch-sagw/sagw/compare/v0.38.0...v0.38.1) (2026-03-06)


### Chore

* move resend to envs ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))


### Documentation

* add brevo ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* remove oboslete key ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))


### Bug Fixes

* better format mail ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))


### Test

* add debug logs ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* add more debugs ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* add safety timeouts ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* remove debugs ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* try to fix test ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))
* write e2e tests for contact form / newsletter submission flow ([5661306](https://github.com/ch-sagw/sagw/commit/56613064199cb91361547facdd894171a693606b))

## [0.38.0](https://github.com/ch-sagw/sagw/compare/v0.37.0...v0.38.0) (2026-03-05)


### Chore

* **deps:** bump the production-dependencies group across 1 directory with 14 updates ([#891](https://github.com/ch-sagw/sagw/issues/891)) ([d26a15b](https://github.com/ch-sagw/sagw/commit/d26a15ba5da7c14aadfabc6ff10a7f8210d29f46))


### Features

* adding header logo markup and styling for sslas, sago and sgtk ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* adding placeholder files for additional header logos ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* adding tel link for cta contact ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* fixing footnote styling and structure ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* render email address for cta button in cta contact component ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))


### Bug Fixes

* exclude current publication from publication teasers ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* fix invalid date, do not format date twice ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* make sure that payload's slug generation respects umlauts ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* make sure time/date is rendered in the correct timezone ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* make theme selection mandatory, only render sagw theme for sagw tenant ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* properly render time in lea's flavour ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* remove cron job to unpublish past event detail pages ([#897](https://github.com/ch-sagw/sagw/issues/897)) ([de94c53](https://github.com/ch-sagw/sagw/commit/de94c53502d62a2c21f3311fbef819423b233d7e))
* render optional link in form ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))


### Style

* adding focus/hover style to links in footer contact block ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* adding subtle inset border for images ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* fixing caption placement and image src for content image ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* reducing size of homepage illustrations between large and ultra ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* removing stroke definition for home teaser svgs ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* setting footer titles to bold ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))
* use --grid-gutter instead of --inside-elements-m for consent banner padding ([16b6511](https://github.com/ch-sagw/sagw/commit/16b6511ddc3f3bf37d4bc85663974a2283a5001f))


### Test

* fix be tests ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))
* fix fe tests ([cec2ac2](https://github.com/ch-sagw/sagw/commit/cec2ac2549b508abab2824b0c640f27eae068665))

## [0.37.0](https://github.com/ch-sagw/sagw/compare/v0.36.0...v0.37.0) (2026-02-23)


### Features

* unpublish past event detail pages via cron job ([4000a46](https://github.com/ch-sagw/sagw/commit/4000a46ffa7220b1658634b8f9a3b6c918030bdc))
* unpublish past event detail pages via cron job ([#846](https://github.com/ch-sagw/sagw/issues/846)) ([4000a46](https://github.com/ch-sagw/sagw/commit/4000a46ffa7220b1658634b8f9a3b6c918030bdc))


### Test

* add tests for unpubishing events ([4000a46](https://github.com/ch-sagw/sagw/commit/4000a46ffa7220b1658634b8f9a3b6c918030bdc))
* write test for job execution ([4000a46](https://github.com/ch-sagw/sagw/commit/4000a46ffa7220b1658634b8f9a3b6c918030bdc))

## [0.36.0](https://github.com/ch-sagw/sagw/compare/v0.35.4...v0.36.0) (2026-02-23)


### Features

* is temporarily commenting csp headers ([#843](https://github.com/ch-sagw/sagw/issues/843)) ([f03befd](https://github.com/ch-sagw/sagw/commit/f03befdb4ee5dd311cb1fb6d7c0bc655dca8b35d))
* is temporarily commenting out csp headers ([f03befd](https://github.com/ch-sagw/sagw/commit/f03befdb4ee5dd311cb1fb6d7c0bc655dca8b35d))
* removing obsolete console log ([f03befd](https://github.com/ch-sagw/sagw/commit/f03befdb4ee5dd311cb1fb6d7c0bc655dca8b35d))

## [0.35.4](https://github.com/ch-sagw/sagw/compare/v0.35.3...v0.35.4) (2026-02-23)


### Bug Fixes

* adding breadcrumb data to all hero types ([0fa3caf](https://github.com/ch-sagw/sagw/commit/0fa3cafd59d3a82116a60a81fb0da3aaa2e01e1f))
* adding breadcrumb data to all hero types ([#811](https://github.com/ch-sagw/sagw/issues/811)) ([0fa3caf](https://github.com/ch-sagw/sagw/commit/0fa3cafd59d3a82116a60a81fb0da3aaa2e01e1f))
* correcting class mapping and adding new reference screenshots ([4abd346](https://github.com/ch-sagw/sagw/commit/4abd346aba57d954abf354cd3e2016db894d3824))
* correcting class mapping and adding new reference screenshots ([#807](https://github.com/ch-sagw/sagw/issues/807)) ([4abd346](https://github.com/ch-sagw/sagw/commit/4abd346aba57d954abf354cd3e2016db894d3824))


### Style

* fixing footnote padding and row-gap ([2091184](https://github.com/ch-sagw/sagw/commit/209118463438540a59baebcbccc86d0d203b0e7d))

## [0.35.3](https://github.com/ch-sagw/sagw/compare/v0.35.2...v0.35.3) (2026-02-23)


### Bug Fixes

* add force-dynamic ([a9f1c4b](https://github.com/ch-sagw/sagw/commit/a9f1c4be2a73d4a1ed12c97f15be0f00fea94aba))

## [0.35.2](https://github.com/ch-sagw/sagw/compare/v0.35.1...v0.35.2) (2026-02-23)


### Bug Fixes

* disable cache ([c230225](https://github.com/ch-sagw/sagw/commit/c2302251acf8e3566005964b5dc4d9b12e3d6db7))

## [0.35.1](https://github.com/ch-sagw/sagw/compare/v0.35.0...v0.35.1) (2026-02-23)


### Bug Fixes

* remove date option from status message ([0ab3784](https://github.com/ch-sagw/sagw/commit/0ab37849ec5f57e3a37f2e717013166e6349cfb2))

## [0.35.0](https://github.com/ch-sagw/sagw/compare/v0.34.2...v0.35.0) (2026-02-22)


### Features

* fixing structural issue with duplicated main element ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* increasing depth in fetchOtherPagesData ([#808](https://github.com/ch-sagw/sagw/issues/808)) ([e10bcfb](https://github.com/ch-sagw/sagw/commit/e10bcfb41065ca9c55b22973cf37661d3ee28e59))


### Bug Fixes

* adding breadcrumb data to all hero types ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* fix cache invalidation issue for status message ([#823](https://github.com/ch-sagw/sagw/issues/823)) ([ca924b8](https://github.com/ch-sagw/sagw/commit/ca924b8fcf9d3f71d9f08fba45082f09725e2f91))
* remove obsolete domain field in tenant config ([#817](https://github.com/ch-sagw/sagw/issues/817)) ([3c1fb9c](https://github.com/ch-sagw/sagw/commit/3c1fb9c42a996c316fae4d783d079813a6b05d9c))


### Style

* adding exception styling for export button ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* changing subtitle style of home teaser ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* creating all hero exceptions ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* fixing navigation info block and nav in ultra ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))
* reworking paddings to match design as baseline ([e6bb214](https://github.com/ch-sagw/sagw/commit/e6bb2146f9099f9a3d6d01f9a3295472785e433d))

## [0.34.2](https://github.com/ch-sagw/sagw/compare/v0.34.1...v0.34.2) (2026-02-21)


### Bug Fixes

* fix strange cache invalidation issue and add test ([7e4f323](https://github.com/ch-sagw/sagw/commit/7e4f323e9c72311e1b74168130f6bb113985ab6e))
* fix strange cache invalidation issue and add test ([#818](https://github.com/ch-sagw/sagw/issues/818)) ([7e4f323](https://github.com/ch-sagw/sagw/commit/7e4f323e9c72311e1b74168130f6bb113985ab6e))
* make sure cache is not invalidated on auto-save ([7e4f323](https://github.com/ch-sagw/sagw/commit/7e4f323e9c72311e1b74168130f6bb113985ab6e))


### Test

* stabilize tests which are repeatetly failing ([7e4f323](https://github.com/ch-sagw/sagw/commit/7e4f323e9c72311e1b74168130f6bb113985ab6e))

## [0.34.1](https://github.com/ch-sagw/sagw/compare/v0.34.0...v0.34.1) (2026-02-20)


### Chore

* disable csp ([a2af01f](https://github.com/ch-sagw/sagw/commit/a2af01fdbfc4907ecb7ac20f38d8906d65339cdc))
* enable csp again ([13e0e14](https://github.com/ch-sagw/sagw/commit/13e0e140128e5aaed24e3f9df87ac0d765b11c3b))


### Bug Fixes

* sort institutes by name ([#810](https://github.com/ch-sagw/sagw/issues/810)) ([0c85e5f](https://github.com/ch-sagw/sagw/commit/0c85e5f10418f37174502ec72689ada4657859cc))

## [0.34.0](https://github.com/ch-sagw/sagw/compare/v0.33.0...v0.34.0) (2026-02-13)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 8 updates ([#793](https://github.com/ch-sagw/sagw/issues/793)) ([59dabb4](https://github.com/ch-sagw/sagw/commit/59dabb4f9a7349a48015e9720e08b18051d6fb51))


### Features

* adding hero option for image in payload ([55ea0e1](https://github.com/ch-sagw/sagw/commit/55ea0e187706b07894020c70b373be1a30d5d0a4))
* preserve nbsp on paste ([#799](https://github.com/ch-sagw/sagw/issues/799)) ([9096bab](https://github.com/ch-sagw/sagw/commit/9096babc488b9c860a05bf4948a9f817d1cf365c))
* validate sagw page slug and make sure it does not exist as tenant slug ([#796](https://github.com/ch-sagw/sagw/issues/796)) ([e585029](https://github.com/ch-sagw/sagw/commit/e585029475df20b4f08dd4b2f3b1ed1da97143ed))


### Bug Fixes

* adding helper to get theme name and move rendering of class to body tag ([41ca889](https://github.com/ch-sagw/sagw/commit/41ca88967e65d72c0e02a6a23c0fa87696326b85))
* only allow hero alignement on magazine pages ([#800](https://github.com/ch-sagw/sagw/issues/800)) ([102aa89](https://github.com/ch-sagw/sagw/commit/102aa891dae13e409463876400690e0fb214a1b9))

## [0.33.0](https://github.com/ch-sagw/sagw/compare/v0.32.2...v0.33.0) (2026-02-11)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 19 updates ([#777](https://github.com/ch-sagw/sagw/issues/777)) ([5f17e28](https://github.com/ch-sagw/sagw/commit/5f17e28028057fe79c4155ee6a81f5480c617c1b))
* **deps:** bump the production-dependencies group across 1 directory with 6 updates ([#772](https://github.com/ch-sagw/sagw/issues/772)) ([29c2419](https://github.com/ch-sagw/sagw/commit/29c24196f0d5e9856e1d7534bb14592f7f8302b7))
* **deps:** bump webpack from 5.102.1 to 5.105.0 ([#771](https://github.com/ch-sagw/sagw/issues/771)) ([239eccd](https://github.com/ch-sagw/sagw/commit/239eccd97009d85b184303bdb2a592588d111732))
* fixing Metanavigation label ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* update nextjs ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* update payload to v3.75.0 ([#770](https://github.com/ch-sagw/sagw/issues/770)) ([2e6a12f](https://github.com/ch-sagw/sagw/commit/2e6a12feca5cb4724aea9f2f8baf110709a795a2))


### Features

* adding additional theme configs ([3859bd2](https://github.com/ch-sagw/sagw/commit/3859bd25c6ceff79fc42fc6c6adec9b8eb9f9793))
* adding csp headers to next.config ([#765](https://github.com/ch-sagw/sagw/issues/765)) ([fbf401d](https://github.com/ch-sagw/sagw/commit/fbf401d8f7990fcc49d4fbd945c9cb7365ee6fef))
* adding theme preview images ([3859bd2](https://github.com/ch-sagw/sagw/commit/3859bd25c6ceff79fc42fc6c6adec9b8eb9f9793))
* **be:** adding hero option for image in payload ([00a4bdd](https://github.com/ch-sagw/sagw/commit/00a4bdd6a42a861faab706a9bc8366db459ea87b))
* **be:** removing obsolete comma in image config file ([00a4bdd](https://github.com/ch-sagw/sagw/commit/00a4bdd6a42a861faab706a9bc8366db459ea87b))
* enable french ([#773](https://github.com/ch-sagw/sagw/issues/773)) ([fc5a9d5](https://github.com/ch-sagw/sagw/commit/fc5a9d514e2550d4a6bf94f15498a7fa378f4921))
* implement proper url generation for langnav links ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* move language strings to i18n ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* pass selected lang from langnav to header ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* properly render meta-data ([4acc36a](https://github.com/ch-sagw/sagw/commit/4acc36a6a4f01495616dc7cf48a1c9852a50b3fb))
* properly render related teasers on project pages ([bf9c4d4](https://github.com/ch-sagw/sagw/commit/bf9c4d44146ccab681cf9830d99d283cebefcef6))
* properly render related teasers on project pages ([#761](https://github.com/ch-sagw/sagw/issues/761)) ([bf9c4d4](https://github.com/ch-sagw/sagw/commit/bf9c4d44146ccab681cf9830d99d283cebefcef6))


### Bug Fixes

* add missing  localeUrls ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt assets level field labels and descriptions from stella ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt block level field labels and descriptions from stella ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt global content field labels and descriptions from stella ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt i18n field labels and descriptions from stella ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt order of fields ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* adopt page level field labels and descriptions from stella ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* allow em-dash and en-dash in rte fields ([4acc36a](https://github.com/ch-sagw/sagw/commit/4acc36a6a4f01495616dc7cf48a1c9852a50b3fb))
* **be:** ensure unique slug within tenant, and not over all tenants ([3fd3ca1](https://github.com/ch-sagw/sagw/commit/3fd3ca1e55c0488ec4bad956286e196f739cc041))
* **be:** fix nbsp and softhyphen in client components ([73063a0](https://github.com/ch-sagw/sagw/commit/73063a04928125b1104d10f045203216bef93342))
* downgrade jsdom ([#792](https://github.com/ch-sagw/sagw/issues/792)) ([6428cd6](https://github.com/ch-sagw/sagw/commit/6428cd628ff2ea57fc4510f811e54d7e10196be6))
* fix nbsp and softhyphen in client components, write tests ([#775](https://github.com/ch-sagw/sagw/issues/775)) ([73063a0](https://github.com/ch-sagw/sagw/commit/73063a04928125b1104d10f045203216bef93342))
* fix typos and add missing labels ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* invalidate cache properly on test-env ([8229a14](https://github.com/ch-sagw/sagw/commit/8229a1462947bb8d12cce6e6bf358067b53a79a8))
* make parent page and navigation title mandatory ([686bd01](https://github.com/ch-sagw/sagw/commit/686bd0124761343646327535cd896d92fa0f7a31))
* make seo data required ([4acc36a](https://github.com/ch-sagw/sagw/commit/4acc36a6a4f01495616dc7cf48a1c9852a50b3fb))
* properly render date/time in different languages, add tests ([4acc36a](https://github.com/ch-sagw/sagw/commit/4acc36a6a4f01495616dc7cf48a1c9852a50b3fb))
* set hero color default values for overviews and details ([4acc36a](https://github.com/ch-sagw/sagw/commit/4acc36a6a4f01495616dc7cf48a1c9852a50b3fb))
* trigger test deployment ([520e1e8](https://github.com/ch-sagw/sagw/commit/520e1e873b76565f1ce43947824b3bc2becc9bde))
* trigger test deployment ([48a856c](https://github.com/ch-sagw/sagw/commit/48a856c411705482aa47523059eae7c1ded49599))


### Style

* **fe:** enforcing word-break to stabilize layout ([00a4bdd](https://github.com/ch-sagw/sagw/commit/00a4bdd6a42a861faab706a9bc8366db459ea87b))


### Test

* add tests for langnav links generation ([54bb1b2](https://github.com/ch-sagw/sagw/commit/54bb1b232a93dfb77f80162dd6c56d507f8f0f91))
* **fe:** add rendering tests for softhyphen ([73063a0](https://github.com/ch-sagw/sagw/commit/73063a04928125b1104d10f045203216bef93342))
* fix all tests ([686bd01](https://github.com/ch-sagw/sagw/commit/686bd0124761343646327535cd896d92fa0f7a31))
* write extensive tests for teaser rendering ([bf9c4d4](https://github.com/ch-sagw/sagw/commit/bf9c4d44146ccab681cf9830d99d283cebefcef6))
* write reliable tests for slug validation ([3fd3ca1](https://github.com/ch-sagw/sagw/commit/3fd3ca1e55c0488ec4bad956286e196f739cc041))

## [0.32.2](https://github.com/ch-sagw/sagw/compare/v0.32.1...v0.32.2) (2026-01-27)


### Bug Fixes

* add logging for sagw tenant info ([4ff8e75](https://github.com/ch-sagw/sagw/commit/4ff8e75f39250d289d5eba12ef3c068c36334c1b))

## [0.32.1](https://github.com/ch-sagw/sagw/compare/v0.32.0...v0.32.1) (2026-01-27)


### Bug Fixes

* downgrade jsdom ([6b61a6d](https://github.com/ch-sagw/sagw/commit/6b61a6d06926c66be744789e0c1abfd273bfe141))

## [0.32.0](https://github.com/ch-sagw/sagw/compare/v0.31.0...v0.32.0) (2026-01-27)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 19 updates ([#714](https://github.com/ch-sagw/sagw/issues/714)) ([3ceac45](https://github.com/ch-sagw/sagw/commit/3ceac4521fcdd9366993c0b13c2d738fb9b1aebf))
* **deps:** bump lodash from 4.17.21 to 4.17.23 ([#724](https://github.com/ch-sagw/sagw/issues/724)) ([6745902](https://github.com/ch-sagw/sagw/commit/6745902e1060fe73f3dcb67fe11e9836a320efe1))
* **deps:** bump the production-dependencies group across 1 directory with 10 updates ([#713](https://github.com/ch-sagw/sagw/issues/713)) ([f01f20a](https://github.com/ch-sagw/sagw/commit/f01f20a1785bd0cce12f9f4d47347e2eba10e627))
* **deps:** bump the production-dependencies group with 12 updates ([#725](https://github.com/ch-sagw/sagw/issues/725)) ([86c4cc1](https://github.com/ch-sagw/sagw/commit/86c4cc1b652c4646d3dcac2eb5e00ed4ca322e6c))


### Features

* implement newsletter registration flow ([f251149](https://github.com/ch-sagw/sagw/commit/f2511494339d2d72282c12058da53fff1ab72483))

## [0.31.0](https://github.com/ch-sagw/sagw/compare/v0.30.2...v0.31.0) (2026-01-21)


### Documentation

* remove todo ([dafcfcc](https://github.com/ch-sagw/sagw/commit/dafcfcc7a0d16aceb85f64b9393e47e0bcdbee6f))


### Features

* adding publication teaser and publication overview components ([3c9588f](https://github.com/ch-sagw/sagw/commit/3c9588ff7ecc5386904dfe44ada7085ad9851d72))


### Bug Fixes

* fix home link rendering ([dafcfcc](https://github.com/ch-sagw/sagw/commit/dafcfcc7a0d16aceb85f64b9393e47e0bcdbee6f))
* translate hidden menu label ([dafcfcc](https://github.com/ch-sagw/sagw/commit/dafcfcc7a0d16aceb85f64b9393e47e0bcdbee6f))

## [0.30.2](https://github.com/ch-sagw/sagw/compare/v0.30.1...v0.30.2) (2026-01-21)


### Bug Fixes

* make sure process.env.env is prod on vercel ([f02af1a](https://github.com/ch-sagw/sagw/commit/f02af1a8061f3ffe5bf16d8b302c1975bed510ac))

## [0.30.1](https://github.com/ch-sagw/sagw/compare/v0.30.0...v0.30.1) (2026-01-21)


### Chore

* log cache invalidation on prod ([5c72e78](https://github.com/ch-sagw/sagw/commit/5c72e784c80db6b0b4b6b23a7c8b8bef8f11cb1b))


### Bug Fixes

* export env ([b5734b5](https://github.com/ch-sagw/sagw/commit/b5734b5d62acb6d2966c2044e9a4fbcc33153d2b))

## [0.30.0](https://github.com/ch-sagw/sagw/compare/v0.29.0...v0.30.0) (2026-01-19)


### Features

* improving cache invalidation ([6dd5b9d](https://github.com/ch-sagw/sagw/commit/6dd5b9d5c732ddfed91da467558e551fa9c6a783))

## [0.29.0](https://github.com/ch-sagw/sagw/compare/v0.28.0...v0.29.0) (2026-01-17)


### Chore

* update payload and nextjs ([#712](https://github.com/ch-sagw/sagw/issues/712)) ([53ce77a](https://github.com/ch-sagw/sagw/commit/53ce77abede74d8151788b67e67ceac4087842e8))


### Features

* implement admin-ui preview ([#710](https://github.com/ch-sagw/sagw/issues/710)) ([e9146fd](https://github.com/ch-sagw/sagw/commit/e9146fdf399291410cda766c08bbcbde99384bd8))

## [0.28.0](https://github.com/ch-sagw/sagw/compare/v0.27.0...v0.28.0) (2026-01-17)


### Features

* adding adapted webfonts and font layout features ([7f062ec](https://github.com/ch-sagw/sagw/commit/7f062ec7363c5cd43feee2b09183cf13aab3e6cb))
* adding basic favicon integration ([#706](https://github.com/ch-sagw/sagw/issues/706)) ([9d640f2](https://github.com/ch-sagw/sagw/commit/9d640f2efbaff002b5bf07652dc4a6c124374b97))
* adding homepage teaser pictos ([e9381cf](https://github.com/ch-sagw/sagw/commit/e9381cf3e12a92b8bd266e633d622ce360e142ed))
* adding images for teaser components ([9b43d70](https://github.com/ch-sagw/sagw/commit/9b43d701da5c4b51c8e3a6954ac0ec39f7e9875d))
* adding skiplinks global component ([7016b7a](https://github.com/ch-sagw/sagw/commit/7016b7ad77de526ce7df9bc8061c4d185a0953bb))
* implementing hidden until found for accordion content ([7216189](https://github.com/ch-sagw/sagw/commit/721618984fb1ac3aa2c99d3d7d68a5f09a4b8c5a))
* implementing hidden until found for accordion content ([#700](https://github.com/ch-sagw/sagw/issues/700)) ([7216189](https://github.com/ch-sagw/sagw/commit/721618984fb1ac3aa2c99d3d7d68a5f09a4b8c5a))
* removing underline rte option ([cc164ac](https://github.com/ch-sagw/sagw/commit/cc164acfff02990ffeacc225f4f27501ec91f286))
* removing underline rte option ([#702](https://github.com/ch-sagw/sagw/issues/702)) ([cc164ac](https://github.com/ch-sagw/sagw/commit/cc164acfff02990ffeacc225f4f27501ec91f286))


### Bug Fixes

* correcting position of first p in rte if there is no title ([12ffd3e](https://github.com/ch-sagw/sagw/commit/12ffd3e72e6c32158f3b8550f30f3f24b7d90101))
* correcting position of first p in rte if there is no title ([#684](https://github.com/ch-sagw/sagw/issues/684)) ([12ffd3e](https://github.com/ch-sagw/sagw/commit/12ffd3e72e6c32158f3b8550f30f3f24b7d90101))
* fix i18n path resolving issue ([b2016e8](https://github.com/ch-sagw/sagw/commit/b2016e8b5eff34d126487861fe6dc7868c8cb8de))
* fix i18n path resolving issue ([#709](https://github.com/ch-sagw/sagw/issues/709)) ([b2016e8](https://github.com/ch-sagw/sagw/commit/b2016e8b5eff34d126487861fe6dc7868c8cb8de))
* modifying file size text in download text ([79f6587](https://github.com/ch-sagw/sagw/commit/79f6587f77c901af34f27157ea76ce08994b6da8))
* modifying file size text in download text ([#701](https://github.com/ch-sagw/sagw/issues/701)) ([79f6587](https://github.com/ch-sagw/sagw/commit/79f6587f77c901af34f27157ea76ce08994b6da8))
* transforming timestamp to time/text ([19b177b](https://github.com/ch-sagw/sagw/commit/19b177b591930b3fea283ac8f7b31eacf92d1934))

## [0.27.0](https://github.com/ch-sagw/sagw/compare/v0.26.0...v0.27.0) (2026-01-10)


### Features

* implement linking ([aeb3a2f](https://github.com/ch-sagw/sagw/commit/aeb3a2fab1e172ca0fc738f16f5c2505f6de61b7))
* implement revalidatePath / cache invalidation ([aeb3a2f](https://github.com/ch-sagw/sagw/commit/aeb3a2fab1e172ca0fc738f16f5c2505f6de61b7))
* implement static page generation ([aeb3a2f](https://github.com/ch-sagw/sagw/commit/aeb3a2fab1e172ca0fc738f16f5c2505f6de61b7))


### Test

* write tests for cache invalidation ([aeb3a2f](https://github.com/ch-sagw/sagw/commit/aeb3a2fab1e172ca0fc738f16f5c2505f6de61b7))
* write tests for linking ([aeb3a2f](https://github.com/ch-sagw/sagw/commit/aeb3a2fab1e172ca0fc738f16f5c2505f6de61b7))

## [0.26.0](https://github.com/ch-sagw/sagw/compare/v0.25.0...v0.26.0) (2025-12-10)


### Features

* **payload:** hide nav level1 link if subnav-items are present (header config) ([e5444dd](https://github.com/ch-sagw/sagw/commit/e5444dd878ddb173f63bc2a4901e0a3b7735ceab))
* **payload:** organisation of fields in tabs where appropriately ([19da19c](https://github.com/ch-sagw/sagw/commit/19da19cef6ff150cbdc3dc1bab84c479fe84cb00))
* **payload:** use rows to layout fields appropriately ([19da19c](https://github.com/ch-sagw/sagw/commit/19da19cef6ff150cbdc3dc1bab84c479fe84cb00))


### Test

* **payload:** add breadcrumb tests for french ([54a3090](https://github.com/ch-sagw/sagw/commit/54a3090e2ae946c3d9915a0e51d2e0029e5db80f))
* **payload:** add test for people full name ([54a3090](https://github.com/ch-sagw/sagw/commit/54a3090e2ae946c3d9915a0e51d2e0029e5db80f))
* **payload:** add test for tenant name validation ([54a3090](https://github.com/ch-sagw/sagw/commit/54a3090e2ae946c3d9915a0e51d2e0029e5db80f))
* remove accidently lines ([609f528](https://github.com/ch-sagw/sagw/commit/609f5286c54e67050ef78200847cd0f62abdac10))
* try to fix test ([ef0673e](https://github.com/ch-sagw/sagw/commit/ef0673e6270c5a7767da33d24bb9276a748e1c11))

## [0.25.0](https://github.com/ch-sagw/sagw/compare/v0.24.0...v0.25.0) (2025-12-05)


### Chore

* adding NEXT_PUBLIC_GUMLET_URL to local, test and prod example env files ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* additional sample content for credits and caption ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* **be:** remove obsolete div wrappers ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* correcting duplicated if statement ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* **deps:** update dev-deps, update playwright images ([22dc60e](https://github.com/ch-sagw/sagw/commit/22dc60e2ff9d92d3689913508f1e5328d63565fa))
* **deps:** update sentry, nextjs, payload ([22dc60e](https://github.com/ch-sagw/sagw/commit/22dc60e2ff9d92d3689913508f1e5328d63565fa))
* **deps:** update zod, resend, js-yaml, increase webserver timeout ([22dc60e](https://github.com/ch-sagw/sagw/commit/22dc60e2ff9d92d3689913508f1e5328d63565fa))
* fixing alignment property name in seed tenantData ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* fixing file naming by capitalizing ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* remove orphaned screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* remove unneeded sample images ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* removing figure component files ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* update deps ([22dc60e](https://github.com/ch-sagw/sagw/commit/22dc60e2ff9d92d3689913508f1e5328d63565fa))
* updated package.lock after npm install ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))


### Features

* adding additional image variants ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding alignment property to video block ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding consent check and message into video component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding defaultDecoratorNoPadding to stories files ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding duration label and applying fixes to please Safari ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding example images and playing around ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding figure block ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding figure compontent variants ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding forward ref for button component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding gumlet url properties to image src value as well ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding gumlet video player component as dependency ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding image component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding missing srcValue definition ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding missing type definitions in Image.tsx ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding missing type definitions in Image.tsx ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new image block module files ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new image source and example text ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding no-js behaviour for image display ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding noJsScript helper ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding onlad functionality for image ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding payload field description for image ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding video and image to RenderBlocks ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding video block component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding video component improvements ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* **be:** add bibliographic reference component ([71c315f](https://github.com/ch-sagw/sagw/commit/71c315fc75c639c1c7f68b8babd6544d316b4d4b))
* **be:** add footnote component ([71c315f](https://github.com/ch-sagw/sagw/commit/71c315fc75c639c1c7f68b8babd6544d316b4d4b))
* **be:** move status message from layout to page level ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* ensure useScrollLock is removed when cookie banner button is clicked ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* **fe:** add bibliographic reference component ([71c315f](https://github.com/ch-sagw/sagw/commit/71c315fc75c639c1c7f68b8babd6544d316b4d4b))
* **fe:** add footnote component ([71c315f](https://github.com/ch-sagw/sagw/commit/71c315fc75c639c1c7f68b8babd6544d316b4d4b))
* fixing caption and credits handover and display ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* getting current cookie consent state from cookie in consentoverlay ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* implement next-intl for i18n support ([4e58ac8](https://github.com/ch-sagw/sagw/commit/4e58ac87b0ab65226debfaf24c7bc413fa4cdf98))
* integrating cookie consent check in video component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* integrating gumlet video player into video component block ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* modifying src, srcset and sizes generation in base image component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* modifying urls in stories to avoid unnecessary exception in image url handling ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* **payload:** add color mode to newsTeaser ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* re-adding filename property ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* removing host and stillImageHost property from RenderBlocks ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* removing obsolete ref and castings in videoconsentmessage component ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* renaming alignement property to alignment in image block ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* reworking towards custom image component solution ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* separating video consent message into separate module ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* setting paused class as state variable ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* using defaultArgs in image stories file ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* using fixed urls for image sources in stories ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* working on image variants ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))


### Bug Fixes

* **be:** don't show current newsDetailPage in newsTeaser ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* **be:** get overlay toggle defaults from payload ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* **be:** remove function from people ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* **payload:** fix tenant name validation ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* **payload:** fix translator access rights ([71c315f](https://github.com/ch-sagw/sagw/commit/71c315fc75c639c1c7f68b8babd6544d316b4d4b))
* **payload:** slug issue for translators on change ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))
* **payload:** validate tenant name ([0776fe5](https://github.com/ch-sagw/sagw/commit/0776fe57153485eb1b00dacb144f2fe362f519b4))


### Refactor

* adapting component structure ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* changing alignement property name to alignment ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* changing image src aggregation and rendering ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* changing nojs class toggle mechanism ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* correcting casting for stillImage in RenderBlock ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* integrating image base component instead of image block in video block ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* removing typings for image and videoblock from RenderBlocks ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))


### Style

* adding visual play button fixes ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* changing button type in video consent message and adding new screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* changing color definition for background-video and black variable ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))


### Test

* add check await image if there is one the page ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new image focal point and screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new reference screenshot ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new reference screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new reference screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new reference screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding new reference screenshots for Portrait image ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding obsolete screenshots and adding new ones ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* adding reference screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* exclude gumlet iframe player from a11y test ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* extracting video test to separate file and adding new reference screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* re-adding base-image--publication-teaser screenshots ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))
* removing NEXT_PUBLIC_GUMLET_URL from test:fe:native:shard again ([7d8fbbc](https://github.com/ch-sagw/sagw/commit/7d8fbbca3a0b7f65cf97e829df6ccdd1eda9393c))

## [0.24.0](https://github.com/ch-sagw/sagw/compare/v0.23.1...v0.24.0) (2025-11-25)


### Features

* **be:** add editions overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add institutes overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add magazine overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add magazine teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add national dictionaries overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add network teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add people overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add projects overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **be:** add projects teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add editions overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add generic overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add generic teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add generic teaser component ([e8effcd](https://github.com/ch-sagw/sagw/commit/e8effcd651fa956f005cd110cef7d0159282a7d9))
* **fe:** add institutes overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add magazine overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add magazine teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add national dictionaries overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add network teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add people overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add projects overview ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))
* **fe:** add projects teaser ([4f7c0c0](https://github.com/ch-sagw/sagw/commit/4f7c0c01de571933a1c46d4b8b8c8fe4363e784e))


### Bug Fixes

* **be:** adoptions regarding access model review ([bc1a95a](https://github.com/ch-sagw/sagw/commit/bc1a95ad4a3d86f578ad90fd1a60db8129079d3b))
* **be:** adoptions regarding cms3 review ([bc1a95a](https://github.com/ch-sagw/sagw/commit/bc1a95ad4a3d86f578ad90fd1a60db8129079d3b))


### Test

* **be:** add accessive automated tests for access model ([bc1a95a](https://github.com/ch-sagw/sagw/commit/bc1a95ad4a3d86f578ad90fd1a60db8129079d3b))

## [0.23.1](https://github.com/ch-sagw/sagw/compare/v0.23.0...v0.23.1) (2025-11-18)


### Bug Fixes

* manually bump vercel dep ([a40277d](https://github.com/ch-sagw/sagw/commit/a40277db7d78684efc386267b6d93f41daeee07e))
* revert jsdom to version 27.0.0 ([bddcc83](https://github.com/ch-sagw/sagw/commit/bddcc83f409da9cc42b2d78de78778c3bf6e6c8e))

## [0.23.0](https://github.com/ch-sagw/sagw/compare/v0.22.3...v0.23.0) (2025-11-18)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 18 updates ([f015d7f](https://github.com/ch-sagw/sagw/commit/f015d7f81337ab2972f2cf2284691e93e68ace15))
* **deps-dev:** bump the development-dependencies group across 1 directory with 18 updates ([#554](https://github.com/ch-sagw/sagw/issues/554)) ([f015d7f](https://github.com/ch-sagw/sagw/commit/f015d7f81337ab2972f2cf2284691e93e68ace15))
* **deps:** bump the production-dependencies group across 1 directory with 20 updates ([#579](https://github.com/ch-sagw/sagw/issues/579)) ([9fe1d9a](https://github.com/ch-sagw/sagw/commit/9fe1d9a123296509ff9cd520fb898aac5005d7fa))


### Documentation

* add docs for navigation structure ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))


### Features

* adding copyright sign and year to copyright text ([4f183c5](https://github.com/ch-sagw/sagw/commit/4f183c5b30d66a62e8ba07e43a7333b445e8c00d))
* **be:** add cookie-settings link to footer ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))
* **be:** add hero component ([c7486c2](https://github.com/ch-sagw/sagw/commit/c7486c20cdb9a3d29d881a83697fbde19139efb5))
* **be:** create users with all possible roles in seed ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement access control for assets ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement access control for global and 18n content ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement access control for hero animation field ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement access control for tenants ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement access control for translator role ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement block level access control ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement page level access control ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** implement status message in backend ([4e248b9](https://github.com/ch-sagw/sagw/commit/4e248b9a46c9cbb368ac046a84d25f2494888097))
* **be:** implement users access control ([26e266d](https://github.com/ch-sagw/sagw/commit/26e266ddcbb53dd1f2f019aef9f9f64c3954b00a))
* **be:** integrate consent banner and overlay into backend ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))
* **fe:** add breadcrumb component ([c7486c2](https://github.com/ch-sagw/sagw/commit/c7486c20cdb9a3d29d881a83697fbde19139efb5))
* **fe:** add component for consent banner ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))
* **fe:** add component for consent overlay ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))
* **fe:** add cookie-settings link to footer ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))
* **fe:** add hero component ([c7486c2](https://github.com/ch-sagw/sagw/commit/c7486c20cdb9a3d29d881a83697fbde19139efb5))
* **fe:** implement status message in frontend ([4e248b9](https://github.com/ch-sagw/sagw/commit/4e248b9a46c9cbb368ac046a84d25f2494888097))
* setting voice over list workaround to position absolute ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* use rte2 where appropriate ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))


### Bug Fixes

* adoptions regarding cms3 review ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))
* migrate rte2 to rte3 and add new rte2 config ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))
* migrate rte3 to rte4 ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))


### Refactor

* replacing line animation for text links ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))


### Style

* changin rte ul list style type to square ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* fixing issue with css color vars and theme mixins ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* fixing tiny issue with link line animation ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* fixing voice over output of li elements with list-style: none ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* modify order and alignment of footer elements ([4f183c5](https://github.com/ch-sagw/sagw/commit/4f183c5b30d66a62e8ba07e43a7333b445e8c00d))
* removing padding block start for consecutive sections of same style ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))


### Test

* add test for url validation with path segment ([a83a2c4](https://github.com/ch-sagw/sagw/commit/a83a2c4c526937f355b1b281347f0d7c1a424f01))
* adding new reference screenshots ([3db1584](https://github.com/ch-sagw/sagw/commit/3db1584e8baef31e2398ac966aa8dd02250f2d8b))
* adding new reference screenshots ([4f183c5](https://github.com/ch-sagw/sagw/commit/4f183c5b30d66a62e8ba07e43a7333b445e8c00d))
* write be and fe tests for consent overlay and banner ([09a61c3](https://github.com/ch-sagw/sagw/commit/09a61c32fdb1f0ef4f8dcb26dc31ea2e90a2ebeb))

## [0.22.3](https://github.com/ch-sagw/sagw/compare/v0.22.2...v0.22.3) (2025-10-29)


### Documentation

* take note of rte configs ([8483a2f](https://github.com/ch-sagw/sagw/commit/8483a2fea1930c32c1d988fdab00dd850532362f))


### Bug Fixes

* also render blocks.content of .content is not defined ([8483a2f](https://github.com/ch-sagw/sagw/commit/8483a2fea1930c32c1d988fdab00dd850532362f))
* collapse header if hovered item has no subNavItems ([8483a2f](https://github.com/ch-sagw/sagw/commit/8483a2fea1930c32c1d988fdab00dd850532362f))

## [0.22.2](https://github.com/ch-sagw/sagw/compare/v0.22.1...v0.22.2) (2025-10-27)


### Bug Fixes

* wso to final test release workflow ([53ec5cd](https://github.com/ch-sagw/sagw/commit/53ec5cd427a76e4af9220438b731ad4375831fd5))

## [0.22.1](https://github.com/ch-sagw/sagw/compare/v0.22.0...v0.22.1) (2025-10-27)


### Chore

* fix changelog manually after messing around and testing release-please ([a1fddb0](https://github.com/ch-sagw/sagw/commit/a1fddb0bd01495f589bdc004331c59647fdb9f89))

## [0.22.0](https://github.com/ch-sagw/sagw/compare/v0.21.0...v0.22.0) (2025-10-27)

### Bug fixes

* don't include component name in release text

## [0.19.0](https://github.com/ch-sagw/sagw/compare/v0.18.1...v0.19.0) (2025-10-27)


### Chore

* **payload:** disable autosave/versions on all collections but pages ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))


### Documentation

* remove todos after transfering to github issues ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))


### Features

* **be:** add/integrate cta link block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **be:** add/integrate events overview block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **be:** add/integrate events teaser block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **be:** add/integrate links block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **be:** add/integrate news overview block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **be:** add/integrate news teaser block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add cta link block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add download link item ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add downloads block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add downloads block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add eventList item ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add events news overview ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add events overview block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add events teaser block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add icon to external link in rte ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))
* **fe:** add links block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add news list item ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add news overview block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add news teaser block ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** add section component ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** replace normal quotes with guillements ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))
* **payload:** cms review3 adoptions ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))
* **payload:** create overview pages, news pages, events pages to showcase new blocks ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))


### Bug Fixes

* **fe:** don't render component if no news/events are found ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))
* **fe:** fix header issue with non-disappearing info text ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))
* **fe:** improve pagination display, make it dynamic ([15d4d17](https://github.com/ch-sagw/sagw/commit/15d4d17a50e79e01b0e7bc7d50fa036353ef959a))
* **fe:** properly filter and sort events ([ffbe496](https://github.com/ch-sagw/sagw/commit/ffbe496d1ac0966d3109d2e88c39d09d9ad1202f))


### Style

* improve section stylings ([31de8c0](https://github.com/ch-sagw/sagw/commit/31de8c08ebd9c4207fac752331f2909e0ca632b4))


### Test

* **fe:** adapt visuall test config to match screenshots and breakpoints ([24d4ba9](https://github.com/ch-sagw/sagw/commit/24d4ba911c0be8b20fe59f9f04d0f4ef3ca2cc0b))

## [0.18.1](https://github.com/ch-sagw/sagw/compare/v0.18.0...v0.18.1) (2025-10-22)


### Bug Fixes

* **payload:** fix admin title and slug for event detail page ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))
* **payload:** only query published pages in internal link chooser ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))


### Test

* add test for admin title for event detail pages ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))
* add test for correct url validation of external links ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))
* add test to verify only published pages in link chooser ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))
* make sure seed only runs on playwright init and not for individual tests ([5ac47fe](https://github.com/ch-sagw/sagw/commit/5ac47fe809df53d37cb3cdb0f455aa84ed1a665e))

## [0.18.0](https://github.com/ch-sagw/sagw/compare/v0.17.0...v0.18.0) (2025-10-21)


### Chore

* **payload:** bump payload to 3.60.0 ([5a12dae](https://github.com/ch-sagw/sagw/commit/5a12daecd0c0c6c0ef84621efa0ad9a61ee0c992))


### Features

* **payload:** fully enable autologin again ([5a12dae](https://github.com/ch-sagw/sagw/commit/5a12daecd0c0c6c0ef84621efa0ad9a61ee0c992))


### Test

* **payload:** wait for tenant cookie to be set before each test ([5a12dae](https://github.com/ch-sagw/sagw/commit/5a12daecd0c0c6c0ef84621efa0ad9a61ee0c992))
* remove login routine from test ([5a12dae](https://github.com/ch-sagw/sagw/commit/5a12daecd0c0c6c0ef84621efa0ad9a61ee0c992))

## [0.17.0](https://github.com/ch-sagw/sagw/compare/v0.16.1...v0.17.0) (2025-10-21)


### Chore

* add empty component for footer ([80889b0](https://github.com/ch-sagw/sagw/commit/80889b0b3b7f07c3b9262d6ccb36aa12894b7c7a))
* remove unneccessary raf ([f7603cd](https://github.com/ch-sagw/sagw/commit/f7603cdebbb2d3cb0be0d57791c1aa4cb3ae2f00))


### Features

* **be:** add radios to form component ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **be:** handle default checked for radio ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **be:** handle radio in submit form server action ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* changing notification to rte2 and adding styling and example content ([767c98e](https://github.com/ch-sagw/sagw/commit/767c98e7c5c2f5c75d31093db60b3590266e0f90))
* **fe:** add form error component ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **fe:** add radio component ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **fe:** header, animate info block ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* **fe:** header, collapse header when hovering over level1 without children ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* **fe:** header, collapse metanav on scroll ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* **payload:** add config for radio buttons in form collection/blocks ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **payload:** derive radio value from label ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **payload:** implement default checked for checkbox ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **payload:** include language selection in newsletter form ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))


### Bug Fixes

* **fe:** header, make sure header height calculation works when changing viewports ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* **fe:** header, make sure langNav infoBlock disappears on blur ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* **fe:** header, various issues, prevent flickering after window blur/focus ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* fix scroll-lock on breakpoint change ([2bffb4a](https://github.com/ch-sagw/sagw/commit/2bffb4a88679bb7e87396d7e95295effe54fb0f3))
* implement pr feedback ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))
* **payload:** remove accordion title level ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* reset limit when fetching pages for link chooser ([#494](https://github.com/ch-sagw/sagw/issues/494)) ([55d029d](https://github.com/ch-sagw/sagw/commit/55d029dbdbd4dcad4b5362bd3b96ea8b4e9c4cff))
* small issue about natural header height ([ac2d542](https://github.com/ch-sagw/sagw/commit/ac2d542bba27cc4151d91c5ca0194a46d5215514))


### Style

* use same font size base in globals and layout ([2bffb4a](https://github.com/ch-sagw/sagw/commit/2bffb4a88679bb7e87396d7e95295effe54fb0f3))


### Test

* add tests for infoblock ([b576520](https://github.com/ch-sagw/sagw/commit/b5765205f74a8fe1119d241bbcd01882c66b8fa4))
* add tests for radio in forms ([be7f5af](https://github.com/ch-sagw/sagw/commit/be7f5afb93690e3348a93b1a3985551dabdd2fbd))

## [0.16.1](https://github.com/ch-sagw/sagw/compare/v0.16.0...v0.16.1) (2025-10-10)


### Chore

* migrate backup/restore to separate repo ([#441](https://github.com/ch-sagw/sagw/issues/441)) ([5ab3f30](https://github.com/ch-sagw/sagw/commit/5ab3f30e6772de707a05038d792e5ed429a90e30))

## [0.16.0](https://github.com/ch-sagw/sagw/compare/v0.15.0...v0.16.0) (2025-10-09)


### Features

* disable next cache ([9a61805](https://github.com/ch-sagw/sagw/commit/9a61805d169c90db32d51b224a30c7672c37c026))
* disable next cache ([#431](https://github.com/ch-sagw/sagw/issues/431)) ([9a61805](https://github.com/ch-sagw/sagw/commit/9a61805d169c90db32d51b224a30c7672c37c026))


### Test

* temporary disable tests for form-fields since they are too flaky ([9a61805](https://github.com/ch-sagw/sagw/commit/9a61805d169c90db32d51b224a30c7672c37c026))

## [0.15.0](https://github.com/ch-sagw/sagw/compare/v0.14.0...v0.15.0) (2025-10-09)


### Chore

* changing story names to PascalCase ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* **deps-dev:** bump the development-dependencies group across 1 directory with 27 updates ([83f073d](https://github.com/ch-sagw/sagw/commit/83f073d0eb81eeab14f39e50c680fc54d7876ec1))
* **deps-dev:** bump the development-dependencies group across 1 directory with 27 updates ([#412](https://github.com/ch-sagw/sagw/issues/412)) ([83f073d](https://github.com/ch-sagw/sagw/commit/83f073d0eb81eeab14f39e50c680fc54d7876ec1))
* **deps:** bump the production-dependencies group across 1 directory with 16 updates ([28166bd](https://github.com/ch-sagw/sagw/commit/28166bd1899a378431cdaf698041fa7cc16a5c97))
* **deps:** bump the production-dependencies group across 1 directory with 16 updates ([#409](https://github.com/ch-sagw/sagw/issues/409)) ([28166bd](https://github.com/ch-sagw/sagw/commit/28166bd1899a378431cdaf698041fa7cc16a5c97))
* **fe:** remove obsolete rte base component ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* renaming idx to id ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* resolving merge conflict ([2c71a3b](https://github.com/ch-sagw/sagw/commit/2c71a3b744ec5674dd3cb9f1f6fb2acc978bb95a))


### CI

* additionally use list reporter ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* merge blob reports ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* migrate to blacksmith ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* run non-performance critical actions on github, and others on blacksmith to save minutes ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* shard be tests as well ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* shard tests on prod deployment as well ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* shard tests to 4 shards ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* split fe/be tests (in regards of sharding) ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* upload reports only on failure ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))


### Features

* adding additional variants and styling ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* adding additional variants and styling ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* adding filter list component ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* adding long nav item example text ([2c71a3b](https://github.com/ch-sagw/sagw/commit/2c71a3b744ec5674dd3cb9f1f6fb2acc978bb95a))
* adding pr recommendations and additional improvements ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* cms use rte1 everywhere ([#429](https://github.com/ch-sagw/sagw/issues/429)) ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* fe component header ([#411](https://github.com/ch-sagw/sagw/issues/411)) ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add color mode to header and all components ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add footer variant ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add header logo component ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add hook to detect touch devices ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add langnav component ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add menu button ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add metanav component ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add NavigationInfoBlock component ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** add variant without metanav ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** basic navigation implementation for header and footer ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** implement focus trap for menu ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** implement lang navigation logic ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** integrate header into payload ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **header:** make header sticky, add some sample content to work on scrolling ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* implement feedback from cms review ([3cfc8a5](https://github.com/ch-sagw/sagw/commit/3cfc8a5786b2ddbd460d4954dfcd72523992229f))
* integrating fe filter component ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* **payload:** add i18n globals ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** add nbsp button to rte1 and rte2 ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** add pages for impressum and data privacy ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** add rteToHtml converter, add SafeHtml component ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** automatically derivate fieled name from label ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** define blocks per collection page ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** ensuring only 1 overview block per page ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** migrate all text fields to rte1 ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** replace image/text teaser with generic teaser ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** use joins to show related pages ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** various improvments based on cms review ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))


### Bug Fixes

* **payload:** ensure unique name for all fields of a form ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))


### Refactor

* adding outline only on focus/hover ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* renaming stories, visual fixes and new screenshots ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))


### Style

* adding visual fix for level 2 item on mobile ([2c71a3b](https://github.com/ch-sagw/sagw/commit/2c71a3b744ec5674dd3cb9f1f6fb2acc978bb95a))
* potential solution for long sub nav entries ([2c71a3b](https://github.com/ch-sagw/sagw/commit/2c71a3b744ec5674dd3cb9f1f6fb2acc978bb95a))
* resolving block-no-redundant-nested-style-rules occurances ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))


### Test

* adding new reference screenshots ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* adding new reference screenshots ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* adding new reference screenshots ([3e7c2c7](https://github.com/ch-sagw/sagw/commit/3e7c2c77e986f15d2c25e1fee7540a1da50c0998))
* **header:** update fe screenshots, write header tests ([dd7531c](https://github.com/ch-sagw/sagw/commit/dd7531cc5ee25aff11c93335af5d6f61a94468bf))
* **payload:** write test for fieldNameFromLabel ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** write test for overview blocks ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))
* **payload:** write test for unique form names ([d185dd7](https://github.com/ch-sagw/sagw/commit/d185dd77b2e4565e4cfe03161b0cd3eabf2e2838))

## [0.14.0](https://github.com/ch-sagw/sagw/compare/v0.13.0...v0.14.0) (2025-09-23)


### Chore

* **be:** implement tenant selector provider ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))


### Features

* add checkbox component ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* add empty theme-selector admin component, add theme collection ([1288403](https://github.com/ch-sagw/sagw/commit/12884036f121274d803fadaf91f125d2bd42a376))
* add form block component ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* add pagination component ([b59b0b0](https://github.com/ch-sagw/sagw/commit/b59b0b052047c752a520fc43c75046a3d648aa0b))
* add preview image, style properly ([1288403](https://github.com/ch-sagw/sagw/commit/12884036f121274d803fadaf91f125d2bd42a376))
* add sample colors, render them in custom select options ([1288403](https://github.com/ch-sagw/sagw/commit/12884036f121274d803fadaf91f125d2bd42a376))
* add tag component ([7f78d4a](https://github.com/ch-sagw/sagw/commit/7f78d4afdfdd671b4736f49f2210d1a6be5bc9ca))
* add text input component ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* add textarea input component ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* add toggle component ([2caf7a0](https://github.com/ch-sagw/sagw/commit/2caf7a0f7fcd6f4c15598008b4762c67de6a7cc7))
* add toggle component ([#405](https://github.com/ch-sagw/sagw/issues/405)) ([2caf7a0](https://github.com/ch-sagw/sagw/commit/2caf7a0f7fcd6f4c15598008b4762c67de6a7cc7))
* adding icons and webfonts ([394b813](https://github.com/ch-sagw/sagw/commit/394b8130a9f9e71996c17f1232b05e98a8ba6f7c))
* **be:** implement form block ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))
* **be:** implement mail sending ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))
* **be:** render accordion component ([048b8f5](https://github.com/ch-sagw/sagw/commit/048b8f5c7604daa29603c39d5dbf6cd266e1e239))
* **be:** rework color mode ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))
* create server action to handle form submissions ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* **fe:** add accordion component ([048b8f5](https://github.com/ch-sagw/sagw/commit/048b8f5c7604daa29603c39d5dbf6cd266e1e239))
* **fe:** create form block ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))
* **fe:** create form success/error notification ([6e5f954](https://github.com/ch-sagw/sagw/commit/6e5f954861c3842d8b2cf65c46bc2731ef6395ae))
* implement form-validation with zod ([6c97d78](https://github.com/ch-sagw/sagw/commit/6c97d789831829cab6a7257e6423f432a64a7ce6))
* working on button variants ([8ac8585](https://github.com/ch-sagw/sagw/commit/8ac85854d2e072e3702e0da304eadcf51da84b01))


### Bug Fixes

* set focus on form validation errors ([#404](https://github.com/ch-sagw/sagw/issues/404)) ([3991eaa](https://github.com/ch-sagw/sagw/commit/3991eaa348f4ee2ebe7266956f349e33383f75ab))


### Style

* adding new css variable and mixins files ([394b813](https://github.com/ch-sagw/sagw/commit/394b8130a9f9e71996c17f1232b05e98a8ba6f7c))


### Test

* add tests for theme selector ([1288403](https://github.com/ch-sagw/sagw/commit/12884036f121274d803fadaf91f125d2bd42a376))

## [0.13.0](https://github.com/ch-sagw/sagw/compare/v0.12.0...v0.13.0) (2025-09-11)


### Chore

* fix naming ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* improve dev performance ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))
* reduce data transfer by using blockreferences ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))
* remove comment ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* remove obsolete return ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* rename api folder to make sure it does not collide with payload internal api routes ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))
* update after build ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))
* use blockReferences ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))


### Features

* add generic renderBlocks method and use it on home ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* add navigation component ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* add rte block component ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* add server-only import ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* define interface name ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* render sample components on home ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))


### Bug Fixes

* fix dir name ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* make slug unique ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))
* render blocks explicitly to strongly type them ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* render interfaces on all blocks, type blocks in renderBlocks accordingly ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* use correct InterfaceNotificationBlock ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* use correct slug ([44116ad](https://github.com/ch-sagw/sagw/commit/44116ad3ccc3eb4f6414d60a0793a6d33ae7bce1))


### Test

* add screenshots ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* fix test ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))
* update screenshots ([6ab2ecc](https://github.com/ch-sagw/sagw/commit/6ab2ecca688c1a13302f0506756fa85143b85939))

## [0.12.0](https://github.com/ch-sagw/sagw/compare/v0.11.0...v0.12.0) (2025-09-08)


### Chore

* move generate task from playwright server start-script to package.json ([ceb2851](https://github.com/ch-sagw/sagw/commit/ceb2851444c2d284390720a4571b4bf92eed8bb6))
* move generator files to pages folder ([ceb2851](https://github.com/ch-sagw/sagw/commit/ceb2851444c2d284390720a4571b4bf92eed8bb6))
* refactor dynamic pages imports to prebuild automatic static imports ([ceb2851](https://github.com/ch-sagw/sagw/commit/ceb2851444c2d284390720a4571b4bf92eed8bb6))


### Features

* add forms block on newsdetail page creation ([#381](https://github.com/ch-sagw/sagw/issues/381)) ([cbe575b](https://github.com/ch-sagw/sagw/commit/cbe575b332b444235362cc8110a9e98bd809c07d))


### Bug Fixes

* fix casing ([ceb2851](https://github.com/ch-sagw/sagw/commit/ceb2851444c2d284390720a4571b4bf92eed8bb6))
* fix slug hook to correctly report already used slug in tenant ([ceb2851](https://github.com/ch-sagw/sagw/commit/ceb2851444c2d284390720a4571b4bf92eed8bb6))

## [0.11.0](https://github.com/ch-sagw/sagw/compare/v0.10.2...v0.11.0) (2025-09-06)


### Chore

* remove comment ([e39bdfc](https://github.com/ch-sagw/sagw/commit/e39bdfca1dc8d30bd2974ce988b6f08c89d625d4))
* simplify query ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* update after buidl ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))


### Documentation

* add todo ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* remove todo ([e39bdfc](https://github.com/ch-sagw/sagw/commit/e39bdfca1dc8d30bd2974ce988b6f08c89d625d4))
* remove todos ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))


### Features

* add blocks for bibliographic reference and notification ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* add detail pages for institute and national dictionary ([5540848](https://github.com/ch-sagw/sagw/commit/5540848aad9b898fdb936312fb031f05c8cc4700))
* add detail pages for institute, national dictionary and projects ([#380](https://github.com/ch-sagw/sagw/issues/380)) ([5540848](https://github.com/ch-sagw/sagw/commit/5540848aad9b898fdb936312fb031f05c8cc4700))
* add env-indicator on payload ui ([#376](https://github.com/ch-sagw/sagw/issues/376)) ([179a038](https://github.com/ch-sagw/sagw/commit/179a03897cb264a000830b736e98c75409b4ba45))
* add field for project selection ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* add no-floating-promises rule ([8161964](https://github.com/ch-sagw/sagw/commit/81619643dc7e1da79fb4ddf47b83d17972ac387c))
* add possibility to add custom form or newsletter form ([e39bdfc](https://github.com/ch-sagw/sagw/commit/e39bdfca1dc8d30bd2974ce988b6f08c89d625d4))
* add ProjectDetail page, projectOverview block and projectTeaser block ([5540848](https://github.com/ch-sagw/sagw/commit/5540848aad9b898fdb936312fb031f05c8cc4700))
* add slug field to set pages ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* create dynamic import of sets and singletons, reuse in rte linkfeature ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* make memberType selectable in people overview ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* make slug unique per tenant ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* refactor rte, cleanup and sanitize input ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* refactor to group pages in link dropdown by collection name ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* replace form-plugin with own solution ([e39bdfc](https://github.com/ch-sagw/sagw/commit/e39bdfca1dc8d30bd2974ce988b6f08c89d625d4))
* set default columns ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* use form title as adminTitle ([e39bdfc](https://github.com/ch-sagw/sagw/commit/e39bdfca1dc8d30bd2974ce988b6f08c89d625d4))


### Bug Fixes

* adapt remaining comments from marius ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* correctly implement rte2 field in consent ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* exclude soft-hyphen from sanitization ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* fix linting issues ([8161964](https://github.com/ch-sagw/sagw/commit/81619643dc7e1da79fb4ddf47b83d17972ac387c))
* improve performance, refactor to only search for pages and not all collections ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* re-add recently added pages ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* remove manual form collection import ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* remove trim ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* silence linter at justified non-awaiting promise ([8161964](https://github.com/ch-sagw/sagw/commit/81619643dc7e1da79fb4ddf47b83d17972ac387c))
* temporarly read forms to collections manually until form-refactor pr is merged ([4c1af54](https://github.com/ch-sagw/sagw/commit/4c1af5470e486d5fa7ea5ea4041185516edbe638))
* wip try to fix slug test ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))


### Test

* fix failing test ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* fix tests to mitigate slug uniqueness errors ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))
* write test for slug field ([6153d42](https://github.com/ch-sagw/sagw/commit/6153d42c5658eabd3902b34fd275fb8848b62168))

## [0.10.2](https://github.com/ch-sagw/sagw/compare/v0.10.1...v0.10.2) (2025-09-03)


### Bug Fixes

* bump the development-dependencies group across 1 directory with 19 updates ([#372](https://github.com/ch-sagw/sagw/issues/372)) ([a38cd55](https://github.com/ch-sagw/sagw/commit/a38cd55e43895e96ca16feba848e28b0746cade5))
* update dependencies ([a38cd55](https://github.com/ch-sagw/sagw/commit/a38cd55e43895e96ca16feba848e28b0746cade5))

## [0.10.1](https://github.com/ch-sagw/sagw/compare/v0.10.0...v0.10.1) (2025-09-01)


### Bug Fixes

* revert payload to 3.52.0 and next to 15.4.7 and fix tests ([#369](https://github.com/ch-sagw/sagw/issues/369)) ([912502c](https://github.com/ch-sagw/sagw/commit/912502c5f1c770b73b69761ed1f5a2365c4c0058))

## [0.10.0](https://github.com/ch-sagw/sagw/compare/v0.9.0...v0.10.0) (2025-09-01)


### Features

* refactor collections to resemble new architecture ([e7c9b83](https://github.com/ch-sagw/sagw/commit/e7c9b833b9de8253a28e705bfc8b6eb56788df00))


### Bug Fixes

* various fixes and improvements ([e7c9b83](https://github.com/ch-sagw/sagw/commit/e7c9b833b9de8253a28e705bfc8b6eb56788df00))


### Test

* refactor tests to adopt new collections architecture ([e7c9b83](https://github.com/ch-sagw/sagw/commit/e7c9b833b9de8253a28e705bfc8b6eb56788df00))

## [0.9.0](https://github.com/ch-sagw/sagw/compare/v0.8.0...v0.9.0) (2025-08-28)


### Chore

* disable dev indicator ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* docker ignore non-relevant folders ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* remove allowPublicRead property from tenants ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* update playwright/test ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))


### CI

* install playwright ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* set explicit permissions on workflows ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))


### Documentation

* add note about vercel environments ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add storybook deployment ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))


### Features

* add validation for url ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* create hook for seo fallback from home to all other pages ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* make internalLink chooser ready to use for lexical editor, and use it in rte2 ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* seed data for a second tenant ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))


### Bug Fixes

* disable mongoDb autoPluralization ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* enable autologin for playwright ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* make sure no collections are deleted after tenant deletion ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* use custom check to ensure zenodo id is unique (didn't work with tenants) ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* use hooke instead of passed data to get selectedTenant ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))


### Test

* add api test, better structure tests ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add sample images for test setup ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add seed function to populate db for playwright ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add tenant specific tests ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add test for adminTitle hook ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add tests for internal link chooser ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* add tests for soft-hypen ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* config screenshots ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* create global-users instead of admins ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* simple link chooser test ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* use current playwright image in fe&be docker ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))
* write test for seoFallback hook ([3c57d16](https://github.com/ch-sagw/sagw/commit/3c57d1630021aad0959bf6af2b00a6e9e3da9f64))

## [0.8.0](https://github.com/ch-sagw/sagw/compare/v0.7.0...v0.8.0) (2025-08-26)


### Chore

* add note about revalidation issue ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* fixing env variable in sentry.server.config ([38cb4b9](https://github.com/ch-sagw/sagw/commit/38cb4b9009067e6486a7bbf9a7fdb09ece72694e))
* remove allowPublicRead property from tenants ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* removing todo ([38cb4b9](https://github.com/ch-sagw/sagw/commit/38cb4b9009067e6486a7bbf9a7fdb09ece72694e))
* update after build ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))


### CI

* set explicit permissions on workflows ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))


### Documentation

* add note about potential issue ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* remove tod ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* remove todo ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* remove todo ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* remove todo ([ffee5d1](https://github.com/ch-sagw/sagw/commit/ffee5d1d976e167042576291e6b295d323c4fb7c))
* remove todos ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* remove todos ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))


### Features

* add validation for url ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* allow and init sentry only on production ([38cb4b9](https://github.com/ch-sagw/sagw/commit/38cb4b9009067e6486a7bbf9a7fdb09ece72694e))
* create hook for seo fallback from home to all other pages ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* make internalLink chooser ready to use for lexical editor, and use it in rte2 ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* use seo hook ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))


### Bug Fixes

* disable mongoDb autoPluralization ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* fix issue with undefined seo title and description ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* fix restore db tasks ([#356](https://github.com/ch-sagw/sagw/issues/356)) ([a1206a2](https://github.com/ch-sagw/sagw/commit/a1206a2b2b6bfe55337761b0e9042fb4c2b22219))
* properly name job ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))
* use external link field template ([afc50c1](https://github.com/ch-sagw/sagw/commit/afc50c1b7e2c27b1e308c0deadacaed081a86c73))

## [0.7.0](https://github.com/ch-sagw/sagw/compare/v0.6.2...v0.7.0) (2025-08-22)


### Chore

* add todo ([9321fa2](https://github.com/ch-sagw/sagw/commit/9321fa259688c9698817977ff74fabc0da0cbed5))


### Documentation

* add comment ([ce397ae](https://github.com/ch-sagw/sagw/commit/ce397aecc61674196c26d9e3cac5512330d2774c))


### Features

* move zenodo api to server action ([#354](https://github.com/ch-sagw/sagw/issues/354)) ([8d8fffe](https://github.com/ch-sagw/sagw/commit/8d8fffee1be8887a6a358520a10c556d71777fe3))

## [0.6.2](https://github.com/ch-sagw/sagw/compare/v0.6.1...v0.6.2) (2025-08-21)


### Chore

* add comments about the exact goal/purpose of each workflow ([a532d63](https://github.com/ch-sagw/sagw/commit/a532d63c5685423db50deea0b2fda7863ede7283))
* document VERCEL_PROJECT_ID_STORYBOOK ([9b8984e](https://github.com/ch-sagw/sagw/commit/9b8984e0b5072bc5dc0f7e8984fcb4bb48224005))


### CI

* add storybook deployment ([24286bf](https://github.com/ch-sagw/sagw/commit/24286bf6ea090311fddd2817a1270b6b3d219a4b))
* fake commit to trigger storybook deploy ([ea02ea7](https://github.com/ch-sagw/sagw/commit/ea02ea7c4933e43b53b73c4ac832872ec1fb7afa))
* pass target to decide which build command to run ([0c7ef06](https://github.com/ch-sagw/sagw/commit/0c7ef062bff0f4cc0e8dd73e2e9d815eafe14d9c))
* run build only if project id matches ([63acd3e](https://github.com/ch-sagw/sagw/commit/63acd3e2e82a060e6fb00614f60156498e444e07))
* try to fix build ([7f92103](https://github.com/ch-sagw/sagw/commit/7f921039e0c29dd5559aca4d90052d232711bae7))
* try to fix build ([3e70ca2](https://github.com/ch-sagw/sagw/commit/3e70ca2955529b50706cc11359c57195836f8218))
* try to fix build ([c1f2fe9](https://github.com/ch-sagw/sagw/commit/c1f2fe9063da19241b0824fa28083bd5474047c3))
* try to fix build ([ecc40ed](https://github.com/ch-sagw/sagw/commit/ecc40ed10a35fd2668518644f1d590b67da689f7))
* try to fix build ([73487fc](https://github.com/ch-sagw/sagw/commit/73487fc6ddf05d9862e23f35a0720458a68ef879))
* wip ([334c58a](https://github.com/ch-sagw/sagw/commit/334c58a62c63c9fda6550073193e486af0dbe3e9))


### Documentation

* add coments on workflows ([4fd72ce](https://github.com/ch-sagw/sagw/commit/4fd72ce78cc21968fe92d8be2dc7af62aa28f194))


### Bug Fixes

* rename workflow ([c166ad8](https://github.com/ch-sagw/sagw/commit/c166ad8e67d77f267349d1e09d75262be699e719))

## [0.6.1](https://github.com/ch-sagw/sagw/compare/v0.6.0...v0.6.1) (2025-08-21)


### Documentation

* manage todos ([5bcec55](https://github.com/ch-sagw/sagw/commit/5bcec55c9621f46c48b251b97ca6201f4a8ab885))


### Bug Fixes

* correctly imcrement counter ([d8ee6ed](https://github.com/ch-sagw/sagw/commit/d8ee6ed84c2c38eb618db5c5dc5f0a9cc0e4ddb4))
* make sure restore and maintenace scripts exist in all envs ([882e093](https://github.com/ch-sagw/sagw/commit/882e093f8bcf70b0726ea1fc660346cb2b9ca23d))
* output ENV in info box before delete buckets ([8fd885c](https://github.com/ch-sagw/sagw/commit/8fd885c936d3afccf55cbd2370f376ef3e496867))

## [0.6.0](https://github.com/ch-sagw/sagw/compare/v0.5.1...v0.6.0) (2025-08-21)


### Chore

* add todo ([fc2338b](https://github.com/ch-sagw/sagw/commit/fc2338bb54246b2e343d05b0eeae1fbbd185126b))
* log success ([2f1b91a](https://github.com/ch-sagw/sagw/commit/2f1b91acbc67c55ffb827b50b17dac5991d9c959))


### Features

* add maxDuration ([c60b678](https://github.com/ch-sagw/sagw/commit/c60b678a110577f26a5d13454614b9450b213081))


### Bug Fixes

* await in for loop ([842aa95](https://github.com/ch-sagw/sagw/commit/842aa95706eab5285e9216ae034fd277f0cf8f47))
* reset maxduration to 300 ([a457b0f](https://github.com/ch-sagw/sagw/commit/a457b0fef218695ed04b5be32a3ae398a69cadb3))

## [0.5.1](https://github.com/ch-sagw/sagw/compare/v0.5.0...v0.5.1) (2025-08-20)


### Chore

* move cron jobs to api folder outside of payload group ([#347](https://github.com/ch-sagw/sagw/issues/347)) ([d9a9e4f](https://github.com/ch-sagw/sagw/commit/d9a9e4fe8139c4afd97c4124ad0247d8217140e0))

## [0.5.0](https://github.com/ch-sagw/sagw/compare/v0.4.1...v0.5.0) (2025-08-20)


### Chore

* fix type ([1326548](https://github.com/ch-sagw/sagw/commit/132654873774836c99a1167f7c2666f97c73f3f6))
* set dotenv quiet ([b73d7ba](https://github.com/ch-sagw/sagw/commit/b73d7ba40fa7f14358a8857f5a7e1f9780599262))


### Documentation

* add todo's ([c039827](https://github.com/ch-sagw/sagw/commit/c039827c08b44a9ca67091016b2b081ab4e35d33))


### Features

* enable prod replication ([89f85de](https://github.com/ch-sagw/sagw/commit/89f85ded0d9eb8022133e410309f5ae23d9fd4db))


### Bug Fixes

* set s3 region explicitly ([19983cc](https://github.com/ch-sagw/sagw/commit/19983cc4efd5e255cc482d58cbb4b3e5a5b44f0f))

## [0.4.1](https://github.com/ch-sagw/sagw/compare/v0.4.0...v0.4.1) (2025-08-20)


### Chore

* **deps-dev:** bump pbkdf2 from 3.1.2 to 3.1.3 in the npm_and_yarn group ([#62](https://github.com/ch-sagw/sagw/issues/62)) ([f0caad1](https://github.com/ch-sagw/sagw/commit/f0caad152989e0981c2cc8cbae913b00883252af))
* **deps-dev:** bump pbkdf2 in the npm_and_yarn group ([f0caad1](https://github.com/ch-sagw/sagw/commit/f0caad152989e0981c2cc8cbae913b00883252af))
* **deps-dev:** bump the development-dependencies group across 1 directory with 9 updates ([dd33774](https://github.com/ch-sagw/sagw/commit/dd33774869895fc289ec1e784db13dc62c45f046))
* **deps-dev:** bump the development-dependencies group across 1 directory with 9 updates ([#340](https://github.com/ch-sagw/sagw/issues/340)) ([dd33774](https://github.com/ch-sagw/sagw/commit/dd33774869895fc289ec1e784db13dc62c45f046))
* manually update and migrate storybook ([9c40cd8](https://github.com/ch-sagw/sagw/commit/9c40cd8f3bb792654e6b2d8a1331438152d705f0))
* manually update prod deps ([4182f60](https://github.com/ch-sagw/sagw/commit/4182f60991ead7386405a586dcbbb0a6ede01d9f))
* resolve merge conflicts ([f0caad1](https://github.com/ch-sagw/sagw/commit/f0caad152989e0981c2cc8cbae913b00883252af))


### Documentation

* add todos ([4182f60](https://github.com/ch-sagw/sagw/commit/4182f60991ead7386405a586dcbbb0a6ede01d9f))
* add todos ([1c4ba5e](https://github.com/ch-sagw/sagw/commit/1c4ba5e86eecc4bd939356de60d24b404fe694b2))
* add todos ([5fb2c3a](https://github.com/ch-sagw/sagw/commit/5fb2c3ac89b5f1393e2c82f704a57d1c89a89779))


### Bug Fixes

* make sure env exists before setting vars ([dd33774](https://github.com/ch-sagw/sagw/commit/dd33774869895fc289ec1e784db13dc62c45f046))
* set button appeareance to auto ([dd33774](https://github.com/ch-sagw/sagw/commit/dd33774869895fc289ec1e784db13dc62c45f046))

## [0.4.0](https://github.com/ch-sagw/sagw/compare/v0.3.0...v0.4.0) (2025-08-19)


### Chore

* add .env.playwright.example ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* fix typos ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* improve grouping ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* move internalLink component in separate folder ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* move plc collections in own folder ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* proper test name ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove commen ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove log ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove logs ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove obsolete folder ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove todo ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove todos ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* rename tenant to departments to be more specific ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* update after build ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))


### CI

* add logs to debug ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* enable lint and test-fe again ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* fix and use zenodo token ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* pass db name and uri secrets ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* run correct test script ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* start mongo before be test ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* temp disable lint and fe-test ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* try to pass payload secret ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* try to run be tests ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* try to use payload secret ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))


### Documentation

* add link to todo ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove todo ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))


### Features

* add base implementation for multi-tenancy ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* add date to zenodo documents, minor adjustments ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* add title to remaining globals, fix consent tab grouping ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* add title to singleton pages ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* add zenodo download block to pages where appropriate ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* automatically generate collections for multitenant config ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* base implementation for zenodo document chooser ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* create api route to safely access zenodo api ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* enable save after editing entry ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* fix link server component to use singleton pages ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* implement all necessary user and department roles ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* improve collections naming labels (plural/singular) ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* improve zenodo verification process ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* make link chooser propose only links to pages of same tenant ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* migrate globals to collections ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* save size in MB, make sure format is received correctly ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* save zenodo data to dedicated fields instead of json ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* seed initial user to overcome multitenant user creation ghetto ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* show files in overview ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* use useAllFormFields and dispatch state to fix weird files array issue onreissuing search ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* wip smaller zenodo improvments ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))


### Bug Fixes

* disable dotenv on ci ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* fix pr review comments ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* make sure env files get mounted and not interpreted by docker ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* remove obsolete effects handling ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* reset no input change ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* show MB ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* use absolute import path ([55d0394](https://github.com/ch-sagw/sagw/commit/55d03948c4e7ce077c598b103fb58f8ea3f17562))
* use correct zenodo token ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))


### Test

* add be tests to prod deployment action ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* make be-tests possible, split into fe and be tests ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))
* write proper test for zenodo api ([90d49e9](https://github.com/ch-sagw/sagw/commit/90d49e91eddef344084ef06c0ecfa18d628f1663))

## [0.3.0](https://github.com/ch-sagw/sagw/compare/v0.2.2...v0.3.0) (2025-08-14)


### Chore

* add autologin for local dev env ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* add content models for elements, modules, sections, and homepage ([4273dd8](https://github.com/ch-sagw/sagw/commit/4273dd877e9c6ee7b9c5c6e7d3588b7e0ec668a2))
* config field localization, add admin-ui localization, add default request depth ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* correctly extend subnavItem ([4219651](https://github.com/ch-sagw/sagw/commit/4219651e479331be6fd295e7577446e3d8d0f4f5))
* **deps-dev:** bump the development-dependencies group across 1 directory with 15 updates ([#48](https://github.com/ch-sagw/sagw/issues/48)) ([258f4cf](https://github.com/ch-sagw/sagw/commit/258f4cfa9d1fafccf24af79fe6367db52fe807c5))
* **deps:** bump the production-dependencies group across 1 directory with 10 updates ([#59](https://github.com/ch-sagw/sagw/issues/59)) ([befac7e](https://github.com/ch-sagw/sagw/commit/befac7e922b6d1ca1e91f01902803f5c5afbab4a))
* **deps:** bump the production-dependencies group across 1 directory with 9 updates ([#47](https://github.com/ch-sagw/sagw/issues/47)) ([5b6a4cb](https://github.com/ch-sagw/sagw/commit/5b6a4cb19cbd06a8ce84dbeaeebcfc2f69cdfa41))
* **deps:** bump the production-dependencies group with 8 updates ([#40](https://github.com/ch-sagw/sagw/issues/40)) ([91b038d](https://github.com/ch-sagw/sagw/commit/91b038d3fd9fafddaebc618921490bd663d45a2a))
* **deps:** bump the production-dependencies group with 9 updates ([#49](https://github.com/ch-sagw/sagw/issues/49)) ([a923dd8](https://github.com/ch-sagw/sagw/commit/a923dd865fba057058cbc83435baf040fe5469b4))
* extending documentation ([#43](https://github.com/ch-sagw/sagw/issues/43)) ([470861c](https://github.com/ch-sagw/sagw/commit/470861cf906fac8fcb855d236eb0545c75997e35))
* extending payload config with upload options config ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* extending storybook config to make server only component work ([#44](https://github.com/ch-sagw/sagw/issues/44)) ([3145fda](https://github.com/ch-sagw/sagw/commit/3145fda69b05b53e7e0e9d5741a1358b3d91964d))
* fix pageRef type ([67bc120](https://github.com/ch-sagw/sagw/commit/67bc1208b51fc6af12f81845323e4b852ab79043))
* install server-only ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* make alt text optional ([f156e9f](https://github.com/ch-sagw/sagw/commit/f156e9f2b49689229a8431a24a92cda1a3f703de))
* move payload collections to separate file ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* move payload plugins to separate file ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* move snapshots folder ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* remove obsolete note about not working request depth ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* rename personTeaser to person ([a23b695](https://github.com/ch-sagw/sagw/commit/a23b6954261e4229080f5178d868379580859031))
* rename test component ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* update after build ([d1df7e0](https://github.com/ch-sagw/sagw/commit/d1df7e07a47812c3acba02b68ada8a903cde3ad1))
* update payload, improve local db start ([7485659](https://github.com/ch-sagw/sagw/commit/7485659b6cce8a5b71c4c8176c6b14f418bda6a0))
* use absolute imports for backup-restore scripts ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* use absolute imports inside sample component ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))


### Documentation

* add alignement to subpage section ([5445028](https://github.com/ch-sagw/sagw/commit/5445028744524c01601959fff68c68109f1b733b))
* add content model for activities pages ([887543d](https://github.com/ch-sagw/sagw/commit/887543dc8028fa228cbcb089c7dc4ec138d72b7f))
* add interfaces for more pages, various other adjustments ([1448d93](https://github.com/ch-sagw/sagw/commit/1448d93abc3ef36294013994dcaf11dafcef5bdc))
* add interfaces for network and promotion pages ([2961c85](https://github.com/ch-sagw/sagw/commit/2961c85a8dfa4801771e4382a1e8c45e2b3912d0))
* add todo ([3792dd0](https://github.com/ch-sagw/sagw/commit/3792dd0a7796cd6454418de45e75baed3edf5fce))
* add todo ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* add todo's ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* adding open questions to content model todo file ([0f18225](https://github.com/ch-sagw/sagw/commit/0f182257a44b17a9e07a9a36c81482f97657da22))
* fix seo description ([28e4b89](https://github.com/ch-sagw/sagw/commit/28e4b8972b3e63edff9012686a53129dbd745f2d))
* ignore content-model output from git ([473ab60](https://github.com/ch-sagw/sagw/commit/473ab6002bcb552bc9465a9106074eeffcbe2b48))
* make copyButton boolean choose ([2bedab7](https://github.com/ch-sagw/sagw/commit/2bedab7d5ec0b5b372276182d4f3facc71414d34))
* optimize colorMode handling ([f6bb538](https://github.com/ch-sagw/sagw/commit/f6bb5388111d102362b9d05e6cbd589936f37f67))
* refactor document type ([269d916](https://github.com/ch-sagw/sagw/commit/269d91626f15092b643d11b9c8dba8c6712cffe7))
* remove filters ([ba45b3d](https://github.com/ch-sagw/sagw/commit/ba45b3d31e0093b4d37574761e484bf366d1b935))
* remove todo ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* rework the whole content model ([568d8d0](https://github.com/ch-sagw/sagw/commit/568d8d002543899a50feb7c9d1428739600f6854))
* update content-model after first refinement ([f73c0c6](https://github.com/ch-sagw/sagw/commit/f73c0c6c8737ac35ede451871e0cafb96574a46f))
* use project id ([8fe5c69](https://github.com/ch-sagw/sagw/commit/8fe5c697cbe5cfadcc4bc995d81b3fbad1698e4c))
* use typedoc to render human readable documenation ([79e076e](https://github.com/ch-sagw/sagw/commit/79e076e46dcd32ec77e4d3933d54a9ab3cd5f2b4))
* various content model adoption ([39ce4fa](https://github.com/ch-sagw/sagw/commit/39ce4fa80607aa7e9e263b4fd0e5312d5adc5ed2))


### Features

* add helper to generate url ([bd0d64c](https://github.com/ch-sagw/sagw/commit/bd0d64c4da2f9c6372aa26681a836a0448ec0064))
* add sample button-group block ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* add various blocks ([686d98a](https://github.com/ch-sagw/sagw/commit/686d98a25ea429adfd58bc9c1f561d374da7b6da))
* add various collections ([7c4d6d9](https://github.com/ch-sagw/sagw/commit/7c4d6d9efdee38ac79fb32f9356369d36f06f96f))
* add various field-templates ([0091358](https://github.com/ch-sagw/sagw/commit/00913585efe3ada6bc1691cac1389a5143791809))
* add various global pages ([fd6796c](https://github.com/ch-sagw/sagw/commit/fd6796cf78f215d1b91c35443c67e666d9d19ce3))
* enable focal point selection on media ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* render sample button group on sample page ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* use globals ([ab44b0e](https://github.com/ch-sagw/sagw/commit/ab44b0eefe3374936516056e37beefe262980ce2))


### Bug Fixes

* make sure to init env in blob helper ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* set correct story type ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))


### Test

* add screenshots for custom visual regression test ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* fix naming issues, make visual regression possible for components and blocks ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))
* refactor to enable vrt on components and blocks ([9c04d9c](https://github.com/ch-sagw/sagw/commit/9c04d9c9ed8b1e8b33a5edf1c02faa5d6da95054))

## [0.2.2](https://github.com/ch-sagw/sagw/compare/v0.2.1...v0.2.2) (2025-04-18)


### Chore

* add seurity check for potential env-var mismatch ([c644efa](https://github.com/ch-sagw/sagw/commit/c644efad65e3379c05eb817053d6a8ce72db7a24))
* add some more secuirty checks for replication ([0259cb3](https://github.com/ch-sagw/sagw/commit/0259cb38bac7cb13669a6b1332b5ac0632442749))
* adding explicit upload limit to config ([be39ce4](https://github.com/ch-sagw/sagw/commit/be39ce408f0b81c4e17ce9254813d2cb5aa767ef))
* changing copyright owner in LICENCE file ([f344ac3](https://github.com/ch-sagw/sagw/commit/f344ac37ac6ae72da12308faaa0f5ee722b7833a))
* changing upload config to use clientuploads to bypass vercel limit ([bbf671f](https://github.com/ch-sagw/sagw/commit/bbf671f05672431310c27b3bc84c5b7c2ee46952))
* **deps-dev:** bump the development-dependencies group with 10 updates ([#34](https://github.com/ch-sagw/sagw/issues/34)) ([0887c11](https://github.com/ch-sagw/sagw/commit/0887c11aeddf12088ba82ce187b29386557feeaa))
* **deps:** bump the production-dependencies group with 9 updates ([#33](https://github.com/ch-sagw/sagw/issues/33)) ([515c21c](https://github.com/ch-sagw/sagw/commit/515c21c0c133ac15bb5a1031de026efffda5270d))
* fixing tiny typos in comments ([f344ac3](https://github.com/ch-sagw/sagw/commit/f344ac37ac6ae72da12308faaa0f5ee722b7833a))
* fixing typo in addDocumentsToColletion ([f344ac3](https://github.com/ch-sagw/sagw/commit/f344ac37ac6ae72da12308faaa0f5ee722b7833a))
* install resend as dep instead if dev-dep ([11f1f34](https://github.com/ch-sagw/sagw/commit/11f1f349eeba018a2926c9c3863e80acc32223b0))
* properly catch errors in maintenance scripts ([2271d5a](https://github.com/ch-sagw/sagw/commit/2271d5ad3df1005ccce5ab436080020d4d2de07c))
* remove comments ([8038e4d](https://github.com/ch-sagw/sagw/commit/8038e4d7f4b44d1ca1efd4dd137581903b162a5b))
* remove todo ([c3d844b](https://github.com/ch-sagw/sagw/commit/c3d844bf0df98e8e2eb6db85c1671cd1cbc74055))


### CI

* add mechanism to replicate prod to test and local env ([83d5f43](https://github.com/ch-sagw/sagw/commit/83d5f43269217db791ba6078b540d2518582dcf1))


### Documentation

* add documentaiton for branching and releasing ([2ced819](https://github.com/ch-sagw/sagw/commit/2ced819c4eadcd1fe7deb5c57fb033e03bdc2bfd))
* add documentation about used services ([11f1f34](https://github.com/ch-sagw/sagw/commit/11f1f349eeba018a2926c9c3863e80acc32223b0))
* add documentation for deployments ([c5a0c37](https://github.com/ch-sagw/sagw/commit/c5a0c3782086fe2785fb861ace7bb18684528b06))
* remove todo ([279027a](https://github.com/ch-sagw/sagw/commit/279027adda8537f47937370d62ef2b353b643bd6))
* remove todos ([b539f2f](https://github.com/ch-sagw/sagw/commit/b539f2ffcaf779e9625b810db8075a82e623d98a))
* update comment about visual:check tag ([0e9d638](https://github.com/ch-sagw/sagw/commit/0e9d638c25633f6c8df715c0c2c5194b44bbd45f))
* update documentation about environments ([9d2b418](https://github.com/ch-sagw/sagw/commit/9d2b4182d1d35d472fc7dd446481950c7328dfb0))
* update script commands documentation ([f0e810d](https://github.com/ch-sagw/sagw/commit/f0e810d14913384e350d11275e6fd22207f0c02f))


### Bug Fixes

* add correct syntax line to support --exclude copy flag ([167e2aa](https://github.com/ch-sagw/sagw/commit/167e2aa5a748ed8182de628896748e288dc45aa0))
* make sentry transitions work ([7ddf13b](https://github.com/ch-sagw/sagw/commit/7ddf13bb4667125895b485ae203c2f6e8194223c))
* set correct public server url for vercel env ([f970c23](https://github.com/ch-sagw/sagw/commit/f970c23d2a0fed94d62657588c78f05e0c685bcb))

## [0.2.1](https://github.com/ch-sagw/sagw/compare/v0.2.0...v0.2.1) (2025-04-11)


### Chore

* enable route auth ([cbd9a91](https://github.com/ch-sagw/sagw/commit/cbd9a9112a87adaec2041a7694b06406f22384e4))
* make backup/restore script environment dependant ([cbd9a91](https://github.com/ch-sagw/sagw/commit/cbd9a9112a87adaec2041a7694b06406f22384e4))
* properly forat var names ([5248aca](https://github.com/ch-sagw/sagw/commit/5248aca7d5519168c4861208e0766b8a85821711))
* remove unnecessary scripts, document dev scripts ([cbd9a91](https://github.com/ch-sagw/sagw/commit/cbd9a9112a87adaec2041a7694b06406f22384e4))


### Documentation

* add documentation for restore prefix ([cbd9a91](https://github.com/ch-sagw/sagw/commit/cbd9a9112a87adaec2041a7694b06406f22384e4))
* remove todo's ([fa493c5](https://github.com/ch-sagw/sagw/commit/fa493c531c544a3443c40a876977b5013f411319))
* remove todos ([1babbde](https://github.com/ch-sagw/sagw/commit/1babbded468785dd0c848fdeec4db0234df55330))


### Bug Fixes

* properly configure auth token for sentry ([1babbde](https://github.com/ch-sagw/sagw/commit/1babbded468785dd0c848fdeec4db0234df55330))

## [0.2.0](https://github.com/ch-sagw/sagw/compare/v0.1.5...v0.2.0) (2025-04-10)


### Chore

* add start scripts for all environments, customize vercel build for all envs ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* don't use base64 encoding for db-restore ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* get buckets in helper instead of in calling methods ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* implement various backup maintenance helpers ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* remove staging env, start documenting environments ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* remove staging scripts ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* reorder scripts, add script for backups maintenance ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* silence scss deprecations warning, originating from node_modules ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* split env variables between base and prod/test ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* use correct vercel build command for test ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* wso ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))


### CI

* rename workflow ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))


### Documentation

* add proper documentation for env vars ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* add todo ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* remove done todos ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* remove finished todos ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))
* remove todos ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))


### Features

* add resend email adapter ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))


### Bug Fixes

* send blob data as array buffer ([a003cb9](https://github.com/ch-sagw/sagw/commit/a003cb93cf57fc5a49d7443e03a56f60e5130602))

## [0.1.5](https://github.com/ch-sagw/sagw/compare/v0.1.4...v0.1.5) (2025-04-07)


### Chore

* add node engine ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* add note about docker node version ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* remove permissions to see if fixes issue with vercel not commenting on pr ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* set permission again ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* use only one compose file ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* wso ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))


### CI

* give it pr write permission to fix issue with playwright report comment ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* remove preview build from workflow, let vercel do it ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* rename workflow ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* run correct test command ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* set root ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* use image directly in workflow ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* use updated checkout, use official playwright docker image for prod ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))


### Documentation

* add documentation about node handling, move env-vars and backup docs ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* organize todos ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* remove finished todos ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* update todos ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))


### Bug Fixes

* set test element to block to mitigate screenshot width dimension mismatch ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))


### Test

* add host config again ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))
* try to use official playwright docker image ([c6ecb08](https://github.com/ch-sagw/sagw/commit/c6ecb081ebb859fca5d1e2fc02a213aebf111e4b))

## [0.1.4](https://github.com/ch-sagw/sagw/compare/v0.1.3...v0.1.4) (2025-04-06)


### Chore

* exclude node_modules from stylelint ([2a9d083](https://github.com/ch-sagw/sagw/commit/2a9d083a0cd2558f02adb70c56229c86f2bab28d))
* rename workflows ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))
* rename workflows ([b3a2be2](https://github.com/ch-sagw/sagw/commit/b3a2be27212f5e56e493fc38d9480a1f34cfc4c5))
* use correct node version and reinstall node_modules ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* wso test to rebuild branch ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* wso to check if vercel automatic build is skipped ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))


### CI

* add playwright report to pr ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* again try to skip release branch build after merge ([#22](https://github.com/ch-sagw/sagw/issues/22)) ([aea34ae](https://github.com/ch-sagw/sagw/commit/aea34ae6e19942e7081914732816803ae734efd3))
* build test container manually ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* delete node_modules after testing ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* do manual branch builds ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* do manual branch builds ([#19](https://github.com/ch-sagw/sagw/issues/19)) ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* explicitly exclude release branch ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))
* explicitly exclude release branch ([b3a2be2](https://github.com/ch-sagw/sagw/commit/b3a2be27212f5e56e493fc38d9480a1f34cfc4c5))
* ignore release branch on branch build ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))
* make deploy dependant from test ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* only run workflow un pull_request event ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* redo checkout ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* rename test workflow ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* reorder instructions ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* reorder instructions ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* run test ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* run test as separate job ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* run test in separate workflow ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* run tests before prod deployment ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))
* run tests before prod deployment ([b3a2be2](https://github.com/ch-sagw/sagw/commit/b3a2be27212f5e56e493fc38d9480a1f34cfc4c5))
* run workflow on pull requests ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* skip test ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* stop container after test ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))
* stop docker after test ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))


### Documentation

* add todo ([4c45f50](https://github.com/ch-sagw/sagw/commit/4c45f502700c58cb9bd4131f72124b593458c818))


### Bug Fixes

* only use ignore branches ([c25040f](https://github.com/ch-sagw/sagw/commit/c25040f57fc6d30b1039beeb7d68dc9c22268329))

## [0.1.3](https://github.com/ch-sagw/sagw/compare/v0.1.2...v0.1.3) (2025-04-06)


### Documentation

* remove todo ([#16](https://github.com/ch-sagw/sagw/issues/16)) ([0425476](https://github.com/ch-sagw/sagw/commit/0425476c62f230b6ec2f6ca650f3284e434f649b))

## [0.1.2](https://github.com/ch-sagw/sagw/compare/v0.1.1...v0.1.2) (2025-04-06)


### Chore

* remove comment ([053ccb1](https://github.com/ch-sagw/sagw/commit/053ccb1fc248a67b1b88975f9fedc9ac95356978))


### CI

* add preview deploy on main ([ee485ef](https://github.com/ch-sagw/sagw/commit/ee485ef07c81c7890c5bab5ed458d3ef28df0b54))


### Documentation

* add todos ([4dc1981](https://github.com/ch-sagw/sagw/commit/4dc1981c357213c6e1bf7412b311c6a251b2d17a))

## [0.1.1](https://github.com/ch-sagw/sagw/compare/v0.1.0...v0.1.1) (2025-04-06)


### Chore

* **deps-dev:** bump the development-dependencies group across 1 directory with 16 updates ([f94254c](https://github.com/ch-sagw/sagw/commit/f94254cfe4b5a79d3b136021b47c28a938de0abf))
* **deps:** bump the production-dependencies group across 1 directory with 12 updates ([8da5a6c](https://github.com/ch-sagw/sagw/commit/8da5a6c76f038d26880f6f7e572265fa50d1b657))
* **deps:** bump the production-dependencies group across 1 directory with 12 updates ([1dfec83](https://github.com/ch-sagw/sagw/commit/1dfec83e13cc29320d9d347c7add6641ef7c03c8))
* make stylelint ignore node_modules ([4ba8fd8](https://github.com/ch-sagw/sagw/commit/4ba8fd86e39bf2ae2935b3241761c4e1d351ae21))
* properly time corn-jobs / take time-shift into consideration ([3d23ea9](https://github.com/ch-sagw/sagw/commit/3d23ea9ad24df1dc2fbfd60ceb346d615f37c753))


### Documentation

* add todo ([#14](https://github.com/ch-sagw/sagw/issues/14)) ([23817be](https://github.com/ch-sagw/sagw/commit/23817becc654e4e9f3e61845c4f4ba50e03e8d6f))
* manage todo's ([96dbd87](https://github.com/ch-sagw/sagw/commit/96dbd879becb83d46fc491e8116acbc271ee02a6))

## [0.1.0](https://github.com/ch-sagw/sagw/compare/v0.0.1...v0.1.0) (2025-04-06)


### Chore

* add and configure release-please ([7f9eca3](https://github.com/ch-sagw/sagw/commit/7f9eca3b1d5c1350b5f0cda99245742bc6addd42))
* add automatic visual regression tests on stories files ([5fafb55](https://github.com/ch-sagw/sagw/commit/5fafb55cf5fd77a70fc41e7d3aac674fb67a3a1f))
* add button ([02d07b9](https://github.com/ch-sagw/sagw/commit/02d07b967c515363598777a9ae634c81252ad536))
* add comments in files regarding necessary env-variables ([ec2212e](https://github.com/ch-sagw/sagw/commit/ec2212e60b8543b5c4fc46e57648f2981a4018c3))
* add commitlint, semantic-release, husky, lint-staged ([9f0ca73](https://github.com/ch-sagw/sagw/commit/9f0ca732ccd62eb47916eec05b9f20a6b96c883d))
* add convenience helper to generate component ([f9afba1](https://github.com/ch-sagw/sagw/commit/f9afba11d0afae51970e68631e687e871f853d54))
* add default prop next to -webkit prefixed prop ([4946b16](https://github.com/ch-sagw/sagw/commit/4946b164f250b094c94547d63f7499c86c27c17d))
* add dependabot config ([5f28074](https://github.com/ch-sagw/sagw/commit/5f28074903b0758ae63d58a2d7dc55565626c5d7))
* add dockerized db and add db start to dev script ([fbdc294](https://github.com/ch-sagw/sagw/commit/fbdc294a2c1f2177e3e0d5c79c6a5b09f501b48d))
* add sample component to test storybook integration ([55cca65](https://github.com/ch-sagw/sagw/commit/55cca653910fc0450f44a16fdacd30b6e1400f6b))
* add sentry ([c532513](https://github.com/ch-sagw/sagw/commit/c532513208d1ec41216a84562c6e47bc9d9c1d6c))
* add slack notifications for backups cleanup ([22539e2](https://github.com/ch-sagw/sagw/commit/22539e2707b75dcb3ed8c004a122d0f88e510a35))
* add slack notifications for blob backups ([d7510ef](https://github.com/ch-sagw/sagw/commit/d7510ef8d3fa786a1181253c022aae354f692a37))
* add slack notifications to db backup ([fb48200](https://github.com/ch-sagw/sagw/commit/fb48200d069f44fd7b17457af4dc54358ff0d3b2))
* add storybook ([db20e79](https://github.com/ch-sagw/sagw/commit/db20e79d6eba878bde367bdae4db28b4b848d682))
* add strictrer linting rules and fix linting issues ([dcbd85c](https://github.com/ch-sagw/sagw/commit/dcbd85c175c878274d5037a603c6e4aecfcb665f))
* add stylint ([21efe33](https://github.com/ch-sagw/sagw/commit/21efe33b2cff9937efd957f12c5e5ca016067a50))
* add todos ([b408c01](https://github.com/ch-sagw/sagw/commit/b408c012b192ca603c1333e8927e53593fc7309b))
* add vercel blob storage plugin ([d203b77](https://github.com/ch-sagw/sagw/commit/d203b771a7877f06de63436fa474f61154020e27))
* add webkit to test projects ([88ada75](https://github.com/ch-sagw/sagw/commit/88ada75484e19571f4f7c895a278f8d4d908f5b3))
* also make sure payload has same version as plugins ([b689af9](https://github.com/ch-sagw/sagw/commit/b689af98f03883cbf6867c7ee66d7ebf7744d798))
* better format for backup cleanup slack message ([70e03ad](https://github.com/ch-sagw/sagw/commit/70e03ad467db0cd1c8eb418d9a3468bb8bb6e37c))
* better format slack message for backups cleanup ([0ba7d39](https://github.com/ch-sagw/sagw/commit/0ba7d399a38ce50741c6d2367181d80921e8d028))
* change node version in nvmrc ([0cb71b2](https://github.com/ch-sagw/sagw/commit/0cb71b2df5ccf4ac1c8f98b47f44e1c8c869c11d))
* correctly import dbHelper ([49dedfe](https://github.com/ch-sagw/sagw/commit/49dedfe398ecb8cb14ef3476eccde871e97427b1))
* dockerize tests, revert playwright to not use ct ([1f1700c](https://github.com/ch-sagw/sagw/commit/1f1700c7d05d56b355ed00716c6f81be9ba727e7))
* document env-variables ([5576342](https://github.com/ch-sagw/sagw/commit/55763423f1640f9b8576fb7dcc0d3d930f6a1332))
* don't call exported main method ([16c0bd5](https://github.com/ch-sagw/sagw/commit/16c0bd5191c0e92a491396a3fbb54137087ddbdd))
* exclude convenience helper from ts compilation ([b378994](https://github.com/ch-sagw/sagw/commit/b378994ea2c8298a63becaa2a7a335ba7e67e38a))
* fetch stories manifest from live server ([d1b94e2](https://github.com/ch-sagw/sagw/commit/d1b94e2a3e07373147fa431b169835246223b527))
* fix absolute imports for scss ([236f9bb](https://github.com/ch-sagw/sagw/commit/236f9bb4fc171f75fdfefa115f8b994a49c87d35))
* fix after removing iframe from baseurl ([b7bf920](https://github.com/ch-sagw/sagw/commit/b7bf920d9e888278abf3cf828159e199f3940136))
* fix error handling for cron jobs ([c3447e3](https://github.com/ch-sagw/sagw/commit/c3447e392b143896ad17a85cd33817c6af802872))
* fix linting issues ([7c776a4](https://github.com/ch-sagw/sagw/commit/7c776a4cee883e2a5597f46719110e8f1c9313a9))
* fix linting issues ([b95f9be](https://github.com/ch-sagw/sagw/commit/b95f9bef5ba151f25368217797e5a21794ab91fa))
* fix linting issues ([a8b0d91](https://github.com/ch-sagw/sagw/commit/a8b0d91e55e9a4af62a437e94e2698e07145eb16))
* fix lintstaged command ([30690af](https://github.com/ch-sagw/sagw/commit/30690af77c6e639eae15b5ef3ec9794cce83f635))
* fix lintstaged command ([0293400](https://github.com/ch-sagw/sagw/commit/029340020480b741b728fbb5c8365505114b5ab6))
* fix more linting issues ([9c46fa3](https://github.com/ch-sagw/sagw/commit/9c46fa38cbfa14c54d7160b5373a54d2a7a5dac7))
* fix more linting issues ([e3d0218](https://github.com/ch-sagw/sagw/commit/e3d0218fdf88a4e73de232e08ed974d687367afc))
* fix scss warning ([8edf2b9](https://github.com/ch-sagw/sagw/commit/8edf2b9fc459f2f4ffadd0795a6fef53311c4d04))
* implement backup/restore ([7b8e8bd](https://github.com/ch-sagw/sagw/commit/7b8e8bd8d7646a248c11cb93ed6aa93521d2eccb))
* install vercel ([61686f0](https://github.com/ch-sagw/sagw/commit/61686f0c943da32417b2c13a0cbb65004c6e0a5e))
* keep backups for 1 month ([d81366b](https://github.com/ch-sagw/sagw/commit/d81366ba4734115b23c3330532f1355ec4f8bf86))
* make button uppercase, update screenshots after adopt styling ([60ee783](https://github.com/ch-sagw/sagw/commit/60ee7838a3de33b268715f8bee864c727fd5f2a1))
* make example of ignoring a single story from visual test ([335f63e](https://github.com/ch-sagw/sagw/commit/335f63e22ef71b9b31e18d1613288e9d0d2e3983))
* make scss work in storybook ([9c09f9f](https://github.com/ch-sagw/sagw/commit/9c09f9ff624353e2ef3fae6a3ff923f7031f9577))
* make storybook not opening browser a separate script ([3b84a37](https://github.com/ch-sagw/sagw/commit/3b84a37c9b598724d9aaa390c3541ba951763af0))
* make sure all payloadcms deps have same version ([a1980ad](https://github.com/ch-sagw/sagw/commit/a1980ad1bfb2907fd1e7dfbe36f23e04674fcba2))
* manage todos ([1253a3e](https://github.com/ch-sagw/sagw/commit/1253a3e2c2853d7493d820eaeb17d005ed08849a))
* manage todos ([ee09573](https://github.com/ch-sagw/sagw/commit/ee0957311cb2293fbacff892b5c6321307e7d6f5))
* mount node_modules in docker ([69f588e](https://github.com/ch-sagw/sagw/commit/69f588eceb88d74e46ffc17e656d399aeef4076e))
* move snapshots inside components folder ([c61c139](https://github.com/ch-sagw/sagw/commit/c61c139309ebed61cc51420305c5796af7137b0b))
* move testing-helpers into src, use absoulte imports everywhere, add missing screenshots ([0178aab](https://github.com/ch-sagw/sagw/commit/0178aabf0e43570261c9a0988c761dae41b05560))
* note docker and compose ([37ca994](https://github.com/ch-sagw/sagw/commit/37ca994bdd7f87ed5008d1de36121009d6ae6678))
* prevent storybook from opening browser ([81fa67c](https://github.com/ch-sagw/sagw/commit/81fa67cc53c0428946d8bfa8a1f453a6da100fdd))
* properly format blob backup ([aa88978](https://github.com/ch-sagw/sagw/commit/aa88978431f044a06b87f1a4f3ac6eabc24a3c98))
* properly time cron jobs ([1b14dd0](https://github.com/ch-sagw/sagw/commit/1b14dd0c657e6518541b5da7e575f8bacc87f123))
* put test relevant strings into config ([927a883](https://github.com/ch-sagw/sagw/commit/927a88338ae962fd2409d45dfe10929ea701fa11))
* refactor to enable individual tests and reuse logic from auto test generation ([ac9359d](https://github.com/ch-sagw/sagw/commit/ac9359d168a5410f96b68dcdb6ee782ed8567561))
* remove button ([29b0715](https://github.com/ch-sagw/sagw/commit/29b071547c1c86905760f8c2f68e13874004ccac))
* remove comment and manage todos ([b167fef](https://github.com/ch-sagw/sagw/commit/b167fef8e0d85e05e18f40ddbe8be280f932e743))
* remove done todo's ([b8a6dd9](https://github.com/ch-sagw/sagw/commit/b8a6dd90c26cfe9d2caa800809a7e0b64a5dd69b))
* remove host config ([f7e20dd](https://github.com/ch-sagw/sagw/commit/f7e20dda3a4a724c6c67f46c7128d7fc38ebef5b))
* remove iframe from base url ([5f1ea77](https://github.com/ch-sagw/sagw/commit/5f1ea7757babd9e3fa3a0caf715948154bbcc1fb))
* remove node version ([96aaa60](https://github.com/ch-sagw/sagw/commit/96aaa60d8b592b1bf99250af2d216b7fbcbfd904))
* remove obsolete docker stuff ([91215b4](https://github.com/ch-sagw/sagw/commit/91215b490b7f37cab743401bbc0d3b35ddb3e2d3))
* remove prettier ([08af42d](https://github.com/ch-sagw/sagw/commit/08af42d9215530ab61971bb8a02d2e473a78b0e0))
* remove prettier from extensions ([5e3f492](https://github.com/ch-sagw/sagw/commit/5e3f49274d9a79dc992e76ddbfd74d180ef3912b))
* remove semantic release ([836836f](https://github.com/ch-sagw/sagw/commit/836836f9bd5ea6e2ede1a9487b0a516090aaf2d8))
* rename docker and compose file ([9a1ebfa](https://github.com/ch-sagw/sagw/commit/9a1ebfa080c72e7de833a6ddb8338fb2b1cd8551))
* rename payload initially provide docker stuff ([4819ef8](https://github.com/ch-sagw/sagw/commit/4819ef850e78553ff21c6bd2536d8b74c62525f9))
* run storybook before running tests ([2ebca9b](https://github.com/ch-sagw/sagw/commit/2ebca9bb936a295023c806c1e2a8ae48c1c78fc3))
* set formatters to vscode defaults ([5be01a1](https://github.com/ch-sagw/sagw/commit/5be01a1e77f7c99c2a950f9906dd89a6ee96ee93))
* set localhost as next-url for now ([bc65f7c](https://github.com/ch-sagw/sagw/commit/bc65f7c69041650ca296449ab3adff5840ad2b73))
* set proper target on staging build ([a6c5162](https://github.com/ch-sagw/sagw/commit/a6c51629b1549a140484a68cae6f0de15bf06237))
* set version to 0.0.1 ([6bd0634](https://github.com/ch-sagw/sagw/commit/6bd0634cb0b42f108a74b594aeda44d30957f410))
* try using non-es6 method declaration ([c008c9b](https://github.com/ch-sagw/sagw/commit/c008c9b360de6d69ff1630ae66a09b390083bf2c))
* uninstall obsolete storybook addons, fix more linting issues ([b76a5b9](https://github.com/ch-sagw/sagw/commit/b76a5b9290f5f0e74eccf742fd83990e108a91e3))
* upadte after build ([340de5c](https://github.com/ch-sagw/sagw/commit/340de5c965105396cd2b209b8f73db1c6102c5b0))
* update documentation ([3162598](https://github.com/ch-sagw/sagw/commit/316259875be19fa8e2eff56408f820fc1f58a974))
* update screenshots after using node-bookworm image ([f8c7ac4](https://github.com/ch-sagw/sagw/commit/f8c7ac47f540da63793a164522a3bcfd6b480f0a))
* update todos ([d95f8a0](https://github.com/ch-sagw/sagw/commit/d95f8a0759d48820efff4af99a1c8fa9f4b577c6))
* upgrade storybook ([1b34ff1](https://github.com/ch-sagw/sagw/commit/1b34ff1930f5a24de41dce2879d1f4e3d0d1186b))
* use global ignores, use meta dirname ([6af70e7](https://github.com/ch-sagw/sagw/commit/6af70e7b609a92650854fd8de8fdabe202f2b24f))
* use node docker image instead of playwright image and install playwright ([6680d58](https://github.com/ch-sagw/sagw/commit/6680d58a2576acad59f4650465b06a84184c222a))
* use scss, add functions, utilities, vars etc ([094e3ab](https://github.com/ch-sagw/sagw/commit/094e3ab98eda6507c364d9627a5ee553aee96ee7))
* write button wit capital start letter ([f2b07b1](https://github.com/ch-sagw/sagw/commit/f2b07b1584c1fcb5c9b72506846d93f2d0928ba6))


### Features

* initial commit ([26b99c5](https://github.com/ch-sagw/sagw/commit/26b99c5c5b2a34d7b4a2842ebdb3b77a92a0ccd7))


### Test

* add playwright for component tests ([683f28e](https://github.com/ch-sagw/sagw/commit/683f28eacef1ec3d51bc4525b1d69469f002ef15))
