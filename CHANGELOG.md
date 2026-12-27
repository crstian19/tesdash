# Changelog

## [v1.1.1](https://github.com/crstian19/tesdash/releases/tag/v1.1.1)

[Compare to previous version](https://github.com/crstian19/tesdash/compare/v1.1.0...v1.1.1)

### Privacy notice for self-hosters

**Please update if you run your own copy of Tesdash.** The analytics address was hardcoded, so self-hosted copies of every version up to and including 1.1.0 sent usage statistics to the maintainer's Umami server. The FAQ wrongly said that nothing was sent to a server.

Version 1.1.0 also loaded Umami's session recorder, which could record a sample of visits, including the names and URLs of custom apps shown on screen. Session recordings are now turned off on that server.

From this version on, a self-hosted copy sends no analytics unless you set your own Umami server at build time. See the Analytics section of the README.

### Bug Fixes

- make analytics opt-in and correct the privacy information (#93) ([2483ff3](https://github.com/crstian19/tesdash/commit/2483ff3f8c00bca5346a17ef84b6d6b0b80dfd14))

### Also in this release

- tesda.sh still collects usage statistics and click and scroll heatmaps, without session recordings
- Explain what is collected in the FAQ, in all 13 languages, and in a new privacy section on the legal page
- Add a button on the legal page to turn statistics off in your browser

## [v1.1.0](https://github.com/crstian19/tesdash/releases/tag/v1.1.0)

[Compare to previous version](https://github.com/crstian19/tesdash/compare/v1.0.5...v1.1.0)

### Features

- add Christmas snow and festive logo (#91) ([1cd9974](https://github.com/crstian19/tesdash/commit/1cd997450f9f5ab939e9b6c46886ebcc12d6235a))

### Also in this release

- Add a Community category with TeslaWave, by Meg4mi (#72)
- Add a donation prompt with a GitHub star option (#68)
- Replace Buy Me a Coffee with Ko-fi in the support modal (#81)
- Add Murcia flags to the footer (#69)
- Fix buttons and other page scripts not working after a view transition, by Javier Aguilera (#77)
- Point canonical URLs at tesda.sh (#71)
- Add the Umami session recorder (#82)
- Optimize images (#75)
- Add unit and end-to-end tests, and run type-check, unit tests and build on every PR (#74, #86)
