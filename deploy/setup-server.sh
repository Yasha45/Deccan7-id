#!/usr/bin/env bash
# One-time server setup for Ubuntu/Debian. Run as root on the VPS:
#   sudo bash setup-server.sh example.com
# Installs nginx + Node 20, creates the service user and directories, installs the nginx site and systemd unit.
# Run it from the repo's deploy/ directory (it reads the files next to it).
set -euo pipefail
DOMAIN="${1:?usage: setup-server.sh <domain>}"
HERE="$(cd "$(dirname "$0")" && pwd)"

apt-get update
apt-get install -y nginx rsync curl ca-certificates certbot python3-certbot-nginx
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

id deccan7 >/dev/null 2>&1 || useradd --system --home /opt/deccan7-contact --shell /usr/sbin/nologin deccan7
mkdir -p /var/www/deccan7/releases /opt/deccan7-contact /etc/deccan7 /var/lib/deccan7
chown -R deccan7:deccan7 /var/lib/deccan7
# The deploy user (whoever you ssh in as) must be able to write here:
chown -R "${SUDO_USER:-root}":"${SUDO_USER:-root}" /var/www/deccan7 /opt/deccan7-contact

[ -f /etc/deccan7/contact.env ] || { install -m 600 -o root -g root "$HERE/contact.env.example" /etc/deccan7/contact.env; echo ">> Edit /etc/deccan7/contact.env with your SMTP details"; }
chmod 640 /etc/deccan7/contact.env; chgrp deccan7 /etc/deccan7/contact.env

mkdir -p /etc/nginx/snippets
install -m 644 "$HERE/security-headers.conf" /etc/nginx/snippets/deccan7-security.conf
sed "s/example\.com/${DOMAIN}/g" "$HERE/nginx.conf" > /etc/nginx/sites-available/deccan7
ln -sf /etc/nginx/sites-available/deccan7 /etc/nginx/sites-enabled/deccan7
rm -f /etc/nginx/sites-enabled/default
install -m 644 "$HERE/deccan7-contact.service" /etc/systemd/system/deccan7-contact.service
systemctl daemon-reload
systemctl enable deccan7-contact
nginx -t && systemctl reload nginx

cat <<MSG

Server is ready. Next:
  1. Point DNS (A record for @ and www) at this server's IP.
  2. From your computer:  ./deploy/deploy.sh user@this-server https://${DOMAIN}
  3. Edit /etc/deccan7/contact.env, then: sudo systemctl restart deccan7-contact
  4. Enable HTTPS (after DNS resolves):  sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}
MSG
