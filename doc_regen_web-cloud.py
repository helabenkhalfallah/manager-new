#!/usr/bin/env python3
"""
Script de régénération de la documentation API web-cloud
Extrait les endpoints API des fichiers TypeScript et génère les JSON

Usage:
    python3 doc_regen_web-cloud.py [--batch SIZE] [--nav2 NAME]
"""

import os
import re
import json
import sys
from pathlib import Path
from collections import defaultdict
from typing import Dict, List, Tuple, Optional

# Configuration
NAV1 = "web-cloud"
SRC_DIR = Path("/home/ubuntu/aiapp/frontend/src/pages/web-cloud")
DOC_DIR = Path("/var/www/aiapp/doc/data")
BATCH_SIZE = 20

# ============================================================
# MAPPING NAV3 - Aligné avec le new_manager
# ============================================================

# NAV2 → { folder_name → nav3_display_name }
NAV3_MAPPING = {
    "domains": {
        "general": "General",
        "dns": "DNS",
        "expert": "Expert",
        "dns-info": "DNS",
        "dnsservers": "DNS",
        "zone": "DNS",
        "dnssec": "DNS",
        "spf": "DNS",
        "dkim": "DNS",
        "dmarc": "DNS",
        "arc": "DNS",
        "bimi": "DNS",
        "caa": "DNS",
        "dynhost": "DNS",
        "anycast": "DNS",
        "redirections": "DNS",
        "glue": "Expert",
        "tasks": "Expert",
        "contacts": "General",
        "alldom": "General",
    },
    "emails": {
        "api": "General",
        "general": "General",
        "packs": "Packs",
        "emailpro": "General",
        "exchange": "General",
        "mxplan": "General",
        "mxplan-modern": "General",
        "zimbra": "General",
        "dispatcher": "General",
        "advanced": "General",
        "security": "General",
    },
    "hosting": {
        "general": "General",
        "expert": "Expert",
        "sites": "Sites",
        "offer": "Offre",
        "database": "Sites",
        "multisite": "Sites",
        "ssl": "Sites",
        "ftp": "Sites",
        "cdn": "Sites",
        "cron": "Expert",
        "envvars": "Expert",
        "runtimes": "Expert",
        "boost": "Expert",
        "logs": "General",
        "modules": "General",
        "seo": "General",
        "statistics": "General",
        "migration": "Offre",
        "terminate": "Offre",
        "ovhconfig": "Expert",
        "clouddb": "Expert",
        "tasks": "Expert",
        "emails": "Expert",
        "indy": "Expert",
    },
    "voip": {
        "sip": "SIP",
        "sms": "SMS",
        "fax": "Fax",
        "carrier-sip": "Carrier SIP",
        "groups": "SIP",
        "lines": "SIP",
        "numbers": "SIP",
        "services": "SIP",
        "campaigns": "SMS",
        "incoming": "SMS",
        "outgoing": "SMS",
        "send": "SMS",
        "senders": "SMS",
        "templates": "SMS",
        "GeneralTab": "General",
        "settings": "Settings",
        "consumption": "Consumption",
        "logo": "Settings",
        "cdr": "CDR",
        "endpoints": "Endpoints",
        "routing": "Routing",
    },
    "access": {
        "general": "General",
        "overthebox": "OverTheBox",
        "api": "General",
        "connections": "General",
        "line": "General",
        "modem": "General",
        "voip": "General",
        "xdsl": "General",
        "pack": "General",
    },
    "wordpress": {
        "wordpress": "General",
        "general": "General",
        "domains": "General",
        "backups": "General",
        "extensions": "General",
        "performance": "General",
        "tasks": "General",
    },
}

