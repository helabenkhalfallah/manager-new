#!/usr/bin/env python3
"""
prompt_target_check.py v3
=========================
Vérifie la COHÉRENCE des layouts entre toutes les sections d'une NAV1

NOUVEAU: Compare les sections entre elles pour détecter les incohérences
même si chaque section est "techniquement" valide individuellement.

Usage:
    python3 prompt_target_check.py /path/to/src
    python3 prompt_target_check.py /path/to/src --section web-cloud
"""

import os
import re
import sys
import json
from collections import defaultdict
from dataclasses import dataclass, field
from typing import List, Dict, Tuple, Optional, Set
from pathlib import Path

#############################################################################
# SPECS DE RÉFÉRENCE (prompt_target.txt)
#############################################################################

SPECS = {
    'nav1_height': 50,
    'nav2_height': 40,
    'gap_nav2_content': 15,
    'margin_lateral': 24,
    'sidebar_width': 280,
    'gap_panels': 16,
}

#############################################################################
# PATTERNS DE LAYOUT ATTENDUS
#############################################################################

# Structure de layout attendue pour chaque section défactorisée
EXPECTED_LAYOUT_STRUCTURE = {
    'container': {
        'patterns': [r'\.[\w-]*-page', r'\.[\w-]*-layout', r'\.[\w-]*-container'],
        'required_props': {
            'display': 'flex',
            'flex-direction': 'column',
            'height': '100%',
        },
        'description': 'Conteneur principal de la page'
    },
    'split': {
        'patterns': [r'\.[\w-]*-split', r'\.[\w-]*-detail-container', r'\.[\w-]*-content'],
        'required_props': {
            'display': 'flex',
            'gap': '16px',
            'padding': '15px 24px 24px 24px',  # OU padding-top: 15px
        },
        'alternative_props': {
            'padding-top': '15px',
            'padding-left': '24px',
            'padding-right': '24px',
        },
        'description': 'Conteneur split (sidebar + main)'
    },
    'sidebar': {
        'patterns': [r'\.[\w-]*-sidebar', r'\.[\w-]*-left-panel', r'\.[\w-]*-sidecar'],
        'required_props': {
            'width': '280px',
        },
        'recommended_props': {
            'min-width': '280px',
            'max-width': '280px',
            'flex-shrink': '0',
        },
        'description': 'Sidebar / Left Panel'
    },
    'main': {
        'patterns': [r'\.[\w-]*-main', r'\.[\w-]*-right-panel', r'\.[\w-]*-main-panel'],
        'required_props': {
            'flex': '1',
        },
        'description': 'Main content / Right Panel'
    }
}

#############################################################################
# DATACLASSES
#############################################################################

@dataclass
class LayoutElement:
    """Un élément de layout trouvé dans un CSS"""
    file: str
    selector: str
    element_type: str  # 'container', 'split', 'sidebar', 'main'
    properties: Dict[str, str]
    
@dataclass
class SectionLayout:
    """Layout complet d'une section"""
    name: str  # ex: 'domains', 'hosting', 'emails'
    path: str
    elements: Dict[str, LayoutElement] = field(default_factory=dict)
    css_files: List[str] = field(default_factory=list)

@dataclass
class LayoutIssue:
    """Un problème détecté"""
    severity: str  # 'critical', 'warning', 'info'
    issue_type: str  # 'missing', 'incorrect', 'inconsistent'
    section: str
    file: str
    selector: str
    property: str
    actual: str
    expected: str
    description: str

#############################################################################
# PARSING
#############################################################################

def extract_css_blocks(content: str) -> List[Tuple[str, Dict[str, str]]]:
    """Extrait les blocs CSS"""
    content = re.sub(r'/\*.*?\*/', '', content, flags=re.DOTALL)
    blocks = []
    
    pattern = r'([^{}\n]+)\s*\{([^{}]*)\}'
    for match in re.finditer(pattern, content):
        selector = match.group(1).strip()
        if selector.startswith('@'):
            continue
            
        props = {}
        for prop_match in re.finditer(r'([\w-]+)\s*:\s*([^;]+);', match.group(2)):
            props[prop_match.group(1).strip()] = prop_match.group(2).strip()
        
        if props:
            blocks.append((selector, props))
    
    return blocks

