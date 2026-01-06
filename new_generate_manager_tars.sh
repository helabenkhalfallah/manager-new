#!/bin/bash
set -e

echo "=== Génération des tars new_manager (v3) ==="
cd /home/ubuntu/aiapp/frontend

rm -f /home/ubuntu/new_manager.*.tar

# ============================================================
# TARS GÉNÉRAUX
# ============================================================

echo "Création new_manager.core.tar..."
tar -cf /home/ubuntu/new_manager.core.tar \
    ./vite.config.ts \
    ./package.json \
    ./index.html \
    ./tsconfig.json \
    ./tsconfig.node.json \
    ./tailwind.config.js \
    ./postcss.config.js \
    ./scripts \
    ./src/components \
    ./src/contexts \
    ./src/design-system \
    ./src/hooks \
    ./src/i18n \
    ./src/lib \
    ./src/services \
    ./src/styles \
    ./src/types \
    ./src/App.tsx \
    ./src/main.tsx \
    ./src/index.css

echo "Création new_manager.locales.tar..."
tar -cf /home/ubuntu/new_manager.locales.tar \
    ./public/locales

echo "Création new_manager.login.tar..."
tar -cf /home/ubuntu/new_manager.login.tar \
    ./src/pages/Login.tsx \
    ./src/pages/Login.css

echo "Création new_manager.placeholder.tar..."
tar -cf /home/ubuntu/new_manager.placeholder.tar \
    ./src/pages/_placeholder

# ============================================================
# BARE-METAL
# NAV2: dedicated, general, storage, vps
# ============================================================

echo "Création new_manager.bare-metal.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.tar \
    ./src/pages/bare-metal

echo "Création new_manager.bare-metal.core.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.core.tar \
    ./src/pages/bare-metal/index.tsx \
    ./src/pages/bare-metal/index.css \
    ./src/pages/bare-metal/index.service.ts

echo "Création new_manager.bare-metal.dedicated.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.dedicated.tar \
    ./src/pages/bare-metal/dedicated

echo "Création new_manager.bare-metal.general.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.general.tar \
    ./src/pages/bare-metal/general

echo "Création new_manager.bare-metal.storage.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.storage.tar \
    ./src/pages/bare-metal/storage

echo "Création new_manager.bare-metal.vps.tar..."
tar -cf /home/ubuntu/new_manager.bare-metal.vps.tar \
    ./src/pages/bare-metal/vps

# ============================================================
# GENERAL
# NAV2: account, api, billing, carbon, general, support
# ============================================================

echo "Création new_manager.general.tar..."
tar -cf /home/ubuntu/new_manager.general.tar \
    ./src/pages/general

echo "Création new_manager.general.core.tar..."
tar -cf /home/ubuntu/new_manager.general.core.tar \
    ./src/pages/general/index.tsx

echo "Création new_manager.general.account.tar..."
tar -cf /home/ubuntu/new_manager.general.account.tar \
    ./src/pages/general/account

echo "Création new_manager.general.api.tar..."
tar -cf /home/ubuntu/new_manager.general.api.tar \
    ./src/pages/general/api

echo "Création new_manager.general.billing.tar..."
tar -cf /home/ubuntu/new_manager.general.billing.tar \
    ./src/pages/general/billing

echo "Création new_manager.general.carbon.tar..."
tar -cf /home/ubuntu/new_manager.general.carbon.tar \
    ./src/pages/general/carbon

echo "Création new_manager.general.general.tar..."
tar -cf /home/ubuntu/new_manager.general.general.tar \
    ./src/pages/general/general

echo "Création new_manager.general.support.tar..."
tar -cf /home/ubuntu/new_manager.general.support.tar \
    ./src/pages/general/support

# ============================================================
# IAM
# NAV2: general, identities, keys, observability, policies, secrets, settings
# ============================================================

echo "Création new_manager.iam.tar..."
tar -cf /home/ubuntu/new_manager.iam.tar \
    ./src/pages/iam

echo "Création new_manager.iam.core.tar..."
tar -cf /home/ubuntu/new_manager.iam.core.tar \
    ./src/pages/iam/index.tsx

echo "Création new_manager.iam.general.tar..."
tar -cf /home/ubuntu/new_manager.iam.general.tar \
    ./src/pages/iam/general

echo "Création new_manager.iam.identities.tar..."
tar -cf /home/ubuntu/new_manager.iam.identities.tar \
    ./src/pages/iam/identities

echo "Création new_manager.iam.keys.tar..."
tar -cf /home/ubuntu/new_manager.iam.keys.tar \
    ./src/pages/iam/keys