# NAV4 display names (pour les tabs dans chaque NAV3)
NAV4_MAPPING = {
    "domains": {
        "GeneralTab": "General",
        "ContactsTab": "Contacts",
        "AlldomTab": "Alldom",
        "DnsInfoTab": "Info",
        "DnsServersTab": "Serveurs",
        "ZoneTab": "Zone",
        "DnssecTab": "DNSSEC",
        "SpfTab": "SPF",
        "DkimTab": "DKIM",
        "DmarcTab": "DMARC",
        "ArcTab": "ARC",
        "BimiTab": "BIMI",
        "CaaTab": "CAA",
        "DynHostTab": "DynHost",
        "AnycastTab": "Anycast",
        "RedirectionsTab": "Redirections",
        "GlueTab": "Glue",
        "TasksTab": "Tasks",
    },
    "hosting": {
        "GeneralTab": "General",
        "LogsTab": "Logs",
        "ModulesTab": "Modules",
        "LocalSeoTab": "SEO",
        "MultisiteTab": "Multisite",
        "SslTab": "SSL",
        "FtpTab": "FTP",
        "DatabaseTab": "Database",
        "CdnTab": "CDN",
        "CronTab": "Cron",
        "EnvvarsTab": "Envvars",
        "RuntimesTab": "Runtimes",
        "BoostTab": "Boost",
        "EmailsTab": "Emails",
        "TasksTab": "Tasks",
    },
    "voip": {
        "GeneralTab": "General",
        "SettingsTab": "Settings",
        "ConsumptionTab": "Consumption",
        "CampaignsTab": "Campaigns",
        "LogoTab": "Logo",
        "CdrTab": "CDR",
        "EndpointsTab": "Endpoints",
        "RoutingTab": "Routing",
        "DashboardTab": "Dashboard",
        "BillingTab": "Billing",
        "OrdersTab": "Orders",
        "PortabilityTab": "Portability",
        "RepaymentsTab": "Repayments",
        "SecurityTab": "Security",
        "CallsTab": "Calls",
        "Click2CallTab": "Click2Call",
        "ForwardTab": "Forward",
        "OptionsTab": "Options",
        "PhoneTab": "Phone",
        "VoicemailTab": "Voicemail",
        "AgentsTab": "Agents",
        "ConfigurationTab": "Configuration",
        "DdiTab": "DDI",
        "RecordsTab": "Records",
        "SchedulerTab": "Scheduler",
        "SoundsTab": "Sounds",
        "StatsTab": "Stats",
        "SviTab": "SVI",
        "IncomingTab": "Incoming",
        "OutgoingTab": "Outgoing",
        "SendTab": "Send",
        "SendersTab": "Senders",
        "TemplatesTab": "Templates",
    },
    "access": {
        "GeneralTab": "General",
        "OptionsTab": "Options",
        "ServicesTab": "Services",
        "TasksTab": "Tasks",
        "LineTab": "Line",
        "ModemOvhTab": "Modem OVH",
        "ModemPersoTab": "Modem Perso",
        "VoipTab": "VoIP",
        "ConfigureTab": "Configure",
        "LogsTab": "Logs",
        "RemotesTab": "Remotes",
    },
    "emails": {
        "accounts": "Accounts",
        "redirections": "Redirections",
        "responders": "Responders",
        "lists": "Lists",
        "acl": "ACL",
        "filters": "Filters",
        "delegation": "Delegation",
        "dkim": "DKIM",
        "migration": "Migration",
        "groups": "Groups",
        "resources": "Resources",
        "externalContacts": "External Contacts",
        "disclaimers": "Disclaimers",
        "domains": "Domains",
        "mfa": "MFA",
        "order": "Order",
        "service": "Service",
        "tasks": "Tasks",
        "aliases": "Aliases",
    },
    "wordpress": {
        "GeneralTab": "General",
        "DomainsTab": "Domains",
        "BackupsTab": "Backups",
        "ExtensionsTab": "Extensions",
        "PerformanceTab": "Performance",
        "TasksTab": "Tasks",
    },
}

# ============================================================
# ENDPOINTS NON UTILISÉS (Unused) - APIs disponibles non implémentées
# ============================================================