def identify_element_type(selector: str) -> Optional[str]:
    """Identifie le type d'élément de layout basé sur le sélecteur"""
    for elem_type, config in EXPECTED_LAYOUT_STRUCTURE.items():
        for pattern in config['patterns']:
            if re.search(pattern, selector, re.IGNORECASE):
                return elem_type
    return None

def parse_padding(value: str) -> Dict[str, str]:
    """Parse une valeur de padding en composants"""
    parts = value.split()
    if len(parts) == 1:
        return {'top': parts[0], 'right': parts[0], 'bottom': parts[0], 'left': parts[0]}
    elif len(parts) == 2:
        return {'top': parts[0], 'right': parts[1], 'bottom': parts[0], 'left': parts[1]}
    elif len(parts) == 3:
        return {'top': parts[0], 'right': parts[1], 'bottom': parts[2], 'left': parts[1]}
    elif len(parts) == 4:
        return {'top': parts[0], 'right': parts[1], 'bottom': parts[2], 'left': parts[3]}
    return {}

def normalize_value(value: str) -> str:
    """Normalise une valeur CSS pour comparaison"""
    value = value.strip().lower()
    # Convertir rem en px
    match = re.match(r'^([\d.]+)rem$', value)
    if match:
        return f"{float(match.group(1)) * 16:.0f}px"
    return value

#############################################################################
# ANALYSE PAR SECTION
#############################################################################

def analyze_section(section_path: str, section_name: str) -> SectionLayout:
    """Analyse tous les CSS d'une section"""
    layout = SectionLayout(name=section_name, path=section_path)
    
    # Trouver tous les fichiers CSS de la section
    for root, dirs, files in os.walk(section_path):
        dirs[:] = [d for d in dirs if d not in ['node_modules', '.git']]
        
        for file in files:
            if file.endswith('.css'):
                filepath = os.path.join(root, file)
                rel_path = os.path.relpath(filepath, section_path)
                layout.css_files.append(rel_path)
                
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    blocks = extract_css_blocks(content)
                    
                    for selector, props in blocks:
                        elem_type = identify_element_type(selector)
                        if elem_type:
                            # Garder le premier trouvé (généralement le principal)
                            if elem_type not in layout.elements:
                                layout.elements[elem_type] = LayoutElement(
                                    file=rel_path,
                                    selector=selector,
                                    element_type=elem_type,
                                    properties=props
                                )
                except Exception as e:
                    print(f"⚠️  Erreur lecture {rel_path}: {e}", file=sys.stderr)
    
    return layout

def scan_nav1_sections(base_path: str) -> Dict[str, SectionLayout]:
    """Scanne toutes les sections d'une NAV1 (ex: web-cloud)"""
    sections = {}
    
    if not os.path.isdir(base_path):
        return sections
    
    for item in os.listdir(base_path):
        item_path = os.path.join(base_path, item)
        if os.path.isdir(item_path) and not item.startswith('.'):
            # Vérifier si c'est une section (contient des CSS)
            has_css = any(f.endswith('.css') for f in os.listdir(item_path) if os.path.isfile(os.path.join(item_path, f)))
            has_subdir_css = any(
                any(f.endswith('.css') for f in files)
                for _, _, files in os.walk(item_path)
            )
            
            if has_css or has_subdir_css:
                sections[item] = analyze_section(item_path, item)
    
    return sections

#############################################################################
# VÉRIFICATION DE COHÉRENCE
#############################################################################

