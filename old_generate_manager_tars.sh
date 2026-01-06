#!/bin/bash
set -e

echo "=== Génération des tars old_manager (v7 - cloud-shell → general.api) ==="
cd /home/ubuntu/manager

rm -f /home/ubuntu/old_manager.*.tar

EXCLUDES="--exclude='node_modules' --exclude='.git' --exclude='dist' --exclude='coverage' --exclude='*.lock' --exclude='yarn.lock' --exclude='package-lock.json' --exclude='*.map' --exclude='.cache'"

# ============================================================
# TARS GÉNÉRAUX
# ============================================================

echo "Création old_manager.core.tar..."
tar -cf /home/ubuntu/old_manager.core.tar $EXCLUDES \
    ./packages/manager/apps/communication \
    ./packages/manager/apps/container \
    ./packages/manager/apps/restricted \
    ./packages/manager/modules/advices \
    ./packages/manager/modules/at-internet-configuration \
    ./packages/manager/modules/banner \
    ./packages/manager/modules/beta-preference \
    ./packages/manager/modules/common-api \
    ./packages/manager/modules/config \
    ./packages/manager/modules/cookie-policy \
    ./packages/manager/modules/core \
    ./packages/manager/modules/error-page \
    ./packages/manager/modules/filters \
    ./packages/manager/modules/manager-components \
    ./packages/manager/modules/models \
    ./packages/manager/modules/ng-apiv2-helper \
    ./packages/manager/modules/ng-layout-helpers \
    ./packages/manager/modules/phone-prefix \
    ./packages/manager/modules/request-tagger

echo "Création old_manager.locales.tar..."
tar -cf /home/ubuntu/old_manager.locales.tar $EXCLUDES \
    ./packages/manager/modules/common-translations

echo "Création old_manager.login.tar..."
tar -cf /home/ubuntu/old_manager.login.tar $EXCLUDES \
    ./packages/manager/apps/account-creation \
    ./packages/manager/apps/sign-up \
    ./packages/manager/modules/sign-up

echo "Création old_manager.placeholder.tar..."
tar -cf /home/ubuntu/old_manager.placeholder.tar --files-from /dev/null

# ============================================================
# BARE-METAL
# ============================================================

echo "Création old_manager.bare-metal.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.tar $EXCLUDES \
    ./packages/manager/apps/dedicated \
    ./packages/manager/apps/nasha \
    ./packages/manager/apps/netapp \
    ./packages/manager/apps/vps \
    ./packages/manager/modules/bm-server-components \
    ./packages/manager/modules/nasha \
    ./packages/manager/modules/netapp \
    ./packages/manager/modules/vps

echo "Création old_manager.bare-metal.core.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.core.tar $EXCLUDES \
    ./packages/manager/modules/bm-server-components

echo "Création old_manager.bare-metal.dedicated.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.dedicated.tar $EXCLUDES \
    ./packages/manager/apps/dedicated \
    ./packages/manager/modules/bm-server-components

echo "Création old_manager.bare-metal.general.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.general.tar --files-from /dev/null

echo "Création old_manager.bare-metal.storage.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.storage.tar $EXCLUDES \
    ./packages/manager/apps/nasha \
    ./packages/manager/apps/netapp \
    ./packages/manager/modules/nasha \
    ./packages/manager/modules/netapp

echo "Création old_manager.bare-metal.vps.tar..."
tar -cf /home/ubuntu/old_manager.bare-metal.vps.tar $EXCLUDES \
    ./packages/manager/apps/vps \
    ./packages/manager/modules/vps

# ============================================================
# GENERAL
# ============================================================

