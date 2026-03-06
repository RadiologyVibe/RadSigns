'use strict';

// ─── SVG Template Generators ───────────────────────────────────────────────
const T = {
  cxr(o = '') {
    return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="220" fill="#111" rx="6"/>
      <ellipse cx="100" cy="118" rx="88" ry="98" fill="#1c1c1c" stroke="#2a2a2a" stroke-width="1"/>
      <path d="M22,55 Q48,44 68,65 Q82,95 78,162 Q52,175 24,164 Z" fill="#2a2a2a"/>
      <path d="M178,55 Q152,44 132,65 Q118,95 122,162 Q148,175 176,164 Z" fill="#2a2a2a"/>
      <path d="M78,80 Q65,85 60,110 Q58,135 68,155 Q80,165 95,160 Q112,155 118,140 Q122,120 115,100 Q108,85 95,80 Z" fill="#1e1e1e" stroke="#2e2e2e" stroke-width="1"/>
      <rect x="97" y="8" width="6" height="42" rx="3" fill="#3a3a3a"/>
      <line x1="100" y1="50" x2="78" y2="66" stroke="#3a3a3a" stroke-width="2" stroke-linecap="round"/>
      <line x1="100" y1="50" x2="128" y2="66" stroke="#3a3a3a" stroke-width="2" stroke-linecap="round"/>
      <path d="M22,162 Q60,178 100,181 Q140,178 178,162" fill="none" stroke="#3a3a3a" stroke-width="1"/>
      ${o}
    </svg>`;
  },
  ct(o = '') {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#111" rx="6"/>
      <circle cx="100" cy="100" r="90" fill="#1c1c1c" stroke="#2a2a2a" stroke-width="1"/>
      <circle cx="100" cy="105" rx="50" ry="40" fill="#252525" stroke="#2e2e2e" stroke-width="0.5"/>
      ${o}
    </svg>`;
  },
  brain(o = '') {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#111" rx="6"/>
      <ellipse cx="100" cy="105" rx="82" ry="75" fill="#1c1c1c" stroke="#2a2a2a" stroke-width="1"/>
      <ellipse cx="100" cy="105" rx="65" ry="58" fill="#252525"/>
      <path d="M82,96 L95,88 L105,88 L118,96 L118,102 L100,112 L82,102 Z" fill="#111" stroke="#333" stroke-width="0.5"/>
      ${o}
    </svg>`;
  },
  bone(o = '') {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#111" rx="6"/>
      <ellipse cx="100" cy="22" rx="30" ry="14" fill="#383838" stroke="#555" stroke-width="1"/>
      <rect x="84" y="22" width="32" height="156" rx="2" fill="#2d2d2d" stroke="#444" stroke-width="1"/>
      <rect x="84" y="22" width="7" height="156" fill="#484848"/>
      <rect x="109" y="22" width="7" height="156" fill="#484848"/>
      <ellipse cx="100" cy="178" rx="30" ry="14" fill="#383838" stroke="#555" stroke-width="1"/>
      ${o}
    </svg>`;
  },
  abdo(o = '') {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#111" rx="6"/>
      <ellipse cx="100" cy="105" rx="88" ry="85" fill="#1c1c1c" stroke="#2a2a2a" stroke-width="1"/>
      <path d="M58,35 Q50,100 52,175" fill="none" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
      <path d="M142,35 Q150,100 148,175" fill="none" stroke="#2e2e2e" stroke-width="7" stroke-linecap="round"/>
      <rect x="90" y="30" width="20" height="155" rx="3" fill="#222" stroke="#2e2e2e" stroke-width="0.5"/>
      ${o}
    </svg>`;
  },
  spine(o = '') {
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#111" rx="6"/>
      ${[18,52,86,120,154].map(y =>
        `<rect x="62" y="${y}" width="76" height="28" rx="3" fill="#2d2d2d" stroke="#444" stroke-width="1"/>
         <rect x="62" y="${y}" width="76" height="5" rx="1" fill="#484848"/>
         <rect x="62" y="${y+23}" width="76" height="5" rx="1" fill="#484848"/>
         <rect x="93" y="${y+8}" width="14" height="12" rx="1" fill="#1c1c1c"/>`
      ).join('')}
      ${o}
    </svg>`;
  }
};

const HL = 'rgba(255,230,50,0.75)';  // finding highlight yellow
const HL2 = 'rgba(80,180,255,0.75)'; // alternate blue
const HL3 = 'rgba(255,100,100,0.75)';// red highlight

