#!/bin/bash
# Script de instalação automática — Edu BNCC no VPS Hostinger
# Domínio: pascoaa2026.shop
# Execute como root: bash setup.sh

set -e
DOMAIN="pascoaa2026.shop"
EMAIL="seu@email.com"  # <-- altere para seu e-mail real

echo "=============================="
echo " Edu BNCC — Setup VPS"
echo "=============================="

# 1. Atualizar sistema
echo "[1/8] Atualizando sistema..."
apt update && apt upgrade -y

# 2. Instalar dependências
echo "[2/8] Instalando nginx, certbot, node, pm2..."
apt install -y nginx certbot python3-certbot-nginx curl

# Instalar Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Instalar PM2
npm install -g pm2

# 3. Criar estrutura de diretórios
echo "[3/8] Criando diretórios..."
mkdir -p /var/www/edubncc/frontend
mkdir -p /var/www/edubncc/api
mkdir -p /var/log/edubncc

# 4. Copiar frontend
echo "[4/8] Copiando frontend..."
cp -r ./frontend/* /var/www/edubncc/frontend/

# 5. Copiar API
echo "[5/8] Copiando API..."
cp -r ./api/* /var/www/edubncc/api/
chmod +x /var/www/edubncc/api/start.sh

# 6. Configurar nginx (sem SSL primeiro)
echo "[6/8] Configurando nginx..."
cat > /etc/nginx/sites-available/edubncc << 'NGINXEOF'
server {
    listen 80;
    server_name pascoaa2026.shop www.pascoaa2026.shop;

    root /var/www/edubncc/frontend;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location = /sw.js {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        add_header Service-Worker-Allowed "/";
    }

    location = /manifest.json {
        add_header Cache-Control "no-cache";
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }
}
NGINXEOF

ln -sf /etc/nginx/sites-available/edubncc /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

# 7. SSL com Let's Encrypt
echo "[7/8] Configurando SSL (HTTPS)..."
certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m $EMAIL
systemctl reload nginx

# 8. Iniciar API com PM2
echo "[8/8] Iniciando API com PM2..."
cd /var/www/edubncc/api
pm2 start /root/deploy/ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root | tail -1 | bash

echo ""
echo "=============================="
echo " Instalação concluída!"
echo " Acesse: https://$DOMAIN"
echo "=============================="