UNUSED_ENDPOINTS = {
    "domains": [
        {"path": "/domain/{}/outgoingTransfer", "method": "GET", "nav4": "Transfer", "description": "Transfert sortant"},
        {"path": "/domain/{}/outgoingTransfer", "method": "POST", "nav4": "Transfer", "description": "Initier transfert"},
        {"path": "/domain/{}/authInfo", "method": "GET", "nav4": "Transfer", "description": "Code de transfert"},
        {"path": "/domain/{}/rules", "method": "GET", "nav4": "Rules", "description": "Règles domaine"},
        {"path": "/domain/{}/owo", "method": "GET", "nav4": "Privacy", "description": "Obfuscation whois"},
        {"path": "/domain/{}/owo", "method": "POST", "nav4": "Privacy", "description": "Activer owo"},
        {"path": "/domain/{}/option", "method": "GET", "nav4": "Options", "description": "Options premium"},
        {"path": "/domain/zone/{}/export", "method": "GET", "nav4": "Zone", "description": "Export zone DNS"},
        {"path": "/domain/zone/{}/import", "method": "POST", "nav4": "Zone", "description": "Import zone DNS"},
        {"path": "/domain/zone/{}/history", "method": "GET", "nav4": "Zone", "description": "Historique zone"},
        {"path": "/domain/extensions", "method": "GET", "nav4": "Extensions", "description": "Extensions disponibles"},
        {"path": "/domain/{}/ukOutgoingTransfer", "method": "POST", "nav4": "Transfer", "description": "Transfert UK"},
        {"path": "/domain/{}/configurations", "method": "GET", "nav4": "Config", "description": "Configurations"},
        {"path": "/domain/{}/configurations/obfuscatedEmails", "method": "PUT", "nav4": "Config", "description": "Emails obfusqués"},
    ],
    "emails": [
        # Packs / Licences Office 365
        {"path": "/license/office", "method": "GET", "nav4": "Licenses", "description": "Liste licences Office 365"},
        {"path": "/license/office/{}", "method": "GET", "nav4": "Licenses", "description": "Détail licence"},
        {"path": "/license/office/{}", "method": "PUT", "nav4": "Licenses", "description": "Modifier licence"},
        {"path": "/license/office/{}/user", "method": "GET", "nav4": "Licenses", "description": "Utilisateurs licence"},
        {"path": "/license/office/{}/user/{}", "method": "GET", "nav4": "Licenses", "description": "Détail utilisateur"},
        {"path": "/license/office/{}/user/{}", "method": "POST", "nav4": "Licenses", "description": "Ajouter utilisateur"},
        {"path": "/license/office/{}/user/{}/changePassword", "method": "POST", "nav4": "Licenses", "description": "Changer mot de passe"},
        {"path": "/license/office/{}/usageStatistics", "method": "GET", "nav4": "Licenses", "description": "Statistiques usage"},
        {"path": "/license/office/{}/serviceInfos", "method": "GET", "nav4": "Licenses", "description": "Infos service"},
        {"path": "/order/license/office/new", "method": "GET", "nav4": "Order", "description": "Commander licence"},
        {"path": "/order/license/office/new", "method": "POST", "nav4": "Order", "description": "Valider commande"},
        # Exchange licenses
        {"path": "/email/exchange/{}/account/{}/license", "method": "GET", "nav4": "Licenses", "description": "Licences Exchange"},
        {"path": "/email/pro/{}/billingMigrated", "method": "GET", "nav4": "Billing", "description": "Migration billing"},
        {"path": "/email/pro/{}/billingPlan", "method": "GET", "nav4": "Billing", "description": "Plan facturation"},
        # Autres
        {"path": "/email/domain/{}/quota", "method": "GET", "nav4": "Quota", "description": "Quota domaine"},
        {"path": "/email/domain/{}/summary", "method": "GET", "nav4": "Summary", "description": "Résumé domaine"},
    ],
    "hosting": [
        {"path": "/hosting/web/{}/freedom", "method": "GET", "nav4": "Freedom", "description": "Migration freedom"},
        {"path": "/hosting/web/{}/freedom/{}", "method": "DELETE", "nav4": "Freedom", "description": "Supprimer freedom"},
        {"path": "/hosting/web/{}/ownLogs", "method": "GET", "nav4": "Logs", "description": "Logs personnalisés"},
        {"path": "/hosting/web/{}/ownLogs/{}", "method": "GET", "nav4": "Logs", "description": "Détail log"},
        {"path": "/hosting/web/{}/ovhConfig", "method": "GET", "nav4": "Config", "description": ".ovhconfig actuel"},
        {"path": "/hosting/web/{}/ovhConfig/{}", "method": "GET", "nav4": "Config", "description": "Détail config"},
        {"path": "/hosting/web/{}/ovhConfig/rollback", "method": "POST", "nav4": "Config", "description": "Rollback config"},
        {"path": "/hosting/web/{}/privateDatabaseCreationCapabilities", "method": "GET", "nav4": "Database", "description": "Capacités création DB"},
        {"path": "/hosting/web/{}/statistics", "method": "GET", "nav4": "Statistics", "description": "Statistiques détaillées"},
        {"path": "/hosting/web/{}/token", "method": "GET", "nav4": "SSH", "description": "Token SSH"},
        {"path": "/hosting/privateDatabase/{}/dump", "method": "GET", "nav4": "Database", "description": "Liste dumps"},
        {"path": "/hosting/privateDatabase/{}/dump/{}", "method": "GET", "nav4": "Database", "description": "Détail dump"},
        {"path": "/hosting/privateDatabase/{}/dump/{}", "method": "DELETE", "nav4": "Database", "description": "Supprimer dump"},
        {"path": "/hosting/privateDatabase/{}/dump/{}/restore", "method": "POST", "nav4": "Database", "description": "Restaurer dump"},
        {"path": "/hosting/privateDatabase/{}/whitelist", "method": "GET", "nav4": "Database", "description": "IP whitelist"},
        {"path": "/hosting/privateDatabase/{}/whitelist", "method": "POST", "nav4": "Database", "description": "Ajouter IP"},
        {"path": "/hosting/web/{}/cdn/serviceInfos", "method": "GET", "nav4": "CDN", "description": "Infos service CDN"},
        {"path": "/hosting/web/{}/email/bounces", "method": "GET", "nav4": "Emails", "description": "Bounces email"},
    ],
    "access": [
        {"path": "/xdsl/{}/statistics", "method": "GET", "nav4": "Statistics", "description": "Statistiques détaillées"},
        {"path": "/xdsl/{}/monitoringNotifications", "method": "GET", "nav4": "Monitoring", "description": "Notifications monitoring"},
        {"path": "/xdsl/{}/monitoringNotifications", "method": "POST", "nav4": "Monitoring", "description": "Ajouter notification"},
        {"path": "/xdsl/{}/rma", "method": "GET", "nav4": "RMA", "description": "Liste SAV/RMA"},
        {"path": "/xdsl/{}/rma", "method": "POST", "nav4": "RMA", "description": "Créer RMA"},
        {"path": "/xdsl/{}/rma/{}", "method": "GET", "nav4": "RMA", "description": "Détail RMA"},
        {"path": "/pack/xdsl/{}/promotionCode", "method": "GET", "nav4": "Promo", "description": "Codes promo"},
        {"path": "/pack/xdsl/{}/promotionCode/generate", "method": "POST", "nav4": "Promo", "description": "Générer code"},
        {"path": "/pack/xdsl/{}/domain/options", "method": "GET", "nav4": "Domain", "description": "Options domaine inclus"},
        {"path": "/overTheBox/{}/backup", "method": "GET", "nav4": "Backup", "description": "Backups OTB"},
        {"path": "/overTheBox/{}/backup", "method": "POST", "nav4": "Backup", "description": "Créer backup"},
        {"path": "/xdsl/{}/antiSpam", "method": "GET", "nav4": "Security", "description": "Anti-spam"},
        {"path": "/xdsl/{}/diagnostic", "method": "POST", "nav4": "Diagnostic", "description": "Lancer diagnostic"},
    ],
    "voip": [
        {"path": "/telephony/{}/conference", "method": "GET", "nav4": "Conference", "description": "Conférences"},
        {"path": "/telephony/{}/conference/{}", "method": "GET", "nav4": "Conference", "description": "Détail conférence"},
        {"path": "/telephony/{}/conference/{}/participants", "method": "GET", "nav4": "Conference", "description": "Participants"},
        {"path": "/telephony/{}/eventToken", "method": "GET", "nav4": "Events", "description": "Token événements"},
        {"path": "/telephony/{}/eventToken", "method": "POST", "nav4": "Events", "description": "Créer token"},
        {"path": "/telephony/{}/historyConsumption", "method": "GET", "nav4": "Consumption", "description": "Historique conso"},
        {"path": "/telephony/{}/phonebook", "method": "GET", "nav4": "Phonebook", "description": "Annuaires"},
        {"path": "/telephony/{}/phonebook", "method": "POST", "nav4": "Phonebook", "description": "Créer annuaire"},
        {"path": "/telephony/{}/phonebook/{}/phonebookContact", "method": "GET", "nav4": "Phonebook", "description": "Contacts"},
        {"path": "/telephony/{}/timeCondition", "method": "GET", "nav4": "TimeCondition", "description": "Conditions horaires"},
        {"path": "/telephony/{}/timeCondition/{}", "method": "GET", "nav4": "TimeCondition", "description": "Détail condition"},
        {"path": "/sms/{}/batches", "method": "GET", "nav4": "Batches", "description": "Envois en lot"},
        {"path": "/sms/{}/batches", "method": "POST", "nav4": "Batches", "description": "Créer lot"},
        {"path": "/sms/{}/batches/{}", "method": "GET", "nav4": "Batches", "description": "Détail lot"},
        {"path": "/sms/{}/hlr", "method": "GET", "nav4": "HLR", "description": "HLR lookup"},
        {"path": "/sms/{}/hlr", "method": "POST", "nav4": "HLR", "description": "Lancer HLR"},
        {"path": "/sms/{}/phonebooks", "method": "GET", "nav4": "Phonebooks", "description": "Annuaires SMS"},
        {"path": "/sms/{}/phonebooks", "method": "POST", "nav4": "Phonebooks", "description": "Créer annuaire"},
    ],
    "wordpress": [
        {"path": "/managedCMS/resource/{}/backup", "method": "GET", "nav4": "Backup", "description": "Liste backups"},
        {"path": "/managedCMS/resource/{}/backup", "method": "POST", "nav4": "Backup", "description": "Créer backup"},
        {"path": "/managedCMS/resource/{}/backup/{}", "method": "GET", "nav4": "Backup", "description": "Détail backup"},
        {"path": "/managedCMS/resource/{}/backup/{}/restore", "method": "POST", "nav4": "Backup", "description": "Restaurer"},
        {"path": "/managedCMS/resource/{}/sftp", "method": "GET", "nav4": "SFTP", "description": "Accès SFTP"},
        {"path": "/managedCMS/resource/{}/sftp", "method": "PUT", "nav4": "SFTP", "description": "Modifier SFTP"},
        {"path": "/managedCMS/resource/{}/logs", "method": "GET", "nav4": "Logs", "description": "Logs accès"},
        {"path": "/managedCMS/resource/{}/ssl", "method": "GET", "nav4": "SSL", "description": "Certificat SSL"},
        {"path": "/managedCMS/resource/{}/ssl", "method": "PUT", "nav4": "SSL", "description": "Configurer SSL"},
        {"path": "/managedCMS/resource/{}/clone", "method": "POST", "nav4": "Clone", "description": "Cloner site"},
        {"path": "/managedCMS/resource/{}/staging", "method": "GET", "nav4": "Staging", "description": "Env staging"},
        {"path": "/managedCMS/resource/{}/staging", "method": "POST", "nav4": "Staging", "description": "Créer staging"},
        {"path": "/managedCMS/resource/{}/staging/deploy", "method": "POST", "nav4": "Staging", "description": "Déployer staging"},
        {"path": "/managedCMS/resource/{}/cache/purge", "method": "POST", "nav4": "Cache", "description": "Purger cache"},
    ],
}

