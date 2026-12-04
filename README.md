# CaseFabric usage reference guide

This guide is built with [Docusaurus](https://docusaurus.io/) (version 3) and published on https://guide.casefabric.com.

## Authoring

Node.js 20 or newer and yarn 1 are required. When you start for the first time, start a terminal and:

1. `cd website`
2. `yarn install`
3. `yarn start`

Thereafter only `yarn start` is required. `yarn build` builds the site into `website/build` and fails on broken links and images.

When you add a new file, you need to add it as a menu item in `website/sidebars.js`.

Links to other pages and to images are relative to the file itself and include the extension, for example `[Authentication](../engine/authentication.md)` and `![Image](../assets/designer/devtools.png)`.

## Docker image and deployment

The `Dockerfile` builds the site and serves it with an unprivileged nginx on port 8080:

    docker build -t guide .
    docker run --rm -p 8080:8080 --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges guide

Every push to `main` makes CircleCI (`.circleci/config.yml`) build the image, push it to Docker Hub as `casefabric/guide:latest` and restart the Hostim app `guide`, which then pulls the new image.