// ─── Signs Database ─────────────────────────────────────────────────────────
const SIGNS = [
  // ── CXR ────────────────────────────────────────────────────────────────
  {
    id: 'luftsichel',
    name: 'Luftsichel Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Left upper lobe collapse',
    finding: 'Crescent of aerated lung (the superior segment of the LLL) insinuating between the aortic knob and the collapsed LUL, forming a sickle-shaped lucency at the aortic arch.',
    mechanism: 'When the LUL collapses medially, the hyperinflated superior segment of the LLL rotates superiorly to fill the space, creating a characteristic air crescent ("Luftsichel" = air sickle in German).',
    ddx: ['Left upper lobe collapse (LUL atelectasis)', 'Lung mass / endobronchial obstruction', 'Mucus plug (central)'],
    cantMiss: ['Central obstructing carcinoma — must exclude with CT/bronchoscopy'],
    mimics: 'Large aortic aneurysm, mediastinal mass displacing the LUL.',
    pearl: 'The Luftsichel sign is virtually pathognomonic of LUL collapse. Unlike other lobar collapses, the LUL collapses anteriorly and superiorly rather than against the chest wall, hence the unusual appearance on PA CXR.',
    svg: T.cxr(`
      <path d="M78,80 Q65,85 60,110 Q58,135 68,155 Q80,165 95,160 Q112,155 118,140 Q122,120 115,100 Q108,85 95,80 Z" fill="#1c1c1c" stroke="#2a2a2a"/>
      <path d="M88,42 Q78,38 74,52 Q70,65 72,78 Q80,68 94,55 Q96,50 92,44 Z" fill="${HL2}" opacity="0.8"/>
      <ellipse cx="108" cy="60" rx="9" ry="7" fill="#3a3a3a" stroke="#555"/>
      <path d="M68,52 Q60,48 56,60 Q54,72 58,82 Q66,75 72,62 Z" fill="#3a3a3a"/>
      <text x="108" y="15" font-size="9" fill="#64b5f6" text-anchor="middle">Luftsichel</text>
      <text x="108" y="25" font-size="7.5" fill="#888" text-anchor="middle">(air crescent)</text>
    `)
  },
  {
    id: 'goldensign',
    name: 'Golden S Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Right upper lobe collapse with central obstructing mass',
    finding: 'The right hilum shows a convex outward contour (from the central mass), while the collapsed minor fissure curves medially above — together forming a reversed S-shape (or Golden S).',
    mechanism: 'The minor fissure is pulled upward by the collapsing RUL, but the central mass prevents the medial portion of the fissure from rising, creating the characteristic S-curve.',
    ddx: ['Central bronchogenic carcinoma (most common)', 'Carcinoid tumour', 'Endobronchial metastasis', 'Lymph node compression'],
    cantMiss: ['Central lung carcinoma — urgent CT and bronchoscopy indicated'],
    mimics: 'RUL collapse without mass (fissure curves without S-sign), mediastinal mass.',
    pearl: 'The reverse S-shape (also described as a "reversed S of Golden") implies a central obstructing lesion. RUL collapse without a mass still causes upward fissure displacement but lacks the convex hilum.',
    svg: T.cxr(`
      <path d="M128,62 Q145,58 148,70 Q146,80 138,82 Q128,78 124,70 Z" fill="${HL3}" opacity="0.8"/>
      <path d="M118,52 Q128,44 138,50 Q142,58 138,62 Q128,55 118,62 Q112,68 116,80 Q120,88 130,84" fill="none" stroke="${HL}" stroke-width="3" stroke-linecap="round"/>
      <path d="M118,52 Q115,48 108,55 Q100,64 105,80 Q118,85 130,84" fill="#2d2d2d" stroke="none"/>
      <text x="155" y="72" font-size="9" fill="#ef9a9a">Mass</text>
    `)
  },
  {
    id: 'hamptons_hump',
    name: "Hampton's Hump",
    modality: 'CXR', system: 'Thorax',
    pathology: 'Pulmonary embolism (pulmonary infarction)',
    finding: 'Wedge-shaped (truncated cone) pleural-based opacity at a lung base, with the apex pointing toward the hilum. Represents pulmonary infarction from a peripheral PE.',
    mechanism: 'Peripheral pulmonary artery occlusion leads to haemorrhagic infarction. Because the lung infarcts, an opacity forms; the pleural-based base reflects the wedge shape of the lung segment.',
    ddx: ['Pulmonary embolism with infarction', 'Pneumonia (lobar/segmental)', 'Atelectasis', 'Pleural-based mass'],
    cantMiss: ['Massive PE — check for Westermark sign and look for RV strain on ECG'],
    mimics: 'Consolidation from pneumonia can be identical; clinical context essential. Atelectasis tends to be linear.',
    pearl: "Hampton's Hump occurs in only 35% of PEs but is highly specific. It is named after Aubrey Hampton, a pioneering US radiologist. Most PE-related CXR findings (Westermark, pleural effusion) are non-specific.",
    svg: T.cxr(`
      <path d="M25,150 Q38,132 52,145 Q60,158 50,172 Q36,175 25,165 Z" fill="${HL}" opacity="0.85"/>
      <path d="M25,150 Q38,132 52,145" fill="none" stroke="rgba(255,200,50,0.5)" stroke-width="1" stroke-dasharray="3,2"/>
    `)
  },
  {
    id: 'westermark',
    name: 'Westermark Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Pulmonary embolism (large/central)',
    finding: 'Focal oligemia (relative hyperlucency / decreased vascular markings) in a lung region distal to an occluded pulmonary artery, compared to the contralateral lung.',
    mechanism: 'Occlusion of a large pulmonary artery diverts blood flow to the unaffected lung, causing the affected segment to appear darker (oligemic) on CXR.',
    ddx: ['Massive/central pulmonary embolism', 'Bullous emphysema (but bilateral)', 'Pneumothorax (no lung markings)'],
    cantMiss: ['Massive PE with haemodynamic compromise'],
    mimics: 'Rotation artefact, emphysematous bullae, oligemia from any cause.',
    pearl: 'Westermark sign has low sensitivity (~15%) but high specificity for PE. Often seen in saddle embolus affecting the right or left main pulmonary artery. Look for concurrent Palla sign (dilated right descending PA).',
    svg: T.cxr(`
      <path d="M25,55 Q48,44 68,65 Q82,95 78,162 Q52,175 24,164 Z" fill="#1a1a1a"/>
      <text x="50" y="110" font-size="9" fill="#64b5f6" text-anchor="middle">Oligemia</text>
      <line x1="30" y1="80" x2="68" y2="75" stroke="#2d2d2d" stroke-width="1"/>
      <line x1="28" y1="100" x2="70" y2="98" stroke="#2d2d2d" stroke-width="1"/>
      <line x1="28" y1="120" x2="72" y2="120" stroke="#2d2d2d" stroke-width="1"/>
      <line x1="160" y1="80" x2="130" y2="75" stroke="#3d3d3d" stroke-width="1.5"/>
      <line x1="162" y1="100" x2="128" y2="98" stroke="#3d3d3d" stroke-width="1.5"/>
      <line x1="162" y1="120" x2="126" y2="120" stroke="#3d3d3d" stroke-width="1.5"/>
      <line x1="160" y1="140" x2="128" y2="140" stroke="#3d3d3d" stroke-width="1.5"/>
    `)
  },
  {
    id: 'kerley_b',
    name: 'Kerley B Lines',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Interstitial pulmonary oedema / lymphatic distension',
    finding: 'Short (1–2 cm), horizontal, thin lines at the lung periphery, perpendicular to the pleural surface and best seen at the lung bases. Represent thickened interlobular septa.',
    mechanism: 'Elevated pulmonary venous / capillary pressure causes fluid transudation into the interlobular septa, thickening them and making them visible as short horizontal lines on CXR.',
    ddx: ['Cardiogenic pulmonary oedema (most common)', 'Lymphangitis carcinomatosa', 'Pulmonary fibrosis (chronic)', 'Silicosis / sarcoidosis'],
    cantMiss: ['Acute cardiogenic pulmonary oedema — look for cardiomegaly, upper lobe diversion'],
    mimics: 'Pleural plaques, artefact from ribs or soft tissue, scar tissue.',
    pearl: "Kerley B lines are the most common of the Kerley lines. They differ from Kerley A lines (longer, oblique, pointing to hilum) and C lines (reticular pattern, rarely distinguished). Persistent Kerley B lines suggest chronic causes like mitral stenosis or lymphangitis.",
    svg: T.cxr(`
      <line x1="26" y1="150" x2="44" y2="150" stroke="${HL}" stroke-width="2"/>
      <line x1="26" y1="158" x2="44" y2="158" stroke="${HL}" stroke-width="2"/>
      <line x1="26" y1="166" x2="44" y2="166" stroke="${HL}" stroke-width="2"/>
      <line x1="28" y1="142" x2="46" y2="142" stroke="${HL}" stroke-width="2"/>
      <line x1="174" y1="150" x2="156" y2="150" stroke="${HL}" stroke-width="2"/>
      <line x1="174" y1="158" x2="156" y2="158" stroke="${HL}" stroke-width="2"/>
      <line x1="174" y1="166" x2="156" y2="166" stroke="${HL}" stroke-width="2"/>
    `)
  },
  {
    id: 'deep_sulcus',
    name: 'Deep Sulcus Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Pneumothorax (on supine radiograph)',
    finding: 'Abnormally deep, lucent costophrenic angle on the affected side. The air collects anteriorly in the supine patient, outlining the lateral costophrenic recess and creating an unusually deep, sharp sulcus.',
    mechanism: 'In the supine position, air rises anteriorly and collects at the anterior costophrenic angle. The normal rounded sulcus becomes abnormally deep and sharp/lucent.',
    ddx: ['Pneumothorax (supine)', 'Pulmonary overinflation', 'Large bullae', 'Normal variant (less common)'],
    cantMiss: ['Tension pneumothorax — check for mediastinal shift, hypotension, tracheal deviation'],
    mimics: 'Normal variation in body habitus, skin fold artefact (extends beyond chest wall), hemidiaphragm depression.',
    pearl: 'The deep sulcus sign may be the only CXR finding of pneumothorax in a supine ICU patient because the typical "visceral pleural line" is not seen. Always consider pneumothorax in a ventilated patient with unexplained haemodynamic deterioration.',
    svg: T.cxr(`
      <path d="M18,162 Q26,170 38,174 Q32,180 20,178 Z" fill="${HL2}" opacity="0.8"/>
      <path d="M18,164 Q24,174 38,174" stroke="${HL2}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="28" y="192" font-size="8" fill="#64b5f6" text-anchor="middle">Deep sulcus</text>
    `)
  },
  {
    id: 'air_bronchogram',
    name: 'Air Bronchogram',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Consolidation (any cause); confirms intrapulmonary pathology',
    finding: 'Branching, linear air-filled bronchi made visible within an area of consolidated (airless) lung. The surrounding alveolar consolidation provides contrast to reveal the normally invisible bronchi.',
    mechanism: 'When alveoli fill with fluid, pus, or cells (but bronchi remain patent and air-filled), the bronchi become visible against the opacified background — the air bronchogram.',
    ddx: ['Pneumonia (bacterial, viral)', 'Pulmonary oedema', 'ARDS', 'Organising pneumonia', 'Lymphoma', 'BAC (adenocarcinoma in situ)'],
    cantMiss: ['Absence of air bronchogram in suspected pneumonia raises question of endobronchial obstruction'],
    mimics: 'Calcified bronchial cartilage, vascular structures.',
    pearl: 'An air bronchogram confirms the opacity is intrapulmonary (not pleural effusion). Its absence within a mass suggests the bronchus is obstructed (e.g. central tumour). Air bronchograms in a "mass" favour lymphoma or adenocarcinoma.',
    svg: T.cxr(`
      <path d="M22,55 Q48,44 68,65 Q82,95 78,162 Q52,175 24,164 Z" fill="rgba(200,200,180,0.5)"/>
      <path d="M52,70 Q60,75 58,100 Q56,125 50,150" fill="none" stroke="${HL2}" stroke-width="2" stroke-linecap="round"/>
      <path d="M58,100 Q48,110 42,130" fill="none" stroke="${HL2}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M58,100 Q65,108 64,130" fill="none" stroke="${HL2}" stroke-width="1.5" stroke-linecap="round"/>
    `)
  },
  {
    id: 'bat_wing',
    name: 'Bat Wing / Butterfly Pattern',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Pulmonary oedema (cardiogenic or non-cardiogenic)',
    finding: 'Bilateral, symmetrical, perihilar alveolar opacification resembling the outstretched wings of a bat or butterfly. The peripheral lung zones are typically spared.',
    mechanism: 'In acute cardiogenic oedema, fluid distributes to the perihilar zones first (gravity-independent due to peribronchial distribution). Rapid accumulation produces the classic butterfly pattern.',
    ddx: ['Cardiogenic pulmonary oedema', 'ARDS (tends to be peripheral)', 'Uraemic lung / renal failure', 'Near-drowning', 'Drug reaction'],
    cantMiss: ['Flash pulmonary oedema with haemodynamic compromise'],
    mimics: 'Bilateral pneumonia, lymphangitis carcinomatosa, alveolar proteinosis.',
    pearl: 'The bat wing pattern in cardiogenic oedema implies very elevated PCWP (>25 mmHg). Peripheral sparing helps distinguish from ARDS which is often more diffuse and peripheral. Rapid clearing with diuresis confirms cardiogenic cause.',
    svg: T.cxr(`
      <ellipse cx="68" cy="105" rx="28" ry="38" fill="rgba(255,200,100,0.5)" stroke="none"/>
      <ellipse cx="132" cy="105" rx="28" ry="38" fill="rgba(255,200,100,0.5)" stroke="none"/>
    `)
  },
  {
    id: 'silhouette',
    name: 'Silhouette Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Localises intrathoracic pathology by border obliteration',
    finding: 'Loss of the normally visible border between two adjacent structures of different radiographic density when a pathological process (fluid, consolidation, mass) of the same density abuts one of them.',
    mechanism: 'A border is visible only when adjacent structures have different densities. When both sides have the same density, the interface disappears (silhouette sign positive).',
    ddx: ['RML pneumonia (right heart border obliteration)', 'Lingula pneumonia (left heart border obliteration)', 'Lower lobe consolidation (diaphragm obliteration)', 'Pericardial effusion'],
    cantMiss: [],
    mimics: 'Rotation can artificially obliterate borders; confirm with lateral view.',
    pearl: 'A positive silhouette sign localises pathology without requiring a lateral view. Right heart border loss → RML/lingula. Left heart border loss → lingula. Descending aorta loss → LLL. Diaphragm loss → lower lobe. It is a general principle, not a specific diagnosis.',
    svg: T.cxr(`
      <path d="M78,80 Q65,85 60,110 Q58,135 68,155 Q80,165 95,160 Q112,155 118,140 Q122,120 115,100 Q108,85 95,80 Z" fill="rgba(200,200,180,0.55)"/>
      <path d="M68,130 Q80,140 95,145 Q108,140 115,130" fill="rgba(200,200,180,0.55)" stroke="none"/>
      <text x="95" y="130" font-size="8" fill="#888" text-anchor="middle">Border lost</text>
    `)
  },
  {
    id: 'sail_sign',
    name: 'Sail Sign',
    modality: 'CXR', system: 'Thorax',
    pathology: 'Thymic enlargement (paediatric) / Thymic rebound',
    finding: 'A triangular, sail-like opacity at the mediastinum in a child, projecting from the superior mediastinum into one (usually right) lung field. Smooth, straight edges with a characteristic wave.',
    mechanism: 'Normal or hyperplastic thymus in children is often more visible because it projects into the adjacent lung field. The straight inferior border and slightly wavy outer border resemble a sail.',
    ddx: ['Normal thymus (most common in children <2 years)', 'Thymic rebound after chemotherapy', 'Thymic lymphoma', 'Thymoma (adults)'],
    cantMiss: ['Anterior mediastinal mass in adults — consider thymoma, lymphoma, germ cell tumour'],
    mimics: 'Thymic notch sign (impressed by SVC), mediastinal mass, RUL consolidation.',
    pearl: "The sail sign is normal in children under 3. In immunocompromised children, it may represent thymic rebound after stress (normal phenomenon). The 'wave sign' — subtle undulation of the outer thymic border from rib impressions — confirms normal thymus.",
    svg: T.cxr(`
      <path d="M100,50 Q115,52 125,70 Q118,82 100,78 Z" fill="${HL2}" opacity="0.8"/>
    `)
  },

  // ── AXR / Fluoroscopy ──────────────────────────────────────────────────
  {
    id: 'rigler',
    name: 'Rigler Sign (Double Wall Sign)',
    modality: 'XR', system: 'Abdomen',
    pathology: 'Pneumoperitoneum (free air in peritoneal cavity)',
    finding: 'Both the inner (mucosal) AND outer (serosal) walls of the bowel are visible simultaneously, because free intraperitoneal air outlines the outer wall of the bowel against the intraluminal gas.',
    mechanism: 'Normally, intraluminal gas only shows the inner mucosal surface of bowel. Free peritoneal air outlines the serosal surface externally, making both walls visible.',
    ddx: ['Bowel perforation (peptic ulcer, diverticulitis, trauma)', 'Post-laparotomy (normal up to 7 days)', 'Bowel ischaemia with perforation'],
    cantMiss: ['Perforated viscus — emergency surgical consultation required'],
    mimics: 'Peristaltic artefact, adjacent bowel loops touching, Mach band effect.',
    pearl: "Rigler sign requires >1 litre of free air to be visible on supine AXR. It's less sensitive than erect CXR (subdiaphragmatic air). Always check for triangular collection of air between bowel loops (another sign of pneumoperitoneum).",
    svg: T.abdo(`
      <ellipse cx="100" cy="100" rx="28" ry="20" fill="#222" stroke="${HL}" stroke-width="2"/>
      <ellipse cx="100" cy="100" rx="22" ry="14" fill="#2a2a2a" stroke="${HL}" stroke-width="2"/>
      <path d="M72,100 Q80,78 100,75 Q120,78 128,100" fill="${HL}" opacity="0.25"/>
      <text x="100" y="68" font-size="8" fill="#ffd54f" text-anchor="middle">Free air</text>
    `)
  },
  {
    id: 'coffee_bean',
    name: 'Coffee Bean Sign',
    modality: 'XR', system: 'Abdomen',
    pathology: 'Sigmoid volvulus',
    finding: 'Large (often massive), inverted U-shaped, ahaustral loop of bowel arising from the pelvis, with a central crease/density creating the appearance of a coffee bean or bent inner tube.',
    mechanism: 'In sigmoid volvulus, the sigmoid colon twists on its mesentery, forming a large, dilated closed loop. The central crease represents the two walls of the loop abutting each other at the point of torsion.',
    ddx: ['Sigmoid volvulus', 'Caecal volvulus (usually right-sided)', 'Pseudo-obstruction (Ogilvie syndrome)'],
    cantMiss: ['Volvulus with ischaemia — bowel ischaemia and perforation can occur rapidly'],
    mimics: 'Pseudo-obstruction (ahaustral colon but not twisted), large paravertebral mass.',
    pearl: 'The coffee bean sign in sigmoid volvulus classically points toward the right upper quadrant (apex toward right upper abdomen). Caecal volvulus usually has its apex in the left upper quadrant. Barium enema or CT confirms and shows the "bird of prey" sign at the twist.',
    svg: T.abdo(`
      <path d="M68,160 Q64,110 80,78 Q100,55 120,78 Q136,110 132,160 Z" fill="${HL}" opacity="0.5" stroke="${HL}" stroke-width="1.5"/>
      <line x1="100" y1="78" x2="100" y2="160" stroke="#444" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="100" y="50" font-size="9" fill="#ffd54f" text-anchor="middle">Coffee bean</text>
    `)
  },
  {
    id: 'string_pearls',
    name: 'String of Pearls Sign',
    modality: 'XR', system: 'Abdomen',
    pathology: 'Small bowel obstruction',
    finding: 'Small bubbles or beads of gas trapped between the valvulae conniventes in distended small bowel, arranged in a string. Seen on supine AXR; the gas is trapped in the non-dependent portions of the valvulae.',
    mechanism: 'In SBO with near-complete fluid filling of the lumen, tiny pockets of gas are trapped in the interstices between valvulae conniventes, appearing as a linear string of air bubbles.',
    ddx: ['Small bowel obstruction', 'Adynamic ileus (tends to involve colon too)', 'Volvulus'],
    cantMiss: ['Strangulated/ischaemic bowel — "closed loop" obstruction, fever, absent peristalsis'],
    mimics: 'Normal gas in multiple small bowel loops can occasionally appear similar; look for dilated loops (>2.5 cm).',
    pearl: 'The string of pearls sign implies a high-grade SBO with predominant fluid filling. Without it, distended gas-filled loops (>2.5–3 cm small bowel, >6 cm colon) in a stepladder pattern suggest SBO. Always ask about prior abdominal surgery (adhesions).',
    svg: T.abdo(`
      <path d="M50,80 Q70,75 80,90 Q90,105 110,100 Q130,95 145,110" fill="none" stroke="#333" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="82" r="5" fill="${HL2}" opacity="0.9"/>
      <circle cx="75" cy="78" r="5" fill="${HL2}" opacity="0.9"/>
      <circle cx="90" cy="88" r="5" fill="${HL2}" opacity="0.9"/>
      <circle cx="104" cy="98" r="5" fill="${HL2}" opacity="0.9"/>
      <circle cx="120" cy="97" r="5" fill="${HL2}" opacity="0.9"/>
      <circle cx="136" cy="108" r="5" fill="${HL2}" opacity="0.9"/>
    `)
  },
  {
    id: 'apple_core',
    name: 'Apple Core Lesion',
    modality: 'Fluoro', system: 'Abdomen',
    pathology: 'Colorectal carcinoma',
    finding: 'On barium enema: annular, circumferential narrowing of the colon with irregular "shouldering" at the edges (shelf-like overhanging edges), giving the appearance of an apple core.',
    mechanism: 'Circumferential tumour growth around the bowel wall narrows the lumen. The abrupt transition between normal mucosa and tumour produces the "shelf" or "shouldering" appearance at each margin.',
    ddx: ['Colorectal adenocarcinoma (overwhelmingly most common)', 'Crohn\'s stricture (tends to be longer, tapering)', 'Ischaemic colitis (thumb printing → stricture)', 'Extrinsic compression'],
    cantMiss: ['Synchronous colorectal carcinoma — always image entire colon; 3–5% synchronous lesion rate'],
    mimics: 'Crohn\'s stricture, diverticular stricture (no overhanging edges), extrinsic compression.',
    pearl: 'The apple core lesion is a classic fluoroscopic description. On CT, look for asymmetric wall thickening, pericolonic stranding, and lymphadenopathy. Short length, abrupt margins, and mucosal destruction distinguish carcinoma from Crohn\'s.',
    svg: T.abdo(`
      <rect x="70" y="70" width="60" height="70" rx="4" fill="#2a2a2a" stroke="#444"/>
      <rect x="82" y="85" width="36" height="38" rx="2" fill="${HL3}" opacity="0.7"/>
      <path d="M70,85 Q82,82 82,85" fill="none" stroke="${HL}" stroke-width="2"/>
      <path d="M118,85 Q118,82 130,85" fill="none" stroke="${HL}" stroke-width="2"/>
      <path d="M70,123 Q82,126 82,123" fill="none" stroke="${HL}" stroke-width="2"/>
      <path d="M118,123 Q118,126 130,123" fill="none" stroke="${HL}" stroke-width="2"/>
      <text x="100" y="62" font-size="8" fill="#ffd54f" text-anchor="middle">Apple core</text>
    `)
  },

  // ── CT ─────────────────────────────────────────────────────────────────
  {
    id: 'halo_sign',
    name: 'Halo Sign',
    modality: 'CT', system: 'Thorax',
    pathology: 'Angioinvasive aspergillosis (early); also haemorrhagic nodules',
    finding: 'A nodule or mass surrounded by a rim of ground-glass opacity (GGO) on CT, like a halo. The central solid component represents the fungal element; the GGO represents surrounding haemorrhage/infarct.',
    mechanism: 'Angioinvasive aspergillus invades blood vessels → ischaemic necrosis (central solid/cavitating nodule) + surrounding haemorrhage into alveoli (GGO halo).',
    ddx: ['Angioinvasive aspergillosis (classic in neutropenic patients)', 'Haemorrhagic metastases (choriocarcinoma, angiosarcoma)', 'CMV/HSV pneumonitis', 'Granulomatosis with polyangiitis (GPA)', 'Kaposi sarcoma'],
    cantMiss: ['Angioinvasive aspergillosis in neutropenic patients — initiate empirical antifungal therapy promptly'],
    mimics: 'Reversed halo sign (atoll sign) of COP looks similar but inverted. Primary lung adenocarcinoma may have GGO component.',
    pearl: 'In a febrile neutropenic patient (prolonged neutropenia >10 days), a halo sign on CT has ~90% PPV for invasive aspergillosis. The "air crescent sign" develops later as the necrotic centre liquefies and the neutrophil count recovers — a sign of beginning immunoreconstitution.',
    svg: T.ct(`
      <circle cx="100" cy="100" r="28" fill="rgba(100,180,255,0.3)" stroke="none"/>
      <circle cx="100" cy="100" r="16" fill="${HL2}" opacity="0.8"/>
      <text x="100" y="145" font-size="9" fill="#64b5f6" text-anchor="middle">GGO halo</text>
    `)
  },
  {
    id: 'reversed_halo',
    name: 'Reversed Halo Sign (Atoll Sign)',
    modality: 'CT', system: 'Thorax',
    pathology: 'Cryptogenic organising pneumonia (COP); also PCP, paracoccidioidomycosis',
    finding: 'Central area of ground-glass opacity surrounded by a ring/crescent of denser consolidation. The reverse of the halo sign — the GGO is central and the solid element is peripheral.',
    mechanism: 'In COP, organising exudate fills the alveoli peripherally while the central lung is relatively spared initially, producing the ring-like consolidation around central GGO.',
    ddx: ['Cryptogenic organising pneumonia (COP) — most common', 'Pulmonary tuberculosis (cavitating)', 'Paracoccidioidomycosis', 'PCP pneumonia', 'Lymphomatoid granulomatosis'],
    cantMiss: [],
    mimics: 'Halo sign (GGO surrounds solid — reversed). Cavitating nodule may superficially resemble this.',
    pearl: 'When the consolidation ring is >1 cm thick, COP is the most likely diagnosis. A thin ring or crescent is more commonly seen in infections. The reversed halo is less specific than once thought but remains a useful clue to COP in the right clinical setting.',
    svg: T.ct(`
      <circle cx="100" cy="100" r="30" fill="rgba(100,180,255,0.2)" stroke="none"/>
      <circle cx="100" cy="100" r="30" fill="none" stroke="${HL}" stroke-width="8" opacity="0.8"/>
      <circle cx="100" cy="100" r="18" fill="${HL2}" opacity="0.3"/>
      <text x="100" y="145" font-size="9" fill="#ffd54f" text-anchor="middle">Ring consolidation</text>
    `)
  },
  {
    id: 'split_pleura',
    name: 'Split Pleura Sign',
    modality: 'CT', system: 'Thorax',
    pathology: 'Empyema',
    finding: 'On contrast-enhanced CT: the thickened visceral and parietal pleural layers enhance separately and are separated by pleural fluid, creating a "split" appearance of the pleura around a lenticular fluid collection.',
    mechanism: 'In empyema, fibrin deposition and inflammatory tissue thicken both pleural leaves. Contrast enhancement of both leaves separated by the infected fluid creates the characteristic split.',
    ddx: ['Empyema (parapneumonic effusion)', 'Malignant mesothelioma (but thicker, more irregular)', 'Tuberculosis pleuritis'],
    cantMiss: ['Empyema requires drainage — split pleura sign distinguishes from simple effusion'],
    mimics: 'Malignant pleural effusion (enhancing nodular deposits), haemothorax (no enhancement), simple transudative effusion (no pleural thickening).',
    pearl: 'The split pleura sign reliably distinguishes empyema from uncomplicated parapneumonic effusion and pleural transudates. If you see it, the patient likely needs chest drain. Absence of pleural thickening and enhancement favours transudative effusion.',
    svg: T.ct(`
      <path d="M28,100 Q30,60 100,25 Q170,60 172,100 Q170,140 100,175 Q30,140 28,100 Z" fill="none" stroke="#333" stroke-width="1"/>
      <path d="M40,100 Q42,68 100,40 Q158,68 160,100 Q158,132 100,160 Q42,132 40,100 Z" fill="rgba(100,200,255,0.3)" stroke="${HL2}" stroke-width="2.5"/>
      <path d="M55,100 Q57,74 100,52 Q143,74 145,100 Q143,126 100,148 Q57,126 55,100 Z" fill="#222" stroke="${HL}" stroke-width="2.5"/>
      <text x="100" y="100" font-size="8.5" fill="#ffd54f" text-anchor="middle">Split pleura</text>
    `)
  },
  {
    id: 'double_duct',
    name: 'Double Duct Sign',
    modality: 'CT', system: 'Abdomen',
    pathology: 'Pancreatic head adenocarcinoma (most common)',
    finding: 'Simultaneous dilatation of both the common bile duct (CBD) and the main pancreatic duct (MPD), caused by obstruction of both ducts at the level of the pancreatic head/ampulla.',
    mechanism: 'Pancreatic head mass obstructs the intrapancreatic CBD and the MPD simultaneously (as both pass through the pancreatic head), dilating both upstream.',
    ddx: ['Pancreatic head adenocarcinoma (most common)', 'Ampullary carcinoma', 'Distal cholangiocarcinoma', 'Chronic pancreatitis', 'Duodenal carcinoma'],
    cantMiss: ['Pancreatic carcinoma — 5-year survival <10% overall; assess for resectability urgently'],
    mimics: 'Isolated CBD dilatation (choledocholithiasis), isolated MPD dilatation (IPMN, chronic pancreatitis).',
    pearl: 'The double duct sign has ~85% PPV for pancreatic/periampullary malignancy. Even with a small or invisible mass on initial CT, this sign warrants repeat imaging with dedicated pancreatic protocol CT or MRCP. Benign causes (stricture, pancreatitis) are less common.',
    svg: T.ct(`
      <ellipse cx="100" cy="110" rx="55" ry="35" fill="#2a2a2a" stroke="#444"/>
      <line x1="60" y1="95" x2="140" y2="95" stroke="${HL}" stroke-width="5" stroke-linecap="round"/>
      <line x1="60" y1="108" x2="140" y2="108" stroke="${HL2}" stroke-width="4" stroke-linecap="round"/>
      <text x="100" y="155" font-size="8.5" fill="#ffd54f" text-anchor="middle">CBD + MPD dilated</text>
      <circle cx="148" cy="101" r="14" fill="${HL3}" opacity="0.7"/>
      <text x="148" y="105" font-size="7" fill="#fff" text-anchor="middle">Mass</text>
    `)
  },
  {
    id: 'whirl_sign',
    name: 'Whirl Sign',
    modality: 'CT', system: 'Abdomen',
    pathology: 'Bowel or omental torsion (midgut volvulus, caecal volvulus, omental torsion)',
    finding: 'Swirling pattern of mesenteric fat and vessels wrapping around a central point, creating a pinwheel or whirlpool appearance on axial CT imaging.',
    mechanism: 'Twisting of the bowel and its mesentery around the mesenteric root causes the mesenteric vessels and fat to wrap in a spiral, producing the whirl appearance.',
    ddx: ['Midgut volvulus', 'Caecal volvulus', 'Sigmoid volvulus', 'Omental torsion', 'Internal hernia with volvulus'],
    cantMiss: ['Midgut volvulus — can cause massive bowel ischaemia; surgical emergency'],
    mimics: 'Normal mesenteric vessels may have a swirling appearance without clinical significance; correlation with clinical signs and bowel dilatation is essential.',
    pearl: 'The whirl sign is the CT hallmark of bowel torsion. In midgut volvulus, look for the classic "corkscrew" appearance of the SMA/SMV with the SMV twisted to the left of the SMA (normally to the right). Any suspicion requires urgent surgical consultation.',
    svg: T.ct(`
      <path d="M100,100 Q120,80 130,100 Q120,120 100,115 Q80,115 72,100 Q82,78 100,80 Q118,82 122,100" fill="none" stroke="${HL}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="6" fill="${HL3}" opacity="0.9"/>
      <text x="100" y="145" font-size="9" fill="#ffd54f" text-anchor="middle">Whirl sign</text>
    `)
  },
  {
    id: 'target_sign',
    name: 'Target Sign (Bull\'s Eye)',
    modality: 'CT', system: 'Abdomen',
    pathology: 'Intussusception; also bowel wall thickening',
    finding: 'Concentric rings of alternating density on axial CT: the outer ring is the receiving (outer) bowel; inner ring is mesenteric fat; innermost ring is the intussusceptum (inner bowel). Resembles a target or bull\'s eye.',
    mechanism: 'In intussusception, a segment of bowel (intussusceptum) telescopes into the adjacent segment (intussuscipiens), with mesenteric fat dragged in between, creating the concentric-ring appearance.',
    ddx: ['Ileocolic intussusception (children — usually idiopathic)', 'Small bowel intussusception (adults — look for lead point)', 'Bowel wall oedema (target sign in ischaemia, Crohn\'s)'],
    cantMiss: ['Adult intussusception — high rate of pathological lead point (tumour, polyp) requires surgical evaluation'],
    mimics: 'Crohn\'s disease, bowel ischaemia, radiation enteritis — all may produce mural thickening with target appearance but no telescoping.',
    pearl: 'In children, ileocolic intussusception is the most common abdominal emergency; US is the primary modality (donut sign on transverse, pseudokidney on longitudinal). In adults, intussusception warrants CT evaluation for a pathological lead point in >50% of cases.',
    svg: T.ct(`
      <circle cx="100" cy="100" r="38" fill="#3a2a2a" stroke="${HL3}" stroke-width="2"/>
      <circle cx="100" cy="100" r="26" fill="${HL}" opacity="0.5" stroke="none"/>
      <circle cx="100" cy="100" r="14" fill="#3a2a2a" stroke="${HL3}" stroke-width="1.5"/>
      <circle cx="100" cy="100" r="6" fill="${HL3}" opacity="0.9"/>
      <text x="100" y="152" font-size="9" fill="#ffd54f" text-anchor="middle">Target / Bull's eye</text>
    `)
  },
  {
    id: 'hyperdense_mca',
    name: 'Hyperdense MCA Sign',
    modality: 'CT', system: 'Neuro',
    pathology: 'Acute MCA territory ischaemic stroke (thrombus)',
    finding: 'Focal hyperdensity of the middle cerebral artery (or its M1 segment/branches) on non-contrast CT, representing acute thrombus within the artery lumen.',
    mechanism: 'Fresh thrombus is hyperdense on CT (haemoglobin >30 g/dL) compared to normal blood (≈35–40 HU) and brain parenchyma. Vessel appears brighter than contralateral MCA.',
    ddx: ['Acute MCA thrombus/embolus', 'Hyperviscosity states (polycythaemia — bilateral)', 'Vascular calcification (older, faint, bilateral)'],
    cantMiss: ['Acute ischaemic stroke within thrombolysis window — time is brain'],
    mimics: 'Bilateral symmetric hyperdensity → polycythaemia or dehydration. Calcified atherosclerosis → more focal, bilateral, incidental.',
    pearl: 'The hyperdense MCA sign has ~100% specificity but only 30–40% sensitivity for MCA thrombus. It predicts large territory infarct and poor outcome with IV-tPA alone — consider mechanical thrombectomy. The "dot sign" refers to hyperdense signal in the insular M2/M3 branches.',
    svg: T.brain(`
      <path d="M58,95 Q72,78 100,72 Q128,78 142,95" fill="none" stroke="${HL3}" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
      <text x="100" y="65" font-size="9" fill="#ef9a9a" text-anchor="middle">Hyperdense MCA</text>
    `)
  },
  {
    id: 'signet_ring',
    name: 'Signet Ring Sign',
    modality: 'CT', system: 'Thorax',
    pathology: 'Bronchiectasis',
    finding: 'On axial CT: the dilated bronchus (ring) is seen adjacent to its accompanying pulmonary artery (dot), with the bronchus larger than the artery. The ring should be ≤ same size as the artery; enlargement = bronchiectasis.',
    mechanism: 'In bronchiectasis, irreversible bronchial dilatation causes the bronchus to become wider than its accompanying pulmonary artery, reversing the normal 0.65–1:1 ratio.',
    ddx: ['Cylindrical bronchiectasis (chronic infection, CF, PCD)', 'Varicose bronchiectasis', 'Saccular/cystic bronchiectasis (severe disease)', 'Allergic bronchopulmonary aspergillosis (ABPA)'],
    cantMiss: [],
    mimics: 'Pulmonary artery aneurysm (artery larger than bronchus), cystic lung disease (no accompanying vessel), pulmonary hypertension (enlarged vessels).',
    pearl: 'A bronchus:artery ratio >1 (bronchus wider than artery) defines bronchiectasis on CT. Normal ratio is 0.65–1.0. The signet ring sign is best seen on 1–1.5 mm thin sections. The "string of beads" sign in varicose bronchiectasis suggests more severe disease.',
    svg: T.ct(`
      <circle cx="95" cy="95" r="22" fill="none" stroke="${HL}" stroke-width="3"/>
      <circle cx="95" cy="95" r="16" fill="#111"/>
      <circle cx="122" cy="95" r="10" fill="${HL3}" opacity="0.8"/>
      <text x="95" y="132" font-size="8" fill="#ffd54f" text-anchor="middle">Bronchus (ring)</text>
      <text x="122" y="115" font-size="8" fill="#ef9a9a" text-anchor="middle">PA (dot)</text>
    `)
  },
  {
    id: 'thumbprinting',
    name: 'Thumbprinting',
    modality: 'XR', system: 'Abdomen',
    pathology: 'Ischaemic colitis (also inflammatory bowel disease, CMV colitis)',
    finding: 'Round, smooth indentations along the haustral folds of the colon on AXR or barium enema, resembling thumbprints pressed into the bowel wall. Represents submucosal oedema/haemorrhage.',
    mechanism: 'Submucosal oedema, haemorrhage, or infiltration causes focal protrusion of the mucosa into the lumen, creating the thumbprint impression. Most commonly seen in ischaemia and IBD.',
    ddx: ['Ischaemic colitis (most common)', 'Crohn\'s disease', 'Ulcerative colitis (transverse colon)', 'Infectious colitis (CMV, C. diff)', 'Radiation colitis'],
    cantMiss: ['Bowel ischaemia — especially in elderly patients with cardiovascular disease or after aortic surgery'],
    mimics: 'Haustra — normal haustral folds but they are regular and symmetric; thumbprinting is asymmetric and nodular.',
    pearl: 'In ischaemic colitis, thumbprinting typically involves the "watershed" zones: splenic flexure (Griffith\'s point) and rectosigmoid junction (Sudeck\'s point). These areas are at the border of SMA and IMA territories and most vulnerable to low-flow states.',
    svg: T.abdo(`
      <path d="M50,90 Q70,88 90,90 Q110,92 130,90 Q150,88 165,90" fill="none" stroke="#333" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="65" cy="90" rx="10" ry="14" fill="${HL}" opacity="0.7"/>
      <ellipse cx="90" cy="90" rx="10" ry="14" fill="${HL}" opacity="0.7"/>
      <ellipse cx="115" cy="90" rx="10" ry="14" fill="${HL}" opacity="0.7"/>
      <ellipse cx="140" cy="90" rx="10" ry="14" fill="${HL}" opacity="0.7"/>
      <text x="107" y="118" font-size="9" fill="#ffd54f" text-anchor="middle">Thumbprinting</text>
    `)
  },

  // ── MSK ────────────────────────────────────────────────────────────────
  {
    id: 'codman_triangle',
    name: 'Codman Triangle',
    modality: 'XR', system: 'MSK',
    pathology: 'Aggressive periosteal reaction (osteosarcoma, Ewing sarcoma, aggressive infection)',
    finding: 'Triangular elevation of the periosteum at the margin of an aggressive bone lesion, where the periosteum is lifted off the cortex but not yet broken through. The triangle represents the reactive new bone formed under the lifted periosteum.',
    mechanism: 'Rapid tumour growth elevates the periosteum faster than new periosteal bone can form. Only at the leading edge (margin) does periosteal bone accumulate, forming the triangle. The centre is broken through by tumour.',
    ddx: ['Osteosarcoma (most common)', 'Ewing sarcoma', 'Aggressive osteomyelitis', 'Aneurysmal bone cyst', 'Metastasis'],
    cantMiss: ['High-grade osteosarcoma — urgent MRI and biopsy required; do not attribute to trauma without pathological confirmation'],
    mimics: 'Subperiosteal haematoma from trauma, periostitis from infection (broader, less acute), stress fracture reaction.',
    pearl: 'The Codman triangle indicates an aggressive process (does NOT indicate benign vs malignant by itself). It is named after Ernest Codman. It is less specific than the sunburst pattern but equally alarming. Must be correlated with age, site, and MRI. Peak incidence of osteosarcoma: 2nd decade.',
    svg: T.bone(`
      <path d="M84,80 L84,110 L102,95 Z" fill="${HL3}" opacity="0.85"/>
      <path d="M116,80 L116,110 L98,95 Z" fill="${HL3}" opacity="0.85"/>
      <rect x="84" y="80" width="32" height="30" fill="${HL}" opacity="0.4"/>
      <text x="100" y="72" font-size="8.5" fill="#ffd54f" text-anchor="middle">Codman triangles</text>
    `)
  },
  {
    id: 'sunburst',
    name: 'Sunburst / Sunray Pattern',
    modality: 'XR', system: 'MSK',
    pathology: 'Osteosarcoma',
    finding: 'Radiating spicules of periosteal new bone extending perpendicular to the cortex, giving the appearance of a sunburst or sunray emanating from the bone surface.',
    mechanism: 'Aggressive tumour elevates periosteum, stimulating formation of spiculated new bone. Tumour growth extends along the spicules, and the periosteum continues to form bone at the periphery, creating radially-oriented spicules.',
    ddx: ['Osteosarcoma (classic)', 'Ewing sarcoma (less commonly)', 'Meningioma (outer table of skull)', 'Aggressive metastasis (prostate, breast)'],
    cantMiss: ['Osteosarcoma — second most common primary bone malignancy; peak incidence 10–20 years old'],
    mimics: 'Sunburst pattern from meningioma (skull), hair-on-end pattern in thalassaemia (marrow expansion, perpendicular trabeculae — different mechanism).',
    pearl: 'In osteosarcoma, the combination of mixed lysis/sclerosis, Codman triangle, and sunburst pattern is classic. MRI is essential for local staging (marrow extent, neurovascular involvement) before biopsy. Never biopsy without MRI planning — may compromise surgical margins.',
    svg: T.bone(`
      <circle cx="100" cy="100" r="22" fill="${HL3}" opacity="0.8"/>
      ${Array.from({length: 12}, (_, i) => {
        const a = (i * 30) * Math.PI / 180;
        const x1 = 100 + 22 * Math.cos(a), y1 = 100 + 22 * Math.sin(a);
        const x2 = 100 + 42 * Math.cos(a), y2 = 100 + 42 * Math.sin(a);
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${HL}" stroke-width="2" opacity="0.8"/>`;
      }).join('')}
      <text x="100" y="158" font-size="9" fill="#ffd54f" text-anchor="middle">Sunburst pattern</text>
    `)
  },
  {
    id: 'onion_skin',
    name: 'Onion Skin Periosteal Reaction',
    modality: 'XR', system: 'MSK',
    pathology: 'Ewing sarcoma',
    finding: 'Multiple concentric layers of periosteal new bone parallel to the cortex, resembling the layers of an onion. Represents interrupted periosteal bone formation during tumour growth.',
    mechanism: 'Intermittent cycles of tumour expansion and periosteal bone formation produce successive layers. Each layer represents a period of periosteal bone formation before the next wave of tumour elevation.',
    ddx: ['Ewing sarcoma (classic)', 'Osteomyelitis (especially in children)', 'Stress fracture (fewer layers)', 'Eosinophilic granuloma'],
    cantMiss: ['Ewing sarcoma — peaks in 1st–2nd decade; often mimics osteomyelitis clinically'],
    mimics: 'Osteomyelitis can be identical clinically and radiographically (fever, elevated WBC, periosteal reaction). Biopsy required if doubt.',
    pearl: 'Ewing sarcoma has a "permeative" lytic pattern (ill-defined, moth-eaten). Location in the diaphysis of long bones or flat bones (ilium, ribs) is characteristic. It is the 2nd most common primary bone malignancy in children. Must exclude osteomyelitis before biopsy.',
    svg: T.bone(`
      ${[0, 6, 12, 18].map((d, i) =>
        `<rect x="${84 - d}" y="${70 - d}" width="${32 + 2*d}" height="${60 + 2*d}" rx="4" fill="none" stroke="${HL}" stroke-width="1.5" opacity="${0.8 - i*0.15}"/>`
      ).join('')}
      <rect x="84" y="70" width="32" height="60" rx="2" fill="${HL3}" opacity="0.5"/>
    `)
  },
  {
    id: 'rugger_jersey',
    name: 'Rugger Jersey Spine',
    modality: 'XR', system: 'MSK',
    pathology: 'Renal osteodystrophy (secondary hyperparathyroidism)',
    finding: 'Dense sclerotic bands at the superior and inferior endplates of vertebral bodies, with a less dense central zone, creating alternating horizontal bands resembling a rugby jersey.',
    mechanism: 'Secondary hyperparathyroidism in CKD stimulates osteoblastic activity at vertebral endplates (due to subchondral bone stress), producing sclerotic bands. The central vertebral body remains less dense.',
    ddx: ['Renal osteodystrophy / CKD (classic)', 'Osteopetrosis (diffusely dense)', 'Paget\'s disease (picture frame vertebra)', 'Fluorosis', 'Lymphoma (ivory vertebra for solitary)'],
    cantMiss: [],
    mimics: 'Paget\'s disease (picture frame — peripheral sclerosis only; bone enlargement). Osteopetrosis (uniform sclerosis, "bone within bone").',
    pearl: 'Rugger jersey spine is seen in chronic renal failure with secondary hyperparathyroidism. Look for other signs of renal osteodystrophy: subperiosteal bone resorption (radial aspect of middle phalanx), "salt and pepper skull," brown tumours, and vascular calcification.',
    svg: T.spine(`
      ${[18, 52, 86, 120, 154].map(y =>
        `<rect x="62" y="${y}" width="76" height="7" rx="1" fill="${HL}" opacity="0.75"/>
         <rect x="62" y="${y+21}" width="76" height="7" rx="1" fill="${HL}" opacity="0.75"/>`
      ).join('')}
    `)
  },
  {
    id: 'h_vertebra',
    name: 'H-Shaped Vertebrae',
    modality: 'XR', system: 'MSK',
    pathology: 'Sickle cell disease',
    finding: 'Central depression of the endplates of multiple vertebral bodies, while the peripheral margins remain normal height, creating an H-shape on the lateral radiograph.',
    mechanism: 'Sickle-cell-related ischaemia causes infarction of the central portion of vertebral endplates (terminal vessels), while the peripheral endplate (supplied by intercostal arteries) is spared.',
    ddx: ['Sickle cell disease (classic)', 'Gaucher disease', 'Thalassaemia (less commonly)', 'Homocystinuria'],
    cantMiss: [],
    mimics: 'Schmorl\'s nodes (central endplate irregularity from disc herniation, but normal height margins). Osteoporosis (generalised biconcave "codfish" vertebra).',
    pearl: 'The central endplate infarction pattern in sickle cell disease produces H-vertebrae (also called "Lincoln Log" vertebrae). Unlike osteoporotic biconcave vertebra, the H-vertebra has a step-like indentation with normal peripheral margins. Usually affects multiple levels simultaneously.',
    svg: T.spine(`
      ${[18, 52, 86, 120, 154].map(y =>
        `<rect x="75" y="${y + 5}" width="50" height="6" rx="1" fill="${HL3}" opacity="0.7"/>
         <rect x="75" y="${y + 17}" width="50" height="6" rx="1" fill="${HL3}" opacity="0.7"/>`
      ).join('')}
    `)
  },
  {
    id: 'erlenmeyer',
    name: 'Erlenmeyer Flask Deformity',
    modality: 'XR', system: 'MSK',
    pathology: 'Gaucher disease; also osteopetrosis, thalassaemia',
    finding: 'Failure of normal metaphyseal modelling producing a flask-shaped (Erlenmeyer flask) appearance of the distal femur and/or proximal tibia — wide, straight distal metaphysis with loss of normal concavity.',
    mechanism: 'In Gaucher disease, glucocerebrosidase deficiency leads to glucocerebroside accumulation in macrophages of the bone marrow, inhibiting normal bone remodelling. The metaphysis fails to taper normally.',
    ddx: ['Gaucher disease (most common)', 'Osteopetrosis (dense, marble bone)', 'Thalassaemia', 'Niemann-Pick disease', 'Lead poisoning'],
    cantMiss: [],
    mimics: 'Normal juvenile bone (incomplete modelling is normal in very young children). Rickets can affect metaphyseal shape but has widened growth plates.',
    pearl: 'Gaucher disease is the most common lysosomal storage disorder. Orthopaedic complications include avascular necrosis (femoral head), pathological fracture, and bone crisis (severe pain). Enzyme replacement therapy is available. Bone marrow MRI is the most sensitive method to assess marrow infiltration.',
    svg: T.bone(`
      <path d="M72,168 L72,120 Q72,100 84,90 L84,22 L116,22 L116,90 Q128,100 128,120 L128,168 Z" fill="${HL2}" opacity="0.5" stroke="${HL2}" stroke-width="1.5"/>
      <text x="100" y="185" font-size="8.5" fill="#64b5f6" text-anchor="middle">Flask deformity</text>
    `)
  },

  // ── Brain / Neuro ──────────────────────────────────────────────────────
  {
    id: 'dawson_fingers',
    name: 'Dawson Fingers',
    modality: 'MRI', system: 'Neuro',
    pathology: 'Multiple sclerosis (periventricular plaques)',
    finding: 'Periventricular white matter lesions that extend radially, perpendicular to the lateral ventricles, along the medullary veins. On sagittal FLAIR or T2, they appear as finger-like projections from the ventricle wall.',
    mechanism: 'MS demyelinating plaques follow the course of medullary veins (which run perpendicular to ventricles). Perivascular inflammation and demyelination produce lesions oriented along these vessels.',
    ddx: ['Multiple sclerosis (classic)', 'NMOSD (area postrema, spinal cord rather than Dawson fingers)', 'ADEM (larger, fluffy lesions, monophasic)', 'CNS lymphoma (periventricular, enhancing)'],
    cantMiss: ['Progressive multifocal leukoencephalopathy (PML) in immunocompromised — check for JC virus'],
    mimics: 'Age-related white matter changes (subcortical, not strictly periventricular or radially oriented). Small vessel ischaemic disease.',
    pearl: "Dawson fingers are best seen on sagittal FLAIR. The McDonald criteria (2017) require DIS (dissemination in space) and DIT (dissemination in time). Periventricular lesions are one of the four typical MS locations (periventricular, juxtacortical, infratentorial, spinal cord). MRI can diagnose MS after a single clinical attack (CIS) if DIS and DIT criteria are met.",
    svg: T.brain(`
      <line x1="82" y1="100" x2="60" y2="80" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="82" y1="96" x2="58" y2="100" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="82" y1="108" x2="62" y2="125" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="118" y1="100" x2="140" y2="80" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="118" y1="96" x2="142" y2="100" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
      <line x1="118" y1="108" x2="138" y2="125" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
    `)
  },
  {
    id: 'dural_tail',
    name: 'Dural Tail Sign',
    modality: 'MRI', system: 'Neuro',
    pathology: 'Meningioma',
    finding: 'A linear or tapering enhancement of the dura adjacent to an extra-axial mass on post-contrast MRI, extending away from the main lesion like a tail. Represents dural enhancement.',
    mechanism: 'The enhancing "tail" represents tumour spread along the dura, reactive dural thickening, or hypervascularity in the adjacent dura — not necessarily true tumour invasion.',
    ddx: ['Meningioma (classic — 60–72% show dural tail)', 'Dural metastasis', 'Lymphoma', 'Chloroma', 'Granulomatous disease (TB, sarcoid)'],
    cantMiss: ['WHO grade II/III meningioma — atypical features (heterogeneity, brain invasion, rapid growth) suggest higher grade'],
    mimics: 'Normal dural enhancement can occur after surgery. Dural metastases may mimic meningioma. Dural sarcoidosis can produce identical appearance.',
    pearl: 'The dural tail sign is NOT specific for meningioma (present in other dural lesions) but is highly suggestive in context. Absence of dural tail does NOT exclude meningioma. Meningiomas are extra-axial (buckling of white matter, CSF cleft, dural attachment) — key to distinguish from intra-axial GBM.',
    svg: T.brain(`
      <ellipse cx="155" cy="85" rx="24" ry="18" fill="${HL}" opacity="0.8"/>
      <path d="M155,103 Q148,115 138,120 Q128,124 118,120" fill="none" stroke="${HL}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <text x="155" y="70" font-size="8.5" fill="#ffd54f" text-anchor="middle">Meningioma</text>
      <text x="128" y="130" font-size="8" fill="#ffd54f" text-anchor="middle">Dural tail</text>
    `)
  },
  {
    id: 'butterfly_glioma',
    name: 'Butterfly Glioma',
    modality: 'MRI', system: 'Neuro',
    pathology: 'Glioblastoma multiforme (GBM) crossing corpus callosum',
    finding: 'A tumour mass that spans the corpus callosum bilaterally, producing a butterfly-shaped appearance on coronal or axial MRI. Typically heterogeneously enhancing with central necrosis.',
    mechanism: 'GBM spreads along white matter tracts, particularly the corpus callosum, which provides a pathway for tumour to infiltrate from one hemisphere to the other (trans-callosal spread).',
    ddx: ['GBM (most common)', 'Primary CNS lymphoma (usually homogeneous, often periventricular)', 'Tumefactive MS (incomplete ring enhancement)', 'Metastasis (bilateral — less likely)', 'Gliomatosis cerebri'],
    cantMiss: ['GBM carries a median survival of 14–16 months despite optimal treatment; early specialist referral essential'],
    mimics: 'CNS lymphoma can have a very similar appearance but tends to be more homogeneously enhancing and in immunocompromised patients may not enhance. PML classically spares the U-fibres.',
    pearl: 'The butterfly configuration virtually guarantees a high-grade glioma (GBM) in adults, as it implies extensive white matter infiltration. Even on surgical resection, trans-callosal extension prevents gross total resection. IDH mutation status (by immunohistochemistry or sequencing) is essential for prognosis and trial eligibility.',
    svg: T.brain(`
      <ellipse cx="76" cy="105" rx="28" ry="20" fill="${HL3}" opacity="0.8"/>
      <ellipse cx="124" cy="105" rx="28" ry="20" fill="${HL3}" opacity="0.8"/>
      <rect x="88" y="100" width="24" height="10" rx="2" fill="${HL3}" opacity="0.9"/>
      <circle cx="76" cy="105" r="10" fill="#1c1c1c" opacity="0.6"/>
      <circle cx="124" cy="105" r="10" fill="#1c1c1c" opacity="0.6"/>
      <text x="100" y="135" font-size="8.5" fill="#ef9a9a" text-anchor="middle">Butterfly glioma (GBM)</text>
    `)
  },
  {
    id: 'lemon_sign',
    name: 'Lemon Sign',
    modality: 'US', system: 'Neuro',
    pathology: 'Chiari II malformation (associated with myelomeningocele)',
    finding: 'Flattening or inward scalloping of the frontal bones of the fetal skull on axial ultrasound, giving the calvarium a lemon shape rather than a normal oval.',
    mechanism: 'Downward displacement of the hindbrain in Chiari II creates pressure changes in the developing skull, causing inward buckling of the immature frontal bones.',
    ddx: ['Chiari II malformation (myelomeningocele)', 'Dolichocephaly (normal variant — elongated but not scalloped)', 'Trisomy 18'],
    cantMiss: ['Myelomeningocele — always look for spina bifida when lemon sign is present'],
    mimics: 'Dolichocephaly — elongated skull but no frontal scalloping. Normal in some positions/transducers.',
    pearl: 'The lemon sign is present in >99% of Chiari II cases at 16–24 weeks gestation. It should always prompt search for the banana sign (curved cerebellum) and neural tube defect. The lemon sign may resolve or become less apparent in the third trimester as the skull ossifies.',
    svg: T.brain(`
      <ellipse cx="100" cy="105" rx="82" ry="75" fill="none" stroke="#2a2a2a" stroke-width="1"/>
      <path d="M18,105 Q25,60 100,30 Q175,60 182,105 Q175,150 100,178 Q25,150 18,105 Z" fill="none" stroke="#2a2a2a" stroke-width="1"/>
      <path d="M24,90 Q18,105 24,120 Q15,105 24,90 Z" fill="${HL2}" opacity="0.7"/>
      <path d="M176,90 Q182,105 176,120 Q185,105 176,90 Z" fill="${HL2}" opacity="0.7"/>
      <text x="100" y="150" font-size="8.5" fill="#64b5f6" text-anchor="middle">Frontal scalloping (lemon)</text>
    `)
  },
  {
    id: 'banana_sign',
    name: 'Banana Sign',
    modality: 'US', system: 'Neuro',
    pathology: 'Chiari II malformation (cerebellar herniation)',
    finding: 'The cerebellum appears curved and banana-shaped on axial fetal ultrasound, rather than the normal dumbbell/figure-8 shape. The normal posterior fossa cisterna magna is obliterated.',
    mechanism: 'Herniation of the cerebellar tonsils and vermis through the foramen magnum into the upper cervical canal (Chiari II) causes the cerebellum to wrap around the brainstem, producing the banana shape.',
    ddx: ['Chiari II with myelomeningocele (virtually always)', 'Severe Chiari I (rare at this age)'],
    cantMiss: ['Myelomeningocele at lumbar or sacral level — careful spinal survey needed'],
    mimics: 'Normal at late gestational ages (cerebellum grows into cisterna magna), Dandy-Walker malformation (large cisterna magna rather than obliterated).',
    pearl: 'The banana sign (cerebellar herniation) and lemon sign (frontal scalloping) together have >99% sensitivity for Chiari II / myelomeningocele on second-trimester ultrasound. A visible cisterna magna virtually excludes open neural tube defect.',
    svg: T.brain(`
      <path d="M60,118 Q70,95 100,88 Q130,85 148,100 Q155,112 148,124 Q130,135 100,130 Q70,128 60,118 Z" fill="${HL2}" opacity="0.7"/>
      <text x="100" y="150" font-size="8.5" fill="#64b5f6" text-anchor="middle">Banana cerebellum</text>
    `)
  },
  {
    id: 'ring_enhancing',
    name: 'Ring-Enhancing Lesion',
    modality: 'MRI', system: 'Neuro',
    pathology: 'Abscess, metastasis, GBM, tumefactive MS (MAGIC DR mnemonic)',
    finding: 'A brain lesion with a rim of peripheral enhancement on post-contrast MRI (T1+C), with a non-enhancing centre. The enhancing ring represents either tumour, inflammatory tissue, or reactive vascular granulation tissue.',
    mechanism: 'The ring enhancement reflects breakdown of the blood-brain barrier at the periphery. In abscess: outer fibrous capsule. In tumour: viable tumour rim. In MS: active demyelination at margin.',
    ddx: ['MAGIC DR: Metastasis, Abscess, Glioblastoma (GBM), Infarct (subacute), Contusion (resolving), Demyelination (tumefactive MS), Radiation necrosis'],
    cantMiss: ['Brain abscess — neurosurgical drainage and antibiotics required urgently'],
    mimics: 'These are all ring-enhancing lesions — context determines diagnosis (age, immune status, number, location, DWI, MRS).',
    pearl: 'DWI is the key discriminator: brain abscess shows restricted diffusion (bright DWI, dark ADC) centrally due to pus; GBM and metastases show free diffusion centrally (necrosis). MR spectroscopy shows elevated succinate/acetate/amino acid peaks in abscess.',
    svg: T.brain(`
      <circle cx="100" cy="100" r="30" fill="none" stroke="${HL3}" stroke-width="6" opacity="0.9"/>
      <circle cx="100" cy="100" r="20" fill="#1c1c1c"/>
      <text x="100" y="145" font-size="9" fill="#ef9a9a" text-anchor="middle">Ring enhancement</text>
      <text x="100" y="155" font-size="7.5" fill="#888" text-anchor="middle">Abscess / Tumour / MS</text>
    `)
  }
];

// ─── State ──────────────────────────────────────────────────────────────────
let currentMod = 'All', currentSys = 'All', currentSearch = '';
let quizQueue = [], quizIdx = 0, quizScore = 0, quizAnswered = false;
let detailModal, quizModal;

// ─── Init ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
  quizModal = new bootstrap.Modal(document.getElementById('quizModal'));
  setupFilters();
  renderSigns();
  renderKappaScale();
});

function setupFilters() {
  document.querySelectorAll('#modalityFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#modalityFilters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMod = btn.dataset.mod;
      renderSigns();
    });
  });
  document.querySelectorAll('#systemFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#systemFilters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSys = btn.dataset.sys;
      renderSigns();
    });
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    currentSearch = e.target.value.toLowerCase();
    renderSigns();
  });
}

function filteredSigns() {
  return SIGNS.filter(s => {
    const modOk = currentMod === 'All' || s.modality === currentMod;
    const sysOk = currentSys === 'All' || s.system === currentSys;
    const q = currentSearch;
    const searchOk = !q || s.name.toLowerCase().includes(q) || s.pathology.toLowerCase().includes(q) ||
                     s.finding.toLowerCase().includes(q) || s.ddx.some(d => d.toLowerCase().includes(q));
    return modOk && sysOk && searchOk;
  });
}

function renderSigns() {
  const signs = filteredSigns();
  const grid = document.getElementById('signsGrid');
  const empty = document.getElementById('emptyState');
  document.getElementById('countDisplay').textContent = signs.length;

  if (!signs.length) {
    grid.innerHTML = '';
    empty.classList.remove('d-none');
    return;
  }
  empty.classList.add('d-none');
  grid.innerHTML = signs.map(s => `
    <div class="col-xl-3 col-lg-4 col-md-6">
      <div class="sign-card h-100" onclick="showSignDetail('${s.id}')">
        <div class="sign-svg-wrap">${s.svg}</div>
        <div class="card-body">
          <div class="d-flex gap-2 mb-2 flex-wrap">
            <span class="modality-badge badge-${s.modality}">${s.modality}</span>
            <span class="system-pill">${s.system}</span>
          </div>
          <div class="fw-bold mb-1" style="font-size:0.95rem">${s.name}</div>
          <div class="text-muted" style="font-size:0.8rem;line-height:1.4">${s.pathology}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function showSignDetail(id) {
  const s = SIGNS.find(x => x.id === id);
  if (!s) return;
  document.getElementById('detailName').textContent = s.name;
  document.getElementById('detailBadges').innerHTML =
    `<span class="modality-badge badge-${s.modality}">${s.modality}</span><span class="system-pill">${s.system}</span>`;
  document.getElementById('detailSvg').innerHTML = s.svg;
  document.getElementById('detailPathology').textContent = s.pathology;
  document.getElementById('detailFinding').textContent = s.finding;
  document.getElementById('detailMechanism').textContent = s.mechanism;
  document.getElementById('detailMimics').textContent = s.mimics;
  document.getElementById('detailPearl').innerHTML = `<strong><i class="bi bi-lightbulb-fill text-warning me-1"></i>Teaching Pearl:</strong> ${s.pearl}`;

  const ddxContainer = document.getElementById('detailDdx');
  ddxContainer.innerHTML = s.ddx.map((d, i) => {
    const isCm = s.cantMiss && s.cantMiss.includes(d);
    return `<div class="ddx-item ${isCm ? 'cant-miss' : ''}">${isCm ? '⚠️ ' : ''}${d}</div>`;
  }).join('') + (s.cantMiss && s.cantMiss.length ? s.cantMiss.map(c =>
    `<div class="ddx-item cant-miss">⚠️ ${c}</div>`
  ).join('') : '');

  detailModal.show();
}