echo "Création new_manager.iam.observability.tar..."
tar -cf /home/ubuntu/new_manager.iam.observability.tar \
    ./src/pages/iam/observability

echo "Création new_manager.iam.policies.tar..."
tar -cf /home/ubuntu/new_manager.iam.policies.tar \
    ./src/pages/iam/policies

echo "Création new_manager.iam.secrets.tar..."
tar -cf /home/ubuntu/new_manager.iam.secrets.tar \
    ./src/pages/iam/secrets

echo "Création new_manager.iam.settings.tar..."
tar -cf /home/ubuntu/new_manager.iam.settings.tar \
    ./src/pages/iam/settings

# ============================================================
# LICENSE
# NAV2: cloudlinux, cpanel, directadmin, general, office, plesk, sqlserver, virtuozzo, windows
# ============================================================

echo "Création new_manager.license.tar..."
tar -cf /home/ubuntu/new_manager.license.tar \
    ./src/pages/license

echo "Création new_manager.license.core.tar..."
tar -cf /home/ubuntu/new_manager.license.core.tar \
    ./src/pages/license/index.tsx \
    ./src/pages/license/licence.types.ts \
    ./src/pages/license/styles.css

echo "Création new_manager.license.cloudlinux.tar..."
tar -cf /home/ubuntu/new_manager.license.cloudlinux.tar \
    ./src/pages/license/cloudlinux

echo "Création new_manager.license.cpanel.tar..."
tar -cf /home/ubuntu/new_manager.license.cpanel.tar \
    ./src/pages/license/cpanel

echo "Création new_manager.license.directadmin.tar..."
tar -cf /home/ubuntu/new_manager.license.directadmin.tar \
    ./src/pages/license/directadmin

echo "Création new_manager.license.general.tar..."
tar -cf /home/ubuntu/new_manager.license.general.tar \
    ./src/pages/license/general

echo "Création new_manager.license.office.tar..."
tar -cf /home/ubuntu/new_manager.license.office.tar \
    ./src/pages/license/office

echo "Création new_manager.license.plesk.tar..."
tar -cf /home/ubuntu/new_manager.license.plesk.tar \
    ./src/pages/license/plesk

echo "Création new_manager.license.sqlserver.tar..."
tar -cf /home/ubuntu/new_manager.license.sqlserver.tar \
    ./src/pages/license/sqlserver

echo "Création new_manager.license.virtuozzo.tar..."
tar -cf /home/ubuntu/new_manager.license.virtuozzo.tar \
    ./src/pages/license/virtuozzo

echo "Création new_manager.license.windows.tar..."
tar -cf /home/ubuntu/new_manager.license.windows.tar \
    ./src/pages/license/windows

# ============================================================
# NETWORK
# NAV2: anti-ddos-game, anti-ddos-vac, cdn, general, load-balancer, ovhcloud-connect, subnet, vpn, vrack
# ============================================================

echo "Création new_manager.network.tar..."
tar -cf /home/ubuntu/new_manager.network.tar \
    ./src/pages/network

echo "Création new_manager.network.core.tar..."
tar -cf /home/ubuntu/new_manager.network.core.tar \
    ./src/pages/network/index.tsx \
    ./src/pages/network/NetworkDashboard.css \
    ./src/pages/network/NetworkDashboard.ts

echo "Création new_manager.network.anti-ddos-game.tar..."
tar -cf /home/ubuntu/new_manager.network.anti-ddos-game.tar \
    ./src/pages/network/anti-ddos-game

echo "Création new_manager.network.anti-ddos-vac.tar..."
tar -cf /home/ubuntu/new_manager.network.anti-ddos-vac.tar \
    ./src/pages/network/anti-ddos-vac

echo "Création new_manager.network.cdn.tar..."
tar -cf /home/ubuntu/new_manager.network.cdn.tar \
    ./src/pages/network/cdn

echo "Création new_manager.network.general.tar..."
tar -cf /home/ubuntu/new_manager.network.general.tar \
    ./src/pages/network/general

echo "Création new_manager.network.load-balancer.tar..."
tar -cf /home/ubuntu/new_manager.network.load-balancer.tar \
    ./src/pages/network/load-balancer

echo "Création new_manager.network.ovhcloud-connect.tar..."
tar -cf /home/ubuntu/new_manager.network.ovhcloud-connect.tar \
    ./src/pages/network/ovhcloud-connect

echo "Création new_manager.network.subnet.tar..."
tar -cf /home/ubuntu/new_manager.network.subnet.tar \
    ./src/pages/network/subnet

