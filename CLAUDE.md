# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The source of the CaseFabric reference guide, published at https://guide.casefabric.com. It is a **Docusaurus 3** site (classic preset, docs only: no blog, no landing page, no search). The repository is content plus packaging: Markdown in `docs/`, the Docusaurus project in `website/`, and a Docker image that serves the built site with nginx.

There are no tests or linters; the build is the check.

## Commands

All yarn commands run from `website/` (the root `yarn.lock` is an empty placeholder). Node.js ≥ 20, yarn 1.

```sh
cd website
yarn install     # first time only
yarn start       # dev server with live reload
yarn build       # static site into website/build
yarn serve       # serve website/build locally
```

`yarn build` fails on broken links, broken Markdown links and missing images (`onBrokenLinks` and `markdown.hooks` in `docusaurus.config.js` are set to `throw`); broken anchors are only warnings. Run it after every content change.

`resolutions` in `website/package.json` forces patched versions of four build-time packages that Docusaurus 3.10.2 still pins to vulnerable releases (`yarn audit` is clean with them). When upgrading Docusaurus, remove the entries, run `yarn audit`, and put back only what is still reported.

Docker image, from the repository root:

```sh
docker build -t guide .
docker run --rm -p 8080:8080 --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges guide
```

## Deployment

Every push to `main` runs `.circleci/config.yml`: it builds the image, pushes it to Docker Hub as `casefabric/guide:latest` (the only tag published) and restarts the Hostim app `guide` in project `hpr-30b34483`; Hostim pulls `latest` again on restart, so the restart is the deploy. Credentials come from the CircleCI context `website-hostim`, shared with the `casefabric-website` repository, whose pipeline this one is modelled on.

`amplify.yml` is the former AWS Amplify build; it is kept in step with the build output (`website/build`) but is not the deployment path.

## Structure and conventions

- `docs/<section>/<name>.md`: one folder per sidebar section. Each file starts with front matter `id`, `title`, `sidebar_label`; the `id` equals the file name, and the doc id used in the sidebar is `<folder>/<name>`. Front matter is strict YAML: quote a value that contains `: ` (`title: "Chapter 1: Create dossier"`) and never leave a key empty.
- `website/docusaurus.config.js` reads the docs from `../docs` and serves them under `/docs`. The top navigation (`themeConfig.navbar.items`) has one entry per section.
- `website/sidebars.js`: **a new doc does not appear in the navigation until it is added here.**
- `.md` files are parsed as CommonMark, not MDX (`markdown.format: 'detect'`), so plain HTML such as `<br/>` and `<table>` is fine and JSX is not available. Markdown inside an HTML block is not rendered.
- Links to other docs and to images are relative to the file and include the extension: `[text](../engine/authentication.md#case-team)`, `![Image](../assets/designer/devtools.png)`. Do not use extension-less or `/docs/...` links: Docusaurus only validates and rewrites file links.
- Images live in `docs/assets/<section>/`; `custom-picture-sources/` holds the PowerPoint source of the diagrams.
- `website/src/css/custom.css` holds the CaseFabric colours and fonts as Infima variables; fonts and logos are in `website/static/`.

### URLs

`trailingSlash: false` makes Docusaurus write every page as `<path>.html`. `docker/nginx/default.conf` serves it as `<path>`, redirects `/` to `/docs` and trailing-slash URLs to the slash-less form. Because the files carry the `.html` name, links to the former Docusaurus 1 site (`/docs/<section>/<id>.html`) still resolve; keep file names and folders stable for that reason.

`docker/nginx/security-headers.conf` sets the Content-Security-Policy: scripts allow `'unsafe-inline'` because Docusaurus emits inline scripts, everything else is same-origin. Adding a third-party script, font or search service requires extending it.

## Adding a Case Engine release

A release touches three files:

1. `docs/release/<version>.md`: front matter `id: <version>`, `title: Case Engine Release <version>`, `sidebar_label: <version>`; then a `# <Release name>` heading, a description, and where applicable a "Tickets closed" table linking to `https://github.com/casefabric/case-engine/issues/<n>`.
2. `docs/release/overview.md`: add a row at the top of the table: date as `DD-MM-YYYY`, version, and the release name, each linking to the release file.
3. `website/sidebars.js`: add the version at the start of the `releases` array (newest first).

Releases of the Mendix DCM module are not separate files; they are added as a `## Release x.y.z` section at the top of `docs/mendix/releases.md`.