# Couleurs terminal
class Colors:
    RED = '\033[0;31m'
    GREEN = '\033[0;32m'
    YELLOW = '\033[1;33m'
    BLUE = '\033[0;34m'
    CYAN = '\033[0;36m'
    NC = '\033[0m'

def log(msg): print(f"{Colors.GREEN}[INFO]{Colors.NC} {msg}")
def warn(msg): print(f"{Colors.YELLOW}[WARN]{Colors.NC} {msg}")
def error(msg): print(f"{Colors.RED}[ERROR]{Colors.NC} {msg}")
def header(msg): print(f"\n{Colors.BLUE}{'='*60}\n{msg}\n{'='*60}{Colors.NC}")

# ============================================================
# Extraction des constantes BASE
# ============================================================

def extract_base_constants(content: str) -> Dict[str, str]:
    """Extrait les constantes BASE du fichier"""
    constants = {}
    patterns = [
        r'const\s+(\w+)\s*=\s*["\']([^"\']+)["\']',
        r'const\s+(\w+)\s*:\s*string\s*=\s*["\']([^"\']+)["\']',
    ]
    for pattern in patterns:
        for match in re.finditer(pattern, content):
            name = match.group(1)
            value = match.group(2)
            if value.startswith('/'):
                constants[name] = value
    return constants