def check_section_completeness(layout: SectionLayout) -> List[LayoutIssue]:
    """Vérifie qu'une section a tous les éléments de layout requis"""
    issues = []
    
    for elem_type, config in EXPECTED_LAYOUT_STRUCTURE.items():
        if elem_type not in layout.elements:
            issues.append(LayoutIssue(
                severity='critical',
                issue_type='missing',
                section=layout.name,
                file='N/A',
                selector='N/A',
                property=elem_type,
                actual='MANQUANT',
                expected=f"Classe matchant {config['patterns']}",
                description=f"{config['description']} non trouvé"
            ))
        else:
            elem = layout.elements[elem_type]
            
            # Vérifier les propriétés requises
            for prop, expected in config.get('required_props', {}).items():
                actual = elem.properties.get(prop)
                
                # Cas spécial: padding peut être décomposé
                if prop == 'padding' and not actual:
                    # Vérifier si padding-top est défini
                    pt = elem.properties.get('padding-top')
                    if pt and normalize_value(pt) == '15px':
                        continue  # OK, padding-top est correct
                
                if not actual:
                    issues.append(LayoutIssue(
                        severity='critical',
                        issue_type='missing',
                        section=layout.name,
                        file=elem.file,
                        selector=elem.selector,
                        property=prop,
                        actual='NON DÉFINI',
                        expected=expected,
                        description=f"Propriété {prop} manquante sur {elem_type}"
                    ))
                elif normalize_value(actual) != normalize_value(expected):
                    # Cas spécial pour padding: vérifier padding-top
                    if prop == 'padding':
                        parsed = parse_padding(actual)
                        if normalize_value(parsed.get('top', '')) == '15px':
                            continue  # padding-top est correct
                    
                    issues.append(LayoutIssue(
                        severity='critical',
                        issue_type='incorrect',
                        section=layout.name,
                        file=elem.file,
                        selector=elem.selector,
                        property=prop,
                        actual=actual,
                        expected=expected,
                        description=f"Valeur incorrecte pour {prop}"
                    ))
    
    return issues

def check_cross_section_consistency(sections: Dict[str, SectionLayout]) -> List[LayoutIssue]:
    """Vérifie la cohérence entre toutes les sections"""
    issues = []
    
    if len(sections) < 2:
        return issues
    
    # Collecter les valeurs de chaque propriété par type d'élément
    prop_values = defaultdict(lambda: defaultdict(dict))
    # prop_values[elem_type][prop] = {section: value}
    
    for section_name, layout in sections.items():
        for elem_type, elem in layout.elements.items():
            for prop, value in elem.properties.items():
                prop_values[elem_type][prop][section_name] = {
                    'value': value,
                    'selector': elem.selector,
                    'file': elem.file
                }
    
    # Détecter les incohérences
    for elem_type, props in prop_values.items():
        for prop, section_values in props.items():
            # Propriétés importantes à comparer
            if prop not in ['padding', 'padding-top', 'padding-left', 'padding-right',
                           'gap', 'width', 'min-width', 'max-width', 'flex']:
                continue
            
            # Normaliser et comparer
            normalized = {s: normalize_value(v['value']) for s, v in section_values.items()}
            unique_values = set(normalized.values())
            
            if len(unique_values) > 1:
                # Incohérence détectée !
                # Trouver la valeur majoritaire (ou celle conforme aux specs)
                value_counts = defaultdict(list)
                for section, val in normalized.items():
                    value_counts[val].append(section)
                
                # Déterminer la valeur "correcte" selon les specs
                correct_value = None
                if prop in ['padding-top'] or (prop == 'padding' and 'top' in str(unique_values)):
                    correct_value = '15px'
                elif prop == 'gap':
                    correct_value = '16px'
                elif prop in ['width', 'min-width', 'max-width'] and elem_type == 'sidebar':
                    correct_value = '280px'
                
                for section, val in normalized.items():
                    if correct_value and val != correct_value:
                        info = section_values[section]
                        issues.append(LayoutIssue(
                            severity='critical',
                            issue_type='inconsistent',
                            section=section,
                            file=info['file'],
                            selector=info['selector'],
                            property=prop,
                            actual=info['value'],
                            expected=correct_value,
                            description=f"Incohérent avec les autres sections"
                        ))
                    elif not correct_value:
                        # Pas de spec, juste signaler l'incohérence
                        majority_value = max(value_counts.keys(), key=lambda v: len(value_counts[v]))
                        if val != majority_value:
                            info = section_values[section]
                            issues.append(LayoutIssue(
                                severity='warning',
                                issue_type='inconsistent',
                                section=section,
                                file=info['file'],
                                selector=info['selector'],
                                property=prop,
                                actual=info['value'],
                                expected=f"{majority_value} (majoritaire)",
                                description=f"Différent des autres sections"
                            ))
    
    return issues