echo "Création old_manager.general.tar..."
tar -cf /home/ubuntu/old_manager.general.tar $EXCLUDES \
    ./packages/manager/apps/account \
    ./packages/manager/apps/billing \
    ./packages/manager/apps/cloud-shell \
    ./packages/manager/apps/carbon-calculator \
    ./packages/manager/apps/catalog \
    ./packages/manager/apps/hub \
    ./packages/manager/apps/order-tracking \
    ./packages/manager/apps/procedures \
    ./packages/manager/apps/support \
    ./packages/manager/modules/account \
    ./packages/manager/modules/billing \
    ./packages/manager/modules/billing-components \
    ./packages/manager/modules/billing-informations \
    ./packages/manager/modules/carbon-calculator \
    ./packages/manager/modules/catalog-price \
    ./packages/manager/modules/gcj \
    ./packages/manager/modules/mfa-enrollment \
    ./packages/manager/modules/new-billing \
    ./packages/manager/modules/ng-ovh-order-tracking \
    ./packages/manager/modules/order \
    ./packages/manager/modules/product-offers \
    ./packages/manager/modules/support \
    ./packages/manager/modules/trusted-nic

echo "Création old_manager.general.core.tar..."
tar -cf /home/ubuntu/old_manager.general.core.tar --files-from /dev/null

echo "Création old_manager.general.account.tar..."
tar -cf /home/ubuntu/old_manager.general.account.tar $EXCLUDES \
    ./packages/manager/apps/account \
    ./packages/manager/modules/account \
    ./packages/manager/modules/mfa-enrollment \
    ./packages/manager/modules/trusted-nic

echo "Création old_manager.general.api.tar..."
tar -cf /home/ubuntu/old_manager.general.api.tar $EXCLUDES \
    ./packages/manager/apps/cloud-shell

echo "Création old_manager.general.billing.tar..."
tar -cf /home/ubuntu/old_manager.general.billing.tar $EXCLUDES \
    ./packages/manager/apps/billing \
    ./packages/manager/apps/catalog \
    ./packages/manager/apps/order-tracking \
    ./packages/manager/modules/billing \
    ./packages/manager/modules/billing-components \
    ./packages/manager/modules/billing-informations \
    ./packages/manager/modules/catalog-price \
    ./packages/manager/modules/new-billing \
    ./packages/manager/modules/ng-ovh-order-tracking \
    ./packages/manager/modules/order \
    ./packages/manager/modules/product-offers

echo "Création old_manager.general.carbon.tar..."
tar -cf /home/ubuntu/old_manager.general.carbon.tar $EXCLUDES \
    ./packages/manager/apps/carbon-calculator \
    ./packages/manager/modules/carbon-calculator

echo "Création old_manager.general.general.tar..."
tar -cf /home/ubuntu/old_manager.general.general.tar $EXCLUDES \
    ./packages/manager/apps/hub

echo "Création old_manager.general.support.tar..."
tar -cf /home/ubuntu/old_manager.general.support.tar $EXCLUDES \
    ./packages/manager/apps/procedures \
    ./packages/manager/apps/support \
    ./packages/manager/modules/gcj \
    ./packages/manager/modules/support

# ============================================================
# IAM
# ============================================================

echo "Création old_manager.iam.tar..."
tar -cf /home/ubuntu/old_manager.iam.tar $EXCLUDES \
    ./packages/manager/apps/dbaas-logs \
    ./packages/manager/apps/iam \
    ./packages/manager/apps/identity-access-management \
    ./packages/manager/apps/metrics \
    ./packages/manager/apps/okms \
    ./packages/manager/modules/dbaas-logs \
    ./packages/manager/modules/iam \
    ./packages/manager/modules/log-to-customer \
    ./packages/manager/modules/logs-to-customer \
    ./packages/manager/modules/metrics \
    ./packages/manager/modules/resource-tagging

echo "Création old_manager.iam.core.tar..."
tar -cf /home/ubuntu/old_manager.iam.core.tar $EXCLUDES \
    ./packages/manager/modules/iam

echo "Création old_manager.iam.general.tar..."
tar -cf /home/ubuntu/old_manager.iam.general.tar $EXCLUDES \
    ./packages/manager/apps/iam \
    ./packages/manager/modules/iam \
    ./packages/manager/modules/resource-tagging

echo "Création old_manager.iam.identities.tar..."
tar -cf /home/ubuntu/old_manager.iam.identities.tar $EXCLUDES \
    ./packages/manager/apps/identity-access-management