// ─── Quiz ─────────────────────────────────────────────────────────────────
function startQuiz() {
  quizQueue = [...SIGNS].sort(() => Math.random() - 0.5).slice(0, 10);
  quizIdx = 0; quizScore = 0;
  document.getElementById('score-badge').classList.remove('d-none');
  updateScoreDisplay();
  quizModal.show();
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (quizIdx >= quizQueue.length) {
    showQuizComplete();
    return;
  }
  const sign = quizQueue[quizIdx];
  quizAnswered = false;
  document.getElementById('quizProgress').textContent = `${quizIdx + 1} / ${quizQueue.length}`;
  document.getElementById('quizSvg').innerHTML = sign.svg;
  document.getElementById('quizHint').textContent = `Modality: ${sign.modality} | System: ${sign.system}`;
  document.getElementById('nextQuizBtn').classList.add('d-none');
  document.getElementById('quizExplanation').classList.add('d-none');

  // Generate 4 options
  const wrong = SIGNS.filter(s => s.id !== sign.id).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [...wrong, sign].sort(() => Math.random() - 0.5);

  document.getElementById('quizOptions').innerHTML = options.map(opt =>
    `<button class="option-btn" onclick="answerQuiz('${sign.id}', '${opt.id}', this)">${opt.name}<br><small class="opacity-75">${opt.pathology}</small></button>`
  ).join('');
}

