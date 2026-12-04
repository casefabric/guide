# syntax=docker/dockerfile:1
#
# guide.casefabric.com – static Docusaurus site served by an unprivileged nginx.
#
#   docker build -t guide .
#   docker run --rm -p 8080:8080 --read-only --tmpfs /tmp \
#     --cap-drop ALL --security-opt no-new-privileges guide
#
# Stage 1 builds the site with the dependency versions pinned in website/yarn.lock;
# stage 2 ships only the generated files plus nginx – no Node, no sources.

ARG NODE_IMAGE=node:26-alpine
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.31-alpine
# Same version as "packageManager" in website/package.json.
ARG YARN_VERSION=1.22.22

# ------------------------------------------------------------------ build
FROM ${NODE_IMAGE} AS build

# The Node image no longer ships yarn.
ARG YARN_VERSION
RUN npm install --global --no-audit --no-fund "yarn@${YARN_VERSION}"

# Build as the image's unprivileged user.
RUN install -d -o node -g node /src/website /src/docs
USER node
WORKDIR /src/website

# Dependencies first: this layer is reused as long as the lockfile does not change.
COPY --chown=node:node website/package.json website/yarn.lock ./
RUN yarn install --frozen-lockfile --non-interactive && yarn cache clean

COPY --chown=node:node docs /src/docs
COPY --chown=node:node website ./

ENV NODE_ENV=production
RUN yarn build --out-dir /tmp/public \
 && find /tmp/public -type d -exec chmod 0555 {} + \
 && find /tmp/public -type f -exec chmod 0444 {} +

# ---------------------------------------------------------------- runtime
FROM ${NGINX_IMAGE} AS runtime

LABEL org.opencontainers.image.title="guide" \
      org.opencontainers.image.description="guide.casefabric.com static site (Docusaurus) served by unprivileged nginx" \
      org.opencontainers.image.source="https://github.com/casefabric"

# Image already runs as uid 101 (nginx), listens on 8080 and keeps its pid and
# temp files in /tmp, so it works with a read-only root filesystem.
USER root
RUN rm -rf /usr/share/nginx/html/* /etc/nginx/conf.d/* \
 && install -d -m 0755 /etc/nginx/snippets
COPY --chown=root:root --chmod=0444 docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --chown=root:root --chmod=0444 docker/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
# Site files owned by root and read-only: the nginx user can serve but not modify them.
COPY --from=build --chown=root:root /tmp/public /usr/share/nginx/html
USER 101

EXPOSE 8080
STOPSIGNAL SIGQUIT

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