#############################################################################
# RAPPORT
#############################################################################

def print_section_analysis(sections: Dict[str, SectionLayout]):
    """Affiche l'analyse de chaque section"""
    print("\n" + "=" * 80)
    print("  📊 ANALYSE DES SECTIONS")
    print("=" * 80)
    
    for name, layout in sorted(sections.items()):
        print(f"\n  📁 {name.upper()}")
        print("  " + "-" * 60)
        
        for elem_type in ['container', 'split', 'sidebar', 'main']:
            if elem_type in layout.elements:
                elem = layout.elements[elem_type]
                print(f"     {elem_type:12} → {elem.selector}")
                
                # Afficher les props importantes
                important_props = ['padding', 'padding-top', 'gap', 'width', 'flex']
                for prop in important_props:
                    if prop in elem.properties:
                        val = elem.properties[prop]
                        # Marquer si conforme ou non
                        status = ""
                        if prop == 'padding' and '15px' in val:
                            status = " ✅"
                        elif prop == 'padding-top' and normalize_value(val) == '15px':
                            status = " ✅"
                        elif prop == 'gap' and normalize_value(val) == '16px':
                            status = " ✅"
                        elif prop == 'width' and normalize_value(val) == '280px':
                            status = " ✅"
                        elif prop in ['padding', 'padding-top', 'gap', 'width']:
                            status = " ⚠️"
                        print(f"                    {prop}: {val}{status}")
            else:
                print(f"     {elem_type:12} → ❌ NON TROUVÉ")

def print_comparison_table(sections: Dict[str, SectionLayout]):
    """Affiche un tableau de comparaison"""
    print("\n" + "=" * 80)
    print("  📋 TABLEAU DE COMPARAISON")
    print("=" * 80)
    
    # Header
    section_names = sorted(sections.keys())
    header = f"{'Élément':<20}"
    for name in section_names:
        header += f" | {name[:12]:^12}"
    print(f"\n  {header}")
    print("  " + "-" * len(header))
    
    # Lignes pour chaque propriété importante
    rows = [
        ('split.padding-top', 'split', 'padding-top', 'padding'),
        ('split.gap', 'split', 'gap', None),
        ('sidebar.width', 'sidebar', 'width', None),
    ]
    
    for label, elem_type, prop, alt_prop in rows:
        row = f"{label:<20}"
        for name in section_names:
            layout = sections[name]
            if elem_type in layout.elements:
                elem = layout.elements[elem_type]
                val = elem.properties.get(prop)
                if not val and alt_prop:
                    # Extraire de padding
                    padding = elem.properties.get(alt_prop, '')
                    if padding:
                        parsed = parse_padding(padding)
                        val = parsed.get('top', '-')
                val = val or '-'
                # Tronquer si trop long
                val = val[:12] if len(val) > 12 else val
                row += f" | {val:^12}"
            else:
                row += f" | {'N/A':^12}"
        print(f"  {row}")