echo "Création old_manager.iam.keys.tar..."
tar -cf /home/ubuntu/old_manager.iam.keys.tar $EXCLUDES \
    ./packages/manager/apps/okms

echo "Création old_manager.iam.observability.tar..."
tar -cf /home/ubuntu/old_manager.iam.observability.tar $EXCLUDES \
    ./packages/manager/apps/dbaas-logs \
    ./packages/manager/apps/metrics \
    ./packages/manager/modules/dbaas-logs \
    ./packages/manager/modules/log-to-customer \
    ./packages/manager/modules/logs-to-customer \
    ./packages/manager/modules/metrics

echo "Création old_manager.iam.policies.tar..."
tar -cf /home/ubuntu/old_manager.iam.policies.tar $EXCLUDES \
    ./packages/manager/apps/identity-access-management

echo "Création old_manager.iam.secrets.tar..."
tar -cf /home/ubuntu/old_manager.iam.secrets.tar $EXCLUDES \
    ./packages/manager/apps/okms

echo "Création old_manager.iam.settings.tar..."
tar -cf /home/ubuntu/old_manager.iam.settings.tar $EXCLUDES \
    ./packages/manager/apps/identity-access-management

# ============================================================
# LICENSE
# ============================================================

echo "Création old_manager.license.tar..."
tar -cf /home/ubuntu/old_manager.license.tar $EXCLUDES \
    ./packages/manager/apps/dedicated \
    ./packages/manager/apps/web-office

echo "Création old_manager.license.core.tar..."
tar -cf /home/ubuntu/old_manager.license.core.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.cloudlinux.tar..."
tar -cf /home/ubuntu/old_manager.license.cloudlinux.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.cpanel.tar..."
tar -cf /home/ubuntu/old_manager.license.cpanel.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.directadmin.tar..."
tar -cf /home/ubuntu/old_manager.license.directadmin.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.general.tar..."
tar -cf /home/ubuntu/old_manager.license.general.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.office.tar..."
tar -cf /home/ubuntu/old_manager.license.office.tar $EXCLUDES \
    ./packages/manager/apps/web-office

echo "Création old_manager.license.plesk.tar..."
tar -cf /home/ubuntu/old_manager.license.plesk.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.sqlserver.tar..."
tar -cf /home/ubuntu/old_manager.license.sqlserver.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.virtuozzo.tar..."
tar -cf /home/ubuntu/old_manager.license.virtuozzo.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

echo "Création old_manager.license.windows.tar..."
tar -cf /home/ubuntu/old_manager.license.windows.tar $EXCLUDES \
    ./packages/manager/apps/dedicated

# ============================================================
# NETWORK
# ============================================================

echo "Création old_manager.network.tar..."
tar -cf /home/ubuntu/old_manager.network.tar $EXCLUDES \
    ./packages/manager/apps/cloud-connect \
    ./packages/manager/apps/iplb \
    ./packages/manager/apps/ips \
    ./packages/manager/apps/vrack \
    ./packages/manager/apps/vrack-services \
    ./packages/manager/modules/cloud-connect \
    ./packages/manager/modules/iplb \
    ./packages/manager/modules/network-common \
    ./packages/manager/modules/vrack

echo "Création old_manager.network.core.tar..."
tar -cf /home/ubuntu/old_manager.network.core.tar $EXCLUDES \
    ./packages/manager/modules/network-common

echo "Création old_manager.network.anti-ddos-game.tar..."
tar -cf /home/ubuntu/old_manager.network.anti-ddos-game.tar $EXCLUDES \
    ./packages/manager/apps/ips

echo "Création old_manager.network.anti-ddos-vac.tar..."
tar -cf /home/ubuntu/old_manager.network.anti-ddos-vac.tar $EXCLUDES \
    ./packages/manager/apps/ips

echo "Création old_manager.network.cdn.tar..."
tar -cf /home/ubuntu/old_manager.network.cdn.tar --files-from /dev/null