echo "Création new_manager.network.vpn.tar..."
tar -cf /home/ubuntu/new_manager.network.vpn.tar \
    ./src/pages/network/vpn

echo "Création new_manager.network.vrack.tar..."
tar -cf /home/ubuntu/new_manager.network.vrack.tar \
    ./src/pages/network/vrack

# ============================================================
# PRIVATE-CLOUD
# NAV2: general, managed-baremetal, nutanix, sap, storage, veeam, vmware
# ============================================================

echo "Création new_manager.private-cloud.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.tar \
    ./src/pages/private-cloud

echo "Création new_manager.private-cloud.core.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.core.tar \
    ./src/pages/private-cloud/index.tsx

echo "Création new_manager.private-cloud.general.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.general.tar \
    ./src/pages/private-cloud/general

echo "Création new_manager.private-cloud.managed-baremetal.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.managed-baremetal.tar \
    ./src/pages/private-cloud/managed-baremetal

echo "Création new_manager.private-cloud.nutanix.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.nutanix.tar \
    ./src/pages/private-cloud/nutanix

echo "Création new_manager.private-cloud.sap.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.sap.tar \
    ./src/pages/private-cloud/sap

echo "Création new_manager.private-cloud.storage.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.storage.tar \
    ./src/pages/private-cloud/storage

echo "Création new_manager.private-cloud.veeam.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.veeam.tar \
    ./src/pages/private-cloud/veeam

echo "Création new_manager.private-cloud.vmware.tar..."
tar -cf /home/ubuntu/new_manager.private-cloud.vmware.tar \
    ./src/pages/private-cloud/vmware

# ============================================================
# PUBLIC-CLOUD
# NAV2: ai-ml, compute, containers, databases, general, network, project, quantum, storage
# ============================================================

echo "Création new_manager.public-cloud.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.tar \
    ./src/pages/public-cloud

echo "Création new_manager.public-cloud.core.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.core.tar \
    ./src/pages/public-cloud/index.tsx \
    ./src/pages/public-cloud/PublicCloudDashboard.service.ts \
    ./src/pages/public-cloud/styles.css

echo "Création new_manager.public-cloud.ai-ml.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.ai-ml.tar \
    ./src/pages/public-cloud/ai-ml

echo "Création new_manager.public-cloud.compute.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.compute.tar \
    ./src/pages/public-cloud/compute

echo "Création new_manager.public-cloud.containers.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.containers.tar \
    ./src/pages/public-cloud/containers

echo "Création new_manager.public-cloud.databases.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.databases.tar \
    ./src/pages/public-cloud/databases

echo "Création new_manager.public-cloud.general.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.general.tar \
    ./src/pages/public-cloud/general

echo "Création new_manager.public-cloud.network.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.network.tar \
    ./src/pages/public-cloud/network

echo "Création new_manager.public-cloud.project.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.project.tar \
    ./src/pages/public-cloud/project

echo "Création new_manager.public-cloud.quantum.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.quantum.tar \
    ./src/pages/public-cloud/quantum

echo "Création new_manager.public-cloud.storage.tar..."
tar -cf /home/ubuntu/new_manager.public-cloud.storage.tar \
    ./src/pages/public-cloud/storage

# ============================================================
# WEB-CLOUD
# NAV2: access, domains, emails, hosting, voip, wordpress
# ============================================================

echo "Création new_manager.web-cloud.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.tar \
    ./src/pages/web-cloud

echo "Création new_manager.web-cloud.core.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.core.tar \
    ./src/pages/web-cloud/index.tsx \
    ./src/pages/web-cloud/index.css

echo "Création new_manager.web-cloud.access.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.access.tar \
    ./src/pages/web-cloud/access

echo "Création new_manager.web-cloud.domains.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.domains.tar \
    ./src/pages/web-cloud/domains

echo "Création new_manager.web-cloud.emails.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.emails.tar \
    ./src/pages/web-cloud/emails

echo "Création new_manager.web-cloud.hosting.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.hosting.tar \
    ./src/pages/web-cloud/hosting

echo "Création new_manager.web-cloud.voip.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.voip.tar \
    ./src/pages/web-cloud/voip

echo "Création new_manager.web-cloud.wordpress.tar..."
tar -cf /home/ubuntu/new_manager.web-cloud.wordpress.tar \
    ./src/pages/web-cloud/wordpress

# ============================================================
# RÉSUMÉ
# ============================================================

echo ""
echo "=== Tars new_manager créés ==="
ls -1 /home/ubuntu/new_manager.*.tar | wc -l
ls -lh /home/ubuntu/new_manager.*.tar
