// ─── WinCC Unified Upgrade Configurator — MLFB Source of Truth ───────────────
// All upgrade outputs are always OSD/Download type regardless of input type.

// ─── ENGINEERING UPGRADES ────────────────────────────────────────────────────
// Engineering upgrades are always direct to V21 in a single step.
// The upgrade MLFB is the same regardless of the origin version.

export const ES_UPGRADES = {
  // Basic ES — exists only from V19
  '6AV2151-0XA02-3LA5': { name: 'WinCC Unified Basic ES V19',   type: 'ES', version: 'V19', upgradeName: 'WinCC Unified Basic ES Upgrade',       upgradeMlfb: '6AV2151-0XA32-5LA5' },
  '6AV2151-0XA02-3AA5': { name: 'WinCC Unified Basic ES V19',   type: 'ES', version: 'V19', upgradeName: 'WinCC Unified Basic ES Upgrade',       upgradeMlfb: '6AV2151-0XA32-5LA5' },
  '6AV2151-0XA02-4LA5': { name: 'WinCC Unified Basic ES V20',   type: 'ES', version: 'V20', upgradeName: 'WinCC Unified Basic ES Upgrade',       upgradeMlfb: '6AV2151-0XA32-5LA5' },
  '6AV2151-0XA02-4AA5': { name: 'WinCC Unified Basic ES V20',   type: 'ES', version: 'V20', upgradeName: 'WinCC Unified Basic ES Upgrade',       upgradeMlfb: '6AV2151-0XA32-5LA5' },

  // Comfort ES
  '6AV2151-0XB01-6LA5': { name: 'WinCC Unified Comfort ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB01-6AA5': { name: 'WinCC Unified Comfort ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB01-7LA5': { name: 'WinCC Unified Comfort ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB01-7AA5': { name: 'WinCC Unified Comfort ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB01-8LA5': { name: 'WinCC Unified Comfort ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB01-8AA5': { name: 'WinCC Unified Comfort ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB02-3LA5': { name: 'WinCC Unified Comfort ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB02-3AA5': { name: 'WinCC Unified Comfort ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB02-4LA5': { name: 'WinCC Unified Comfort ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },
  '6AV2151-0XB02-4AA5': { name: 'WinCC Unified Comfort ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified Comfort ES Upgrade',     upgradeMlfb: '6AV2151-0XB32-5LA5' },

  // PC (10k) ES
  '6AV2153-2FB01-6LA5': { name: 'WinCC Unified PC (10k) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB01-6AA5': { name: 'WinCC Unified PC (10k) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB01-7LA5': { name: 'WinCC Unified PC (10k) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB01-7AA5': { name: 'WinCC Unified PC (10k) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB01-8LA5': { name: 'WinCC Unified PC (10k) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB01-8AA5': { name: 'WinCC Unified PC (10k) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB02-3LA5': { name: 'WinCC Unified PC (10k) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB02-3AA5': { name: 'WinCC Unified PC (10k) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB02-4LA5': { name: 'WinCC Unified PC (10k) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },
  '6AV2153-2FB02-4AA5': { name: 'WinCC Unified PC (10k) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (10k) ES Upgrade',  upgradeMlfb: '6AV2153-2FB32-5LA5' },

  // PC (100k) ES
  '6AV2153-2GB01-6LA5': { name: 'WinCC Unified PC (100k) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB01-6AA5': { name: 'WinCC Unified PC (100k) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB01-7LA5': { name: 'WinCC Unified PC (100k) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB01-7AA5': { name: 'WinCC Unified PC (100k) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB01-8LA5': { name: 'WinCC Unified PC (100k) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB01-8AA5': { name: 'WinCC Unified PC (100k) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB02-3LA5': { name: 'WinCC Unified PC (100k) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB02-3AA5': { name: 'WinCC Unified PC (100k) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB02-4LA5': { name: 'WinCC Unified PC (100k) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },
  '6AV2153-2GB02-4AA5': { name: 'WinCC Unified PC (100k) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (100k) ES Upgrade', upgradeMlfb: '6AV2153-2GB32-5LA5' },

  // PC (max.) ES
  '6AV2153-0XB01-6LA5': { name: 'WinCC Unified PC (max.) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB01-6AA5': { name: 'WinCC Unified PC (max.) ES V16', type: 'ES', version: 'V16', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB01-7LA5': { name: 'WinCC Unified PC (max.) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB01-7AA5': { name: 'WinCC Unified PC (max.) ES V17', type: 'ES', version: 'V17', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB01-8LA5': { name: 'WinCC Unified PC (max.) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB01-8AA5': { name: 'WinCC Unified PC (max.) ES V18', type: 'ES', version: 'V18', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB02-3LA5': { name: 'WinCC Unified PC (max.) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB02-3AA5': { name: 'WinCC Unified PC (max.) ES V19', type: 'ES', version: 'V19', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB02-4LA5': { name: 'WinCC Unified PC (max.) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
  '6AV2153-0XB02-4AA5': { name: 'WinCC Unified PC (max.) ES V20', type: 'ES', version: 'V20', upgradeName: 'WinCC Unified PC (max.) ES Upgrade', upgradeMlfb: '6AV2153-0XB32-5LA5' },
}

// ─── RUNTIME UPGRADES ─────────────────────────────────────────────────────────
// Each entry: { name, type, version, steps: [{label, mlfb}] }

function rtEntry(name, version, steps) {
  return { name, type: 'RT', version, steps }
}

export const RT_UPGRADES = {
  // ── V16 (3 steps: V16→V18→V20→V21) ──────────────────────────────────────
  '6AV2154-3DB01-6LA0': rtEntry('WinCC Unified PC (150) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-3DB31-8LA0', name:'WinCC Unified PC (150) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-3DB32-4LA0', name:'WinCC Unified PC (150) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-3DB01-6AA0': rtEntry('WinCC Unified PC (150) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-3DB31-8LA0', name:'WinCC Unified PC (150) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-3DB32-4LA0', name:'WinCC Unified PC (150) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB01-6LA0': rtEntry('WinCC Unified PC (500) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-1EB31-8LA0', name:'WinCC Unified PC (500) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-1EB32-4LA0', name:'WinCC Unified PC (500) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB01-6AA0': rtEntry('WinCC Unified PC (500) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-1EB31-8LA0', name:'WinCC Unified PC (500) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-1EB32-4LA0', name:'WinCC Unified PC (500) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB01-6LA0': rtEntry('WinCC Unified PC (1k) RT V16',    'V16', [{ label:'V16→V18', mlfb:'6AV2154-2EB31-8LA0', name:'WinCC Unified PC (1k) RT — Upgrade V16→V18' },  { label:'V18→V20', mlfb:'6AV2154-2EB32-4LA0', name:'WinCC Unified PC (1k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB01-6AA0': rtEntry('WinCC Unified PC (1k) RT V16',    'V16', [{ label:'V16→V18', mlfb:'6AV2154-2EB31-8LA0', name:'WinCC Unified PC (1k) RT — Upgrade V16→V18' },  { label:'V18→V20', mlfb:'6AV2154-2EB32-4LA0', name:'WinCC Unified PC (1k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB01-6LA0': rtEntry('WinCC Unified PC (2,5k) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-2MB31-8LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-2MB32-4LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB01-6AA0': rtEntry('WinCC Unified PC (2,5k) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-2MB31-8LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-2MB32-4LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB01-6LA0': rtEntry('WinCC Unified PC (5k) RT V16',    'V16', [{ label:'V16→V18', mlfb:'6AV2154-1FB31-8LA0', name:'WinCC Unified PC (5k) RT — Upgrade V16→V18' },  { label:'V18→V20', mlfb:'6AV2154-1FB32-4LA0', name:'WinCC Unified PC (5k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB01-6AA0': rtEntry('WinCC Unified PC (5k) RT V16',    'V16', [{ label:'V16→V18', mlfb:'6AV2154-1FB31-8LA0', name:'WinCC Unified PC (5k) RT — Upgrade V16→V18' },  { label:'V18→V20', mlfb:'6AV2154-1FB32-4LA0', name:'WinCC Unified PC (5k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB01-6LA0': rtEntry('WinCC Unified PC (10k) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-2FB31-8LA0', name:'WinCC Unified PC (10k) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-2FB32-4LA0', name:'WinCC Unified PC (10k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB01-6AA0': rtEntry('WinCC Unified PC (10k) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-2FB31-8LA0', name:'WinCC Unified PC (10k) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-2FB32-4LA0', name:'WinCC Unified PC (10k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB01-6LA0': rtEntry('WinCC Unified PC (50k) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-1GB31-8LA0', name:'WinCC Unified PC (50k) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-1GB32-4LA0', name:'WinCC Unified PC (50k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB01-6AA0': rtEntry('WinCC Unified PC (50k) RT V16',   'V16', [{ label:'V16→V18', mlfb:'6AV2154-1GB31-8LA0', name:'WinCC Unified PC (50k) RT — Upgrade V16→V18' }, { label:'V18→V20', mlfb:'6AV2154-1GB32-4LA0', name:'WinCC Unified PC (50k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB01-6LA0': rtEntry('WinCC Unified PC (100k) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-2GB31-8LA0', name:'WinCC Unified PC (100k) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-2GB32-4LA0', name:'WinCC Unified PC (100k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB01-6AA0': rtEntry('WinCC Unified PC (100k) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-2GB31-8LA0', name:'WinCC Unified PC (100k) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-2GB32-4LA0', name:'WinCC Unified PC (100k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB01-6LA0': rtEntry('WinCC Unified PC (max.) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-0XB31-8LA0', name:'WinCC Unified PC (max.) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-0XB32-4LA0', name:'WinCC Unified PC (max.) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB01-6AA0': rtEntry('WinCC Unified PC (max.) RT V16',  'V16', [{ label:'V16→V18', mlfb:'6AV2154-0XB31-8LA0', name:'WinCC Unified PC (max.) RT — Upgrade V16→V18' },{ label:'V18→V20', mlfb:'6AV2154-0XB32-4LA0', name:'WinCC Unified PC (max.) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),

  // ── V17 (2 steps: V17→V19→V21) ───────────────────────────────────────────
  '6AV2154-3DB01-7LA0': rtEntry('WinCC Unified PC (150) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-3DB32-3LA0', name:'WinCC Unified PC (150) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V19→V21' }]),
  '6AV2154-3DB01-7AA0': rtEntry('WinCC Unified PC (150) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-3DB32-3LA0', name:'WinCC Unified PC (150) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V19→V21' }]),
  '6AV2154-1EB01-7LA0': rtEntry('WinCC Unified PC (500) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-1EB32-3LA0', name:'WinCC Unified PC (500) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V19→V21' }]),
  '6AV2154-1EB01-7AA0': rtEntry('WinCC Unified PC (500) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-1EB32-3LA0', name:'WinCC Unified PC (500) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V19→V21' }]),
  '6AV2154-2EB01-7LA0': rtEntry('WinCC Unified PC (1k) RT V17',    'V17', [{ label:'V17→V19', mlfb:'6AV2154-2EB32-3LA0', name:'WinCC Unified PC (1k) RT — Upgrade V17→V19' },  { label:'V19→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V19→V21' }]),
  '6AV2154-2EB01-7AA0': rtEntry('WinCC Unified PC (1k) RT V17',    'V17', [{ label:'V17→V19', mlfb:'6AV2154-2EB32-3LA0', name:'WinCC Unified PC (1k) RT — Upgrade V17→V19' },  { label:'V19→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V19→V21' }]),
  '6AV2154-2MB01-7LA0': rtEntry('WinCC Unified PC (2,5k) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-2MB32-3LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V19→V21' }]),
  '6AV2154-2MB01-7AA0': rtEntry('WinCC Unified PC (2,5k) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-2MB32-3LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V19→V21' }]),
  '6AV2154-1FB01-7LA0': rtEntry('WinCC Unified PC (5k) RT V17',    'V17', [{ label:'V17→V19', mlfb:'6AV2154-1FB32-3LA0', name:'WinCC Unified PC (5k) RT — Upgrade V17→V19' },  { label:'V19→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V19→V21' }]),
  '6AV2154-1FB01-7AA0': rtEntry('WinCC Unified PC (5k) RT V17',    'V17', [{ label:'V17→V19', mlfb:'6AV2154-1FB32-3LA0', name:'WinCC Unified PC (5k) RT — Upgrade V17→V19' },  { label:'V19→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V19→V21' }]),
  '6AV2154-2FB01-7LA0': rtEntry('WinCC Unified PC (10k) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-2FB32-3LA0', name:'WinCC Unified PC (10k) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V19→V21' }]),
  '6AV2154-2FB01-7AA0': rtEntry('WinCC Unified PC (10k) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-2FB32-3LA0', name:'WinCC Unified PC (10k) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V19→V21' }]),
  '6AV2154-1GB01-7LA0': rtEntry('WinCC Unified PC (50k) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-1GB32-3LA0', name:'WinCC Unified PC (50k) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V19→V21' }]),
  '6AV2154-1GB01-7AA0': rtEntry('WinCC Unified PC (50k) RT V17',   'V17', [{ label:'V17→V19', mlfb:'6AV2154-1GB32-3LA0', name:'WinCC Unified PC (50k) RT — Upgrade V17→V19' }, { label:'V19→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V19→V21' }]),
  '6AV2154-2GB01-7LA0': rtEntry('WinCC Unified PC (100k) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-2GB32-3LA0', name:'WinCC Unified PC (100k) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V19→V21' }]),
  '6AV2154-2GB01-7AA0': rtEntry('WinCC Unified PC (100k) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-2GB32-3LA0', name:'WinCC Unified PC (100k) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V19→V21' }]),
  '6AV2154-0XB01-7LA0': rtEntry('WinCC Unified PC (max.) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-0XB32-3LA0', name:'WinCC Unified PC (max.) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V19→V21' }]),
  '6AV2154-0XB01-7AA0': rtEntry('WinCC Unified PC (max.) RT V17',  'V17', [{ label:'V17→V19', mlfb:'6AV2154-0XB32-3LA0', name:'WinCC Unified PC (max.) RT — Upgrade V17→V19' },{ label:'V19→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V19→V21' }]),

  // ── V18 (2 steps: V18→V20→V21) ───────────────────────────────────────────
  '6AV2154-3DB01-8LA0': rtEntry('WinCC Unified PC (150) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-3DB32-4LA0', name:'WinCC Unified PC (150) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-3DB01-8AA0': rtEntry('WinCC Unified PC (150) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-3DB32-4LA0', name:'WinCC Unified PC (150) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB01-8LA0': rtEntry('WinCC Unified PC (500) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-1EB32-4LA0', name:'WinCC Unified PC (500) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB01-8AA0': rtEntry('WinCC Unified PC (500) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-1EB32-4LA0', name:'WinCC Unified PC (500) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB01-8LA0': rtEntry('WinCC Unified PC (1k) RT V18',    'V18', [{ label:'V18→V20', mlfb:'6AV2154-2EB32-4LA0', name:'WinCC Unified PC (1k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB01-8AA0': rtEntry('WinCC Unified PC (1k) RT V18',    'V18', [{ label:'V18→V20', mlfb:'6AV2154-2EB32-4LA0', name:'WinCC Unified PC (1k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB01-8LA0': rtEntry('WinCC Unified PC (2,5k) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-2MB32-4LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB01-8AA0': rtEntry('WinCC Unified PC (2,5k) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-2MB32-4LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB01-8LA0': rtEntry('WinCC Unified PC (5k) RT V18',    'V18', [{ label:'V18→V20', mlfb:'6AV2154-1FB32-4LA0', name:'WinCC Unified PC (5k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB01-8AA0': rtEntry('WinCC Unified PC (5k) RT V18',    'V18', [{ label:'V18→V20', mlfb:'6AV2154-1FB32-4LA0', name:'WinCC Unified PC (5k) RT — Upgrade V18→V20' },  { label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB01-8LA0': rtEntry('WinCC Unified PC (10k) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-2FB32-4LA0', name:'WinCC Unified PC (10k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB01-8AA0': rtEntry('WinCC Unified PC (10k) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-2FB32-4LA0', name:'WinCC Unified PC (10k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB01-8LA0': rtEntry('WinCC Unified PC (50k) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-1GB32-4LA0', name:'WinCC Unified PC (50k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB01-8AA0': rtEntry('WinCC Unified PC (50k) RT V18',   'V18', [{ label:'V18→V20', mlfb:'6AV2154-1GB32-4LA0', name:'WinCC Unified PC (50k) RT — Upgrade V18→V20' }, { label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB01-8LA0': rtEntry('WinCC Unified PC (100k) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-2GB32-4LA0', name:'WinCC Unified PC (100k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB01-8AA0': rtEntry('WinCC Unified PC (100k) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-2GB32-4LA0', name:'WinCC Unified PC (100k) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB01-8LA0': rtEntry('WinCC Unified PC (max.) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-0XB32-4LA0', name:'WinCC Unified PC (max.) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB01-8AA0': rtEntry('WinCC Unified PC (max.) RT V18',  'V18', [{ label:'V18→V20', mlfb:'6AV2154-0XB32-4LA0', name:'WinCC Unified PC (max.) RT — Upgrade V18→V20' },{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),

  // ── V19 (1 step: V19→V21) ────────────────────────────────────────────────
  '6AV2154-3DB02-3LA0': rtEntry('WinCC Unified PC (150) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V19→V21' }]),
  '6AV2154-3DB02-3AA0': rtEntry('WinCC Unified PC (150) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V19→V21' }]),
  '6AV2154-1EB02-3LA0': rtEntry('WinCC Unified PC (500) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V19→V21' }]),
  '6AV2154-1EB02-3AA0': rtEntry('WinCC Unified PC (500) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V19→V21' }]),
  '6AV2154-2EB02-3LA0': rtEntry('WinCC Unified PC (1k) RT V19',    'V19', [{ label:'V19→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V19→V21' }]),
  '6AV2154-2EB02-3AA0': rtEntry('WinCC Unified PC (1k) RT V19',    'V19', [{ label:'V19→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V19→V21' }]),
  '6AV2154-2MB02-3LA0': rtEntry('WinCC Unified PC (2,5k) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V19→V21' }]),
  '6AV2154-2MB02-3AA0': rtEntry('WinCC Unified PC (2,5k) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V19→V21' }]),
  '6AV2154-1FB02-3LA0': rtEntry('WinCC Unified PC (5k) RT V19',    'V19', [{ label:'V19→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V19→V21' }]),
  '6AV2154-1FB02-3AA0': rtEntry('WinCC Unified PC (5k) RT V19',    'V19', [{ label:'V19→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V19→V21' }]),
  '6AV2154-2FB02-3LA0': rtEntry('WinCC Unified PC (10k) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V19→V21' }]),
  '6AV2154-2FB02-3AA0': rtEntry('WinCC Unified PC (10k) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V19→V21' }]),
  '6AV2154-1GB02-3LA0': rtEntry('WinCC Unified PC (50k) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V19→V21' }]),
  '6AV2154-1GB02-3AA0': rtEntry('WinCC Unified PC (50k) RT V19',   'V19', [{ label:'V19→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V19→V21' }]),
  '6AV2154-2GB02-3LA0': rtEntry('WinCC Unified PC (100k) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V19→V21' }]),
  '6AV2154-2GB02-3AA0': rtEntry('WinCC Unified PC (100k) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V19→V21' }]),
  '6AV2154-0XB02-3LA0': rtEntry('WinCC Unified PC (max.) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V19→V21' }]),
  '6AV2154-0XB02-3AA0': rtEntry('WinCC Unified PC (max.) RT V19',  'V19', [{ label:'V19→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V19→V21' }]),

  // ── V20 (1 step: V20→V21) ────────────────────────────────────────────────
  '6AV2154-3DB02-4LA0': rtEntry('WinCC Unified PC (150) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-3DB02-4AA0': rtEntry('WinCC Unified PC (150) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-3DB32-5LA0', name:'WinCC Unified PC (150) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB02-4LA0': rtEntry('WinCC Unified PC (500) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-1EB02-4AA0': rtEntry('WinCC Unified PC (500) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-1EB32-5LA0', name:'WinCC Unified PC (500) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB02-4LA0': rtEntry('WinCC Unified PC (1k) RT V20',    'V20', [{ label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2EB02-4AA0': rtEntry('WinCC Unified PC (1k) RT V20',    'V20', [{ label:'V20→V21', mlfb:'6AV2154-2EB32-5LA0', name:'WinCC Unified PC (1k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB02-4LA0': rtEntry('WinCC Unified PC (2,5k) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2MB02-4AA0': rtEntry('WinCC Unified PC (2,5k) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-2MB32-5LA0', name:'WinCC Unified PC (2,5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB02-4LA0': rtEntry('WinCC Unified PC (5k) RT V20',    'V20', [{ label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-1FB02-4AA0': rtEntry('WinCC Unified PC (5k) RT V20',    'V20', [{ label:'V20→V21', mlfb:'6AV2154-1FB32-5LA0', name:'WinCC Unified PC (5k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB02-4LA0': rtEntry('WinCC Unified PC (10k) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-2FB02-4AA0': rtEntry('WinCC Unified PC (10k) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-2FB32-5LA0', name:'WinCC Unified PC (10k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB02-4LA0': rtEntry('WinCC Unified PC (50k) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-1GB02-4AA0': rtEntry('WinCC Unified PC (50k) RT V20',   'V20', [{ label:'V20→V21', mlfb:'6AV2154-1GB32-5LA0', name:'WinCC Unified PC (50k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB02-4LA0': rtEntry('WinCC Unified PC (100k) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-2GB02-4AA0': rtEntry('WinCC Unified PC (100k) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-2GB32-5LA0', name:'WinCC Unified PC (100k) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB02-4LA0': rtEntry('WinCC Unified PC (max.) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),
  '6AV2154-0XB02-4AA0': rtEntry('WinCC Unified PC (max.) RT V20',  'V20', [{ label:'V20→V21', mlfb:'6AV2154-0XB32-5LA0', name:'WinCC Unified PC (max.) RT — Upgrade V20→V21' }]),
}

// ─── LOOKUP FUNCTION ─────────────────────────────────────────────────────────
export function lookupMlfb(mlfb) {
  const key = mlfb.trim().toUpperCase()
  if (ES_UPGRADES[key]) return { ...ES_UPGRADES[key], inputMlfb: key }
  if (RT_UPGRADES[key]) return { ...RT_UPGRADES[key], inputMlfb: key }
  return null
}