echo "Création old_manager.network.general.tar..."
tar -cf /home/ubuntu/old_manager.network.general.tar $EXCLUDES \
    ./packages/manager/modules/network-common

echo "Création old_manager.network.load-balancer.tar..."
tar -cf /home/ubuntu/old_manager.network.load-balancer.tar $EXCLUDES \
    ./packages/manager/apps/iplb \
    ./packages/manager/modules/iplb

echo "Création old_manager.network.ovhcloud-connect.tar..."
tar -cf /home/ubuntu/old_manager.network.ovhcloud-connect.tar $EXCLUDES \
    ./packages/manager/apps/cloud-connect \
    ./packages/manager/modules/cloud-connect

echo "Création old_manager.network.subnet.tar..."
tar -cf /home/ubuntu/old_manager.network.subnet.tar --files-from /dev/null

echo "Création old_manager.network.vpn.tar..."
tar -cf /home/ubuntu/old_manager.network.vpn.tar --files-from /dev/null

echo "Création old_manager.network.vrack.tar..."
tar -cf /home/ubuntu/old_manager.network.vrack.tar $EXCLUDES \
    ./packages/manager/apps/vrack \
    ./packages/manager/apps/vrack-services \
    ./packages/manager/modules/vrack

# ============================================================
# PRIVATE-CLOUD
# ============================================================

echo "Création old_manager.private-cloud.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.tar $EXCLUDES \
    ./packages/manager/apps/cda \
    ./packages/manager/apps/dedicated-servers \
    ./packages/manager/apps/hpc-vmware-public-vcf-aas \
    ./packages/manager/apps/hpc-vmware-vsphere \
    ./packages/manager/apps/hycu \
    ./packages/manager/apps/nutanix \
    ./packages/manager/apps/sap-features-hub \
    ./packages/manager/apps/veeam-backup \
    ./packages/manager/apps/veeam-enterprise \
    ./packages/manager/modules/cda \
    ./packages/manager/modules/nutanix \
    ./packages/manager/modules/vcd-api \
    ./packages/manager/modules/veeam-enterprise

echo "Création old_manager.private-cloud.core.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.core.tar --files-from /dev/null

echo "Création old_manager.private-cloud.general.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.general.tar --files-from /dev/null

echo "Création old_manager.private-cloud.managed-baremetal.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.managed-baremetal.tar $EXCLUDES \
    ./packages/manager/apps/dedicated-servers

echo "Création old_manager.private-cloud.nutanix.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.nutanix.tar $EXCLUDES \
    ./packages/manager/apps/nutanix \
    ./packages/manager/modules/nutanix

echo "Création old_manager.private-cloud.sap.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.sap.tar $EXCLUDES \
    ./packages/manager/apps/sap-features-hub

echo "Création old_manager.private-cloud.storage.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.storage.tar $EXCLUDES \
    ./packages/manager/apps/cda \
    ./packages/manager/modules/cda

echo "Création old_manager.private-cloud.veeam.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.veeam.tar $EXCLUDES \
    ./packages/manager/apps/hycu \
    ./packages/manager/apps/veeam-backup \
    ./packages/manager/apps/veeam-enterprise \
    ./packages/manager/modules/veeam-enterprise

echo "Création old_manager.private-cloud.vmware.tar..."
tar -cf /home/ubuntu/old_manager.private-cloud.vmware.tar $EXCLUDES \
    ./packages/manager/apps/hpc-vmware-public-vcf-aas \
    ./packages/manager/apps/hpc-vmware-vsphere \
    ./packages/manager/modules/vcd-api

# ============================================================
# PUBLIC-CLOUD
# ============================================================