def resolve_template_path(path: str, constants: Dict[str, str]) -> str:
    """Résout un chemin template avec les constantes"""
    for const_name, const_value in constants.items():
        path = path.replace(f'${{{const_name}}}', const_value)
    path = re.sub(r'\$\{[^}]+\}', '{}', path)
    return path

# ============================================================
# Mapping NAV3/NAV4
# ============================================================

def get_nav3(nav2: str, folder_path: str, filename: str = "") -> str:
    """Détermine le NAV3 display name depuis le chemin de dossier"""
    nav2_mapping = NAV3_MAPPING.get(nav2, {})

    # Cas spécial: fichier à la racine du NAV2 (pas de folder_path)
    if not folder_path or folder_path == "":
        # Utiliser le NAV3 par défaut du NAV2
        default_nav3 = {
            "domains": "General",
            "emails": "General",
            "hosting": "General",
            "voip": "SIP",  # voip/index.tsx → SIP (pas General)
            "access": "General",
            "wordpress": "General",
        }
        return default_nav3.get(nav2, "General")

    parts = folder_path.split('/')

    # Chercher dans les parties du chemin
    for part in parts:
        if part in nav2_mapping:
            return nav2_mapping[part]

    # Fallback: capitaliser le premier segment (non vide)
    for part in parts:
        if part:
            return part.capitalize()
    return "General"

