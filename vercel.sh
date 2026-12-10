#!/usr/bin/env bash
set -euo pipefail

TARGET="${BUILD_TARGET:-payload}"  # default to payload

case "$TARGET" in
  payload)
    export ENV=prod

    # Database migrations (src/migrations) run before the build, but only
    # if the deploy workflow asks for it (test and prod deployments, see
    # docs/deployments.md). Pull request previews are built by Vercel
    # without this flag: they share the database with the test
    # environment and must not migrate it.
    # If a migration fails, the build is aborted and nothing is deployed.
    if [ "${RUN_MIGRATIONS:-false}" = "true" ]; then
      npm run migrate
    fi

    npm run build:prod
    ;;
  storybook) npm run build-storybook ;;
  *)
    echo "Unknown BUILD_TARGET: $TARGET" >&2
    exit 1
    ;;
esac