echo "Création old_manager.public-cloud.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.tar $EXCLUDES \
    ./packages/manager/apps/pci \
    ./packages/manager/apps/pci-ai-endpoints \
    ./packages/manager/apps/pci-ai-tools \
    ./packages/manager/apps/pci-billing \
    ./packages/manager/apps/pci-block-storage \
    ./packages/manager/apps/pci-cold-archive \
    ./packages/manager/apps/pci-contacts \
    ./packages/manager/apps/pci-databases-analytics \
    ./packages/manager/apps/pci-dataplatform \
    ./packages/manager/apps/pci-gateway \
    ./packages/manager/apps/pci-instances \
    ./packages/manager/apps/pci-kubernetes \
    ./packages/manager/apps/pci-load-balancer \
    ./packages/manager/apps/pci-object-storage \
    ./packages/manager/apps/pci-private-network \
    ./packages/manager/apps/pci-private-registry \
    ./packages/manager/apps/pci-public-ip \
    ./packages/manager/apps/pci-quota \
    ./packages/manager/apps/pci-rancher \
    ./packages/manager/apps/pci-savings-plan \
    ./packages/manager/apps/pci-ssh-keys \
    ./packages/manager/apps/pci-users \
    ./packages/manager/apps/pci-volume-backup \
    ./packages/manager/apps/pci-volume-snapshot \
    ./packages/manager/apps/pci-vouchers \
    ./packages/manager/apps/pci-workflow \
    ./packages/manager/apps/public-cloud \
    ./packages/manager/modules/cloud-styles \
    ./packages/manager/modules/cloud-universe-components \
    ./packages/manager/modules/manager-pci-common \
    ./packages/manager/modules/pci \
    ./packages/manager/modules/pci-universe-components

echo "Création old_manager.public-cloud.core.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.core.tar $EXCLUDES \
    ./packages/manager/apps/pci \
    ./packages/manager/apps/public-cloud \
    ./packages/manager/modules/cloud-styles \
    ./packages/manager/modules/cloud-universe-components \
    ./packages/manager/modules/manager-pci-common \
    ./packages/manager/modules/pci \
    ./packages/manager/modules/pci-universe-components

echo "Création old_manager.public-cloud.ai-ml.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.ai-ml.tar $EXCLUDES \
    ./packages/manager/apps/pci-ai-endpoints \
    ./packages/manager/apps/pci-ai-tools

echo "Création old_manager.public-cloud.compute.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.compute.tar $EXCLUDES \
    ./packages/manager/apps/pci-instances \
    ./packages/manager/apps/pci-ssh-keys \
    ./packages/manager/apps/pci-users

echo "Création old_manager.public-cloud.containers.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.containers.tar $EXCLUDES \
    ./packages/manager/apps/pci-kubernetes \
    ./packages/manager/apps/pci-private-registry \
    ./packages/manager/apps/pci-rancher

echo "Création old_manager.public-cloud.databases.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.databases.tar $EXCLUDES \
    ./packages/manager/apps/pci-databases-analytics \
    ./packages/manager/apps/pci-dataplatform

echo "Création old_manager.public-cloud.general.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.general.tar $EXCLUDES \
    ./packages/manager/apps/pci \
    ./packages/manager/apps/public-cloud \
    ./packages/manager/modules/cloud-styles \
    ./packages/manager/modules/cloud-universe-components \
    ./packages/manager/modules/manager-pci-common \
    ./packages/manager/modules/pci \
    ./packages/manager/modules/pci-universe-components

echo "Création old_manager.public-cloud.network.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.network.tar $EXCLUDES \
    ./packages/manager/apps/pci-gateway \
    ./packages/manager/apps/pci-load-balancer \
    ./packages/manager/apps/pci-private-network \
    ./packages/manager/apps/pci-public-ip

echo "Création old_manager.public-cloud.project.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.project.tar $EXCLUDES \
    ./packages/manager/apps/pci-billing \
    ./packages/manager/apps/pci-contacts \
    ./packages/manager/apps/pci-quota \
    ./packages/manager/apps/pci-savings-plan \
    ./packages/manager/apps/pci-vouchers \
    ./packages/manager/apps/pci-workflow

echo "Création old_manager.public-cloud.quantum.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.quantum.tar --files-from /dev/null