def get_nav4(nav2: str, filename: str) -> str:
    """Détermine le NAV4 display name depuis le nom de fichier"""
    nav2_mapping = NAV4_MAPPING.get(nav2, {})

    # Enlever les extensions
    name = filename.replace('.api.ts', '').replace('.service.ts', '').replace('.tsx', '').replace('.ts', '')

    if name in nav2_mapping:
        return nav2_mapping[name]

    # Fallback: capitaliser
    return name.replace('Tab', '').capitalize() if name else "Index"

# ============================================================
# Extraction des endpoints
# ============================================================

def extract_local_path_variables(content: str) -> Dict[str, str]:
    """Extrait les variables locales contenant des chemins API"""
    variables = {}
    # Pattern: const path = `/sws/...` ou const url = "/api/..."
    patterns = [
        r'const\s+(\w+)\s*=\s*`(/[^`]+)`',
        r'const\s+(\w+)\s*=\s*[\'"](/[^\'"]+)[\'"]',
        r'let\s+(\w+)\s*=\s*`(/[^`]+)`',
        r'let\s+(\w+)\s*=\s*[\'"](/[^\'"]+)[\'"]',
    ]
    for pattern in patterns:
        for match in re.finditer(pattern, content):
            var_name = match.group(1)
            path = match.group(2)
            if path.startswith('/'):
                variables[var_name] = path
    return variables