def print_issues_report(issues: List[LayoutIssue], sections: Dict[str, SectionLayout]):
    """Affiche le rapport des problèmes"""
    
    critical = [i for i in issues if i.severity == 'critical']
    warnings = [i for i in issues if i.severity == 'warning']
    
    print("\n" + "=" * 80)
    print("  📋 RAPPORT prompt_target_check v3")
    print("=" * 80)
    print(f"""
  📁 Sections analysées  : {len(sections)}
  🔴 Problèmes critiques : {len(critical)}
  🟡 Avertissements      : {len(warnings)}
""")
    
    if critical:
        print("=" * 80)
        print("  🔴 PROBLÈMES CRITIQUES")
        print("=" * 80)
        
        by_section = defaultdict(list)
        for issue in critical:
            by_section[issue.section].append(issue)
        
        for section in sorted(by_section.keys()):
            print(f"\n  📁 {section.upper()}")
            
            for issue in by_section[section]:
                icon = "❌" if issue.issue_type == 'missing' else "⚠️"
                print(f"     {icon} [{issue.issue_type.upper()}] {issue.selector}")
                print(f"        {issue.property}: {issue.actual}")
                print(f"        ↳ Attendu: {issue.expected}")
                print(f"        ↳ {issue.description}")
    
    # Corrections suggérées
    if critical:
        print("\n" + "=" * 80)
        print("  🔧 CORRECTIONS CSS À APPLIQUER")
        print("=" * 80)
        
        by_file = defaultdict(list)
        for issue in critical:
            if issue.file != 'N/A':
                by_file[(issue.section, issue.file)].append(issue)
        
        for (section, file), file_issues in sorted(by_file.items()):
            print(f"\n/* ========== {section}/{file} ========== */")
            
            by_selector = defaultdict(list)
            for issue in file_issues:
                by_selector[issue.selector].append(issue)
            
            for selector, sel_issues in by_selector.items():
                print(f"\n{selector} {{")
                for issue in sel_issues:
                    print(f"    {issue.property}: {issue.expected}; /* était: {issue.actual} */")
                print("}")
    
    # Résumé
    print("\n" + "=" * 80)
    if not critical:
        print("  ✅ TOUS LES LAYOUTS SONT COHÉRENTS ET CONFORMES!")
    else:
        print(f"  ❌ {len(critical)} PROBLÈME(S) DE LAYOUT À CORRIGER")
    print("=" * 80)

#############################################################################
# MAIN
#############################################################################

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 prompt_target_check.py /path/to/src")
        print("       python3 prompt_target_check.py /path/to/src/pages/web-cloud")
        sys.exit(1)
    
    base_path = sys.argv[1]
    
    # Détecter si c'est le src complet ou une NAV1 spécifique
    if os.path.basename(base_path) in ['web-cloud', 'public-cloud', 'hosted-private-cloud']:
        nav1_path = base_path
    elif os.path.exists(os.path.join(base_path, 'pages', 'web-cloud')):
        nav1_path = os.path.join(base_path, 'pages', 'web-cloud')
    elif os.path.exists(os.path.join(base_path, 'web-cloud')):
        nav1_path = os.path.join(base_path, 'web-cloud')
    else:
        nav1_path = base_path
    
    print(f"\n🔍 Analyse de: {nav1_path}")
    
    # Scanner toutes les sections
    sections = scan_nav1_sections(nav1_path)
    
    if not sections:
        print("❌ Aucune section trouvée")
        sys.exit(1)
    
    # Afficher l'analyse
    print_section_analysis(sections)
    print_comparison_table(sections)
    
    # Vérifier chaque section
    all_issues = []
    for name, layout in sections.items():
        issues = check_section_completeness(layout)
        all_issues.extend(issues)
    
    # Vérifier la cohérence entre sections
    consistency_issues = check_cross_section_consistency(sections)
    all_issues.extend(consistency_issues)
    
    # Rapport
    print_issues_report(all_issues, sections)
    
    # Exit code
    critical = [i for i in all_issues if i.severity == 'critical']
    sys.exit(1 if critical else 0)

if __name__ == '__main__':
    main()
