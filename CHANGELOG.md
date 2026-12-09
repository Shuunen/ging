# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Added

- Send a `Content-Security-Policy` header that only runs the scripts of the app, with a nonce stamped on them at build time
- Show the Netlify deploy status badge in the readme
- Link the web app manifest from the page so the app can be installed
- Add a favicon and a theme color to the page
- Cache the app for offline use with a service worker that updates itself

### Changed

- Update `@octokit/types` to 19
- Generate the app icons from the logo with `build:assets`
- Stop reporting the compressed size of the files at build time
- Move the dev port to 5102 to follow the port scheme
- Align the web manifest colors and the VS Code window colors on the theme color
- Rename the web app manifest to `manifest.webmanifest`, the standard extension

## [0.5.1] - 2026-11-13

### Changed in 0.5.1

- Move the Tailwind packages that are only used at build time to the dev dependencies
- Move the todo list from the README to a `TODOS.md` file
- Add a `VERSION` file
- Cache the pnpm store in the CI
- Silence the test output with the dot reporter