echo "Création old_manager.public-cloud.storage.tar..."
tar -cf /home/ubuntu/old_manager.public-cloud.storage.tar $EXCLUDES \
    ./packages/manager/apps/pci-block-storage \
    ./packages/manager/apps/pci-cold-archive \
    ./packages/manager/apps/pci-object-storage \
    ./packages/manager/apps/pci-volume-backup \
    ./packages/manager/apps/pci-volume-snapshot

# ============================================================
# WEB-CLOUD
# ============================================================

echo "Création old_manager.web-cloud.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.tar $EXCLUDES \
    ./packages/manager/apps/carrier-sip \
    ./packages/manager/apps/email-domain \
    ./packages/manager/apps/email-pro \
    ./packages/manager/apps/exchange \
    ./packages/manager/apps/freefax \
    ./packages/manager/apps/overthebox \
    ./packages/manager/apps/sms \
    ./packages/manager/apps/telecom \
    ./packages/manager/apps/telecom-dashboard \
    ./packages/manager/apps/telecom-task \
    ./packages/manager/apps/web \
    ./packages/manager/apps/web-domains \
    ./packages/manager/apps/web-hosting \
    ./packages/manager/apps/web-ongoing-operations \
    ./packages/manager/apps/zimbra \
    ./packages/manager/modules/carrier-sip \
    ./packages/manager/modules/email-domain \
    ./packages/manager/modules/emailpro \
    ./packages/manager/modules/exchange \
    ./packages/manager/modules/freefax \
    ./packages/manager/modules/overthebox \
    ./packages/manager/modules/sms \
    ./packages/manager/modules/telecom-dashboard \
    ./packages/manager/modules/telecom-styles \
    ./packages/manager/modules/telecom-task \
    ./packages/manager/modules/telecom-universe-components \
    ./packages/manager/modules/web-universe-components

echo "Création old_manager.web-cloud.core.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.core.tar $EXCLUDES \
    ./packages/manager/modules/web-universe-components

echo "Création old_manager.web-cloud.access.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.access.tar $EXCLUDES \
    ./packages/manager/apps/overthebox \
    ./packages/manager/modules/overthebox

echo "Création old_manager.web-cloud.domains.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.domains.tar $EXCLUDES \
    ./packages/manager/apps/web-domains \
    ./packages/manager/apps/web-ongoing-operations

echo "Création old_manager.web-cloud.emails.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.emails.tar $EXCLUDES \
    ./packages/manager/apps/email-domain \
    ./packages/manager/apps/email-pro \
    ./packages/manager/apps/exchange \
    ./packages/manager/apps/zimbra \
    ./packages/manager/modules/email-domain \
    ./packages/manager/modules/emailpro \
    ./packages/manager/modules/exchange

echo "Création old_manager.web-cloud.general.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.general.tar $EXCLUDES \
    ./packages/manager/apps/web \
    ./packages/manager/modules/web-universe-components

echo "Création old_manager.web-cloud.hosting.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.hosting.tar $EXCLUDES \
    ./packages/manager/apps/web-hosting

echo "Création old_manager.web-cloud.voip.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.voip.tar $EXCLUDES \
    ./packages/manager/apps/carrier-sip \
    ./packages/manager/apps/freefax \
    ./packages/manager/apps/sms \
    ./packages/manager/apps/telecom \
    ./packages/manager/apps/telecom-dashboard \
    ./packages/manager/apps/telecom-task \
    ./packages/manager/modules/carrier-sip \
    ./packages/manager/modules/freefax \
    ./packages/manager/modules/sms \
    ./packages/manager/modules/telecom-dashboard \
    ./packages/manager/modules/telecom-styles \
    ./packages/manager/modules/telecom-task \
    ./packages/manager/modules/telecom-universe-components

echo "Création old_manager.web-cloud.wordpress.tar..."
tar -cf /home/ubuntu/old_manager.web-cloud.wordpress.tar --files-from /dev/null

# ============================================================
# RÉSUMÉ
# ============================================================

echo ""
echo "=== Tars old_manager créés ==="
ls -1 /home/ubuntu/old_manager.*.tar | wc -l
ls -lh /home/ubuntu/old_manager.*.tar