def extract_endpoints_from_file(filepath: Path) -> List[Dict]:
    """Extrait les endpoints API d'un fichier TypeScript"""
    endpoints = []

    try:
        content = filepath.read_text(encoding='utf-8')
    except Exception as e:
        warn(f"Cannot read {filepath}: {e}")
        return []

    constants = extract_base_constants(content)
    local_paths = extract_local_path_variables(content)
    rel_path = filepath.relative_to(SRC_DIR)
    parts = list(rel_path.parts)

    nav2 = parts[0] if len(parts) > 0 else "unknown"

    # Déterminer NAV3 et NAV4 avec les mappings
    # Si len(parts) == 2 (ex: voip/index.tsx), folder_path doit être vide
    folder_path = '/'.join(parts[1:-1]) if len(parts) > 2 else ""
    filename = parts[-1] if parts else ""

    nav3 = get_nav3(nav2, folder_path)
    nav4 = get_nav4(nav2, filename)

    # Patterns pour extraire les endpoints
    patterns = [
        # ovhApi.method() - template strings
        (r'ovhApi\.get\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'ovhApi\.post\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'POST'),
        (r'ovhApi\.put\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'PUT'),
        (r'ovhApi\.delete\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'DELETE'),
        # ovhApi.method() - quoted strings
        (r'ovhApi\.get\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'GET'),
        (r'ovhApi\.post\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'POST'),
        (r'ovhApi\.put\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'PUT'),
        (r'ovhApi\.delete\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'DELETE'),
        # api.method()
        (r'api\.get\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'api\.post\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'POST'),
        (r'api\.put\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'PUT'),
        (r'api\.delete\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'DELETE'),
        # apiClient.method() - template strings
        (r'apiClient\.get\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'apiClient\.post\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'POST'),
        (r'apiClient\.put\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'PUT'),
        (r'apiClient\.delete\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'DELETE'),
        # ovhGet/ovhPost/ovhPut/ovhDelete - direct function calls with template strings
        (r'ovhGet\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'ovhPost\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'POST'),
        (r'ovhPut\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'PUT'),
        (r'ovhDelete\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'DELETE'),
        # ovhGet/ovhPost/ovhPut/ovhDelete - direct function calls with quoted strings
        (r'ovhGet\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'GET'),
        (r'ovhPost\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'POST'),
        (r'ovhPut\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'PUT'),
        (r'ovhDelete\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'DELETE'),
        # ovh2api functions
        (r'ovh2apiGet\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'ovh2apiPost\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'POST'),
        (r'ovh2apiPut\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'PUT'),
        (r'ovh2apiDelete\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'DELETE'),
        (r'ovh2apiGet\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'GET'),
        (r'ovh2apiPost\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'POST'),
        (r'ovh2apiPut\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'PUT'),
        (r'ovh2apiDelete\s*(?:<[^>]*>)?\s*\(\s*[\'"]([^\'"]+)[\'"]', 'DELETE'),
        # apiFetch variants
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{[^}]*method:\s*[\'"]GET[\'"]', 'GET'),
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{[^}]*method:\s*[\'"]POST[\'"]', 'POST'),
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{[^}]*method:\s*[\'"]PUT[\'"]', 'PUT'),
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{[^}]*method:\s*[\'"]DELETE[\'"]', 'DELETE'),
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*\)', 'GET'),
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{', 'GET'),
        # ovhApiGet and getIceberg
        (r'ovhApiGet\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
        (r'getIceberg\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`', 'GET'),
    ]

    seen = set()

    for pattern, method in patterns:
        for match in re.finditer(pattern, content, re.MULTILINE | re.DOTALL):
            path = match.group(1)
            path = resolve_template_path(path, constants)

            if not path.startswith('/'):
                continue

            # Ignorer les chemins malformés
            if '${' in path or path.endswith(' ') or '`' in path:
                continue

            path_key = path.split('?')[0]
            key = f"{method}:{path_key}"
            if key in seen:
                continue
            seen.add(key)

            endpoints.append({
                "path": path_key,
                "method": method,
                "api_type": detect_api_type(path),
                "nav2": nav2,
                "nav3": nav3,
                "nav4": nav4,
                "source_file": str(rel_path)
            })

    # Patterns pour appels API avec variables (ex: ovh2apiGet(path))
    variable_patterns = [
        (r'ovh2apiGet\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'GET'),
        (r'ovh2apiPost\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'POST'),
        (r'ovh2apiPut\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'PUT'),
        (r'ovh2apiDelete\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'DELETE'),
        (r'ovhGet\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'GET'),
        (r'ovhPost\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'POST'),
        (r'ovhPut\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'PUT'),
        (r'ovhDelete\s*(?:<[^>]*>)?\s*\(\s*(\w+)\s*[,\)]', 'DELETE'),
    ]

    for pattern, method in variable_patterns:
        for match in re.finditer(pattern, content):
            var_name = match.group(1)
            # Chercher la variable dans local_paths
            if var_name in local_paths:
                path = local_paths[var_name]
                path = resolve_template_path(path, constants)

                if not path.startswith('/'):
                    continue

                # Ignorer les chemins malformés
                if '${' in path or path.endswith(' ') or '`' in path:
                    continue

                path_key = path.split('?')[0]
                key = f"{method}:{path_key}"
                if key in seen:
                    continue
                seen.add(key)

                endpoints.append({
                    "path": path_key,
                    "method": method,
                    "api_type": detect_api_type(path),
                    "nav2": nav2,
                    "nav3": nav3,
                    "nav4": nav4,
                    "source_file": str(rel_path)
                })

    # Détecter les méthodes explicites dans apiFetch
    method_patterns = [
        (r'apiFetch\s*(?:<[^>]*>)?\s*\(\s*`([^`]+)`\s*,\s*\{[^}]*method:\s*[\'"](\w+)[\'"]', None),
    ]

    for pattern, _ in method_patterns:
        for match in re.finditer(pattern, content, re.MULTILINE | re.DOTALL):
            path = match.group(1)
            method = match.group(2).upper()
            path = resolve_template_path(path, constants)

            if not path.startswith('/'):
                continue

            path_key = path.split('?')[0]
            key = f"{method}:{path_key}"

            if key in seen:
                continue
            seen.add(key)

            endpoints.append({
                "path": path_key,
                "method": method,
                "api_type": detect_api_type(path),
                "nav2": nav2,
                "nav3": nav3,
                "nav4": nav4,
                "source_file": str(rel_path)
            })

    return endpoints

def detect_api_type(path: str) -> str:
    if path.startswith('/sws/') or path.startswith('/2api/'):
        return '2api'
    if path.startswith('/engine/'):
        return 'engine'
    return 'apiv6'

# ============================================================
# Scan et agrégation
# ============================================================

def scan_all_files() -> List[Dict]:
    all_endpoints = []
    files_processed = 0

    for filepath in SRC_DIR.rglob("*.ts"):
        if 'node_modules' in str(filepath) or 'dist' in str(filepath):
            continue
        endpoints = extract_endpoints_from_file(filepath)
        if endpoints:
            all_endpoints.extend(endpoints)
            files_processed += 1

    for filepath in SRC_DIR.rglob("*.tsx"):
        if 'node_modules' in str(filepath) or 'dist' in str(filepath):
            continue
        endpoints = extract_endpoints_from_file(filepath)
        if endpoints:
            all_endpoints.extend(endpoints)
            files_processed += 1

    log(f"Processed {files_processed} files with endpoints")
    return all_endpoints

def deduplicate_endpoints(endpoints: List[Dict]) -> List[Dict]:
    seen = {}
    for ep in endpoints:
        key = f"{ep['method']}:{ep['path']}"
        if key not in seen:
            seen[key] = ep
        else:
            if len(ep.get('nav4', '')) > len(seen[key].get('nav4', '')):
                seen[key] = ep
    return list(seen.values())

# ============================================================
# Génération des fichiers JSON
# ============================================================

def generate_nav2_json(endpoints: List[Dict], nav2: str) -> List[Dict]:
    nav2_endpoints = [ep for ep in endpoints if ep['nav2'] == nav2]
    result = [
        {
            "path": ep['path'],
            "method": ep['method'],
            "api_type": ep['api_type'],
            "nav3": ep['nav3'],
            "nav4": ep['nav4']
        }
        for ep in sorted(nav2_endpoints, key=lambda x: (x['nav3'], x['nav4'], x['path']))
    ]

    # Ajouter les endpoints "Unused"
    unused = UNUSED_ENDPOINTS.get(nav2, [])
    for ep in unused:
        result.append({
            "path": ep['path'],
            "method": ep['method'],
            "api_type": "apiv6",
            "nav3": "Unused",
            "nav4": ep['nav4'],
            "description": ep.get('description', '')
        })

    return result

def generate_global_json(endpoints: List[Dict]) -> List[Dict]:
    return [
        {"path": ep['path'], "method": ep['method']}
        for ep in sorted(endpoints, key=lambda x: x['path'])
    ]

def save_json(data, filepath: Path):
    filepath.parent.mkdir(parents=True, exist_ok=True)
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    log(f"Saved {filepath} ({len(data)} endpoints)")

# ============================================================
# Affichage de la structure NAV
# ============================================================

def print_nav_structure(endpoints: List[Dict]):
    structure = defaultdict(lambda: defaultdict(lambda: defaultdict(list)))
    for ep in endpoints:
        structure[ep['nav2']][ep['nav3']][ep['nav4']].append(ep)

    print(f"\n{Colors.CYAN}Structure NAV2 > NAV3 > NAV4:{Colors.NC}\n")

    for nav2 in sorted(structure.keys()):
        nav2_count = sum(len(eps) for nav3 in structure[nav2].values() for eps in nav3.values())
        print(f"{Colors.GREEN}{nav2}{Colors.NC} ({nav2_count} endpoints)")

        for nav3 in sorted(structure[nav2].keys()):
            nav3_count = sum(len(eps) for eps in structure[nav2][nav3].values())
            print(f"  └─ {nav3} ({nav3_count})")

            for nav4 in sorted(structure[nav2][nav3].keys()):
                nav4_count = len(structure[nav2][nav3][nav4])
                methods = set(ep['method'] for ep in structure[nav2][nav3][nav4])
                print(f"      └─ {nav4}: {nav4_count} [{', '.join(sorted(methods))}]")

# ============================================================
# Main
# ============================================================

def main():
    header("RÉGÉNÉRATION DOCUMENTATION API WEB-CLOUD")

    header("PHASE 1: Extraction des endpoints")
    all_endpoints = scan_all_files()
    log(f"Extracted {len(all_endpoints)} raw endpoints")

    header("PHASE 2: Déduplication")
    endpoints = deduplicate_endpoints(all_endpoints)
    log(f"After dedup: {len(endpoints)} unique endpoints")

    header("PHASE 3: Structure NAV")
    print_nav_structure(endpoints)

    header("PHASE 4: Statistiques par NAV2")
    nav2_list = sorted(set(ep['nav2'] for ep in endpoints))
    for nav2 in nav2_list:
        count = len([ep for ep in endpoints if ep['nav2'] == nav2])
        print(f"  {Colors.CYAN}{nav2}{Colors.NC}: {count} endpoints")

    header("PHASE 5: Génération des fichiers JSON")
    for nav2 in nav2_list:
        nav2_data = generate_nav2_json(endpoints, nav2)
        output_path = DOC_DIR / "web-cloud" / f"{nav2}.json"
        save_json(nav2_data, output_path)

    header("PHASE 6: Génération de G-web-cloud.json")
    global_data = generate_global_json(endpoints)
    save_json(global_data, DOC_DIR / "G-web-cloud.json")

    header("RÉSUMÉ FINAL")
    print(f"\n{Colors.GREEN}Total endpoints extraits:{Colors.NC} {len(endpoints)}")
    print(f"{Colors.GREEN}NAV2 traités:{Colors.NC} {len(nav2_list)}")

    print(f"\n{Colors.CYAN}Fichiers générés:{Colors.NC}")
    for f in sorted((DOC_DIR / "web-cloud").glob("*.json")):
        with open(f) as fp:
            data = json.load(fp)
        print(f"  {f.name}: {len(data)} endpoints")

    log("Régénération terminée!")
    return 0

if __name__ == "__main__":
    sys.exit(main())
