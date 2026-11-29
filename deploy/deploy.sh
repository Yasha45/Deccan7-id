#!/usr/bin/env bash
# Build locally and publish to the VPS with an atomic symlink switch (instant rollback possible).
#   ./deploy/deploy.sh user@server https://example.com
# Also updates the contact service (code + deps + restart) every time.
set -euo pipefail
TARGET="${1:?usage: deploy.sh user@server https://your-domain}"
SITE_URL="${2:?usage: deploy.sh user@server https://your-domain}"
cd "$(dirname "$0")/.."

SITE_URL="$SITE_URL" npm run build:prod
REL="$(date +%Y%m%d%H%M%S)"
BASE=/var/www/deccan7

rsync -az --delete public/ "$TARGET:$BASE/releases/$REL/"
rsync -az --relative server package.json package-lock.json "$TARGET:/opt/deccan7-contact/"

ssh "$TARGET" bash -s <<REMOTE
set -euo pipefail
cd /opt/deccan7-contact && npm ci --omit=dev --silent
ln -sfn $BASE/releases/$REL $BASE/current
ls -1dt $BASE/releases/* | tail -n +6 | xargs -r rm -rf
sudo systemctl restart deccan7-contact
REMOTE

echo "Deployed release $REL -> $SITE_URL"
echo "Rollback: ssh $TARGET 'ln -sfn $BASE/releases/<older> $BASE/current'"