function answerQuiz(correctId, selectedId, btn) {
  if (quizAnswered) return;
  quizAnswered = true;
  const correct = SIGNS.find(s => s.id === correctId);

  document.querySelectorAll('.option-btn').forEach(b => {
    b.disabled = true;
    const optId = b.onclick.toString().match(/'([^']+)', this/)?.[1];
  });

  if (selectedId === correctId) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.option-btn').forEach(b => {
      if (b !== btn && b.textContent.startsWith(correct.name)) b.classList.add('correct');
    });
  }

  document.getElementById('quizExplanation').classList.remove('d-none');
  document.getElementById('quizExplanation').innerHTML =
    `<strong>${correct.name}</strong><br><small class="text-muted">${correct.pearl.substring(0, 180)}...</small>`;
  document.getElementById('nextQuizBtn').classList.remove('d-none');
  updateScoreDisplay();
}

function nextQuizQuestion() {
  quizIdx++;
  renderQuizQuestion();
}

function showQuizComplete() {
  const pct = Math.round((quizScore / quizQueue.length) * 100);
  document.getElementById('quizOptions').innerHTML = '';
  document.getElementById('quizSvg').innerHTML = `<div style="text-align:center;color:#fff;padding:20px">
    <div style="font-size:3rem">🎓</div>
    <div style="font-size:1.8rem;font-weight:700">${quizScore}/${quizQueue.length}</div>
    <div style="font-size:1rem;opacity:0.8">${pct}% — ${pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good effort!' : 'Keep studying!'}</div>
  </div>`;
  document.getElementById('quizHint').textContent = 'Quiz complete!';
  document.getElementById('quizExplanation').classList.add('d-none');
  document.getElementById('nextQuizBtn').classList.add('d-none');
}

function updateScoreDisplay() {
  document.getElementById('scoreVal').textContent = quizScore;
  document.getElementById('totalVal').textContent = quizIdx < quizQueue.length ? quizIdx : quizQueue.length;
}

function renderKappaScale() {
  // placeholder function (used by diagaccuracy, not radsigns, but kept for safety)
}
