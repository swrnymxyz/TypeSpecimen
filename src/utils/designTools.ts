import { CURATED_PRESETS, FONT_MAP } from '../data/presets';
import type {
  BrandColors,
  ModularScaleId,
  OpenTypeFeatures,
  PreviewLayout,
  ThemeMode,
  TypographyState,
} from '../types/typography';

export interface ModularScaleOption {
  id: ModularScaleId;
  label: string;
  ratio: number | null;
}

export const MODULAR_SCALES: ModularScaleOption[] = [
  { id: 'custom', label: 'Custom (Manual)', ratio: null },
  { id: 'minor-third', label: 'Minor Third · 1.200', ratio: 1.2 },
  { id: 'major-third', label: 'Major Third · 1.250', ratio: 1.25 },
  { id: 'perfect-fourth', label: 'Perfect Fourth · 1.333', ratio: 1.333 },
  { id: 'augmented-fourth', label: 'Augmented Fourth · 1.414', ratio: 1.414 },
  { id: 'golden-ratio', label: 'Golden Ratio · 1.618', ratio: 1.618 },
];

export const DEFAULT_OPENTYPE: OpenTypeFeatures = {
  tnum: false,
  liga: true,
  smcp: false,
  opsz: true,
};

export const DEFAULT_BRAND_COLORS: BrandColors = {
  enabled: false,
  background: '#FFFFFF',
  ink: '#1D1D1F',
  accent: '#0066CC',
};

export interface BrandPalettePreset {
  id: string;
  name: string;
  background: string;
  ink: string;
  accent: string;
}

export const BRAND_PALETTE_PRESETS: BrandPalettePreset[] = [
  {
    id: 'editorial-paper',
    name: 'Warm Paper',
    background: '#FAF8F3',
    ink: '#191816',
    accent: '#B45309',
  },
  {
    id: 'midnight-ink',
    name: 'Midnight',
    background: '#0C1222',
    ink: '#F1F5F9',
    accent: '#38BDF8',
  },
  {
    id: 'forest-studio',
    name: 'Forest',
    background: '#0F241B',
    ink: '#ECFDF5',
    accent: '#34D399',
  },
  {
    id: 'swiss-poster',
    name: 'Swiss Red',
    background: '#FFFFFF',
    ink: '#111111',
    accent: '#D91E2A',
  },
];

// ── Modular Scale Multipliers (relative to Display size) ─────────────────────

export interface ScaleMultipliers {
  display: number;
  h1: number;
  h2: number;
  h3: number;
}

export function getScaleMultipliers(scaleId: ModularScaleId): ScaleMultipliers {
  const option = MODULAR_SCALES.find((m) => m.id === scaleId);
  if (!option || !option.ratio) {
    return { display: 1, h1: 0.82, h2: 0.62, h3: 0.45 };
  }
  const r = option.ratio;
  // Normalize so Display = 1.0, H1 = 1/r, H2 = 1/r^2, H3 = 1/r^3 (clamped sensibly)
  return {
    display: 1,
    h1: Number(Math.max(0.62, Math.min(0.9, 1 / Math.pow(r, 0.72))).toFixed(3)),
    h2: Number(Math.max(0.46, Math.min(0.76, 1 / Math.pow(r, 1.45))).toFixed(3)),
    h3: Number(Math.max(0.36, Math.min(0.64, 1 / Math.pow(r, 2.2))).toFixed(3)),
  };
}

export function computeModularHeadingClamp(
  bodyClamp: { minRem: number; preferredVw: number; maxRem: number },
  ratio: number
) {
  // Display sits ~3.5 modular steps above body on desktop, ~2.5 steps on mobile
  const minFactor = Math.min(3.4, Math.max(1.8, Math.pow(ratio, 2.3)));
  const maxFactor = Math.min(5.2, Math.max(2.6, Math.pow(ratio, 3.6)));
  const minRem = Number(Math.min(4.4, Math.max(1.75, bodyClamp.minRem * minFactor)).toFixed(2));
  const maxRem = Number(Math.min(6.8, Math.max(minRem + 0.6, bodyClamp.maxRem * maxFactor)).toFixed(2));
  const preferredVw = Number(Math.min(8.5, Math.max(3.2, maxRem * 1.12)).toFixed(1));
  return { minRem, preferredVw, maxRem };
}

// ── OpenType CSS Formatting ──────────────────────────────────────────────────

export function buildFontFeatureSettings(features: OpenTypeFeatures): string {
  const tokens: string[] = [
    `"liga" ${features.liga ? 1 : 0}`,
    `"dlig" ${features.liga ? 1 : 0}`,
    `"tnum" ${features.tnum ? 1 : 0}`,
    `"smcp" ${features.smcp ? 1 : 0}`,
  ];
  return tokens.join(', ');
}

// ── WCAG 2.1 Relative Luminance & Contrast Ratio ─────────────────────────────

function hexToRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(cleaned)) return null;
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function channelLuminance(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return 1;
  const lA =
    0.2126 * channelLuminance(rgbA[0]) +
    0.7152 * channelLuminance(rgbA[1]) +
    0.0722 * channelLuminance(rgbA[2]);
  const lB =
    0.2126 * channelLuminance(rgbB[0]) +
    0.7152 * channelLuminance(rgbB[1]) +
    0.0722 * channelLuminance(rgbB[2]);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface WcagGrade {
  ratio: number;
  label: 'AAA' | 'AA' | 'AA Large' | 'Fail';
  pass: boolean;
}

export function gradeContrast(hexBg: string, hexFg: string): WcagGrade {
  const ratio = getContrastRatio(hexBg, hexFg);
  if (ratio >= 7) return { ratio, label: 'AAA', pass: true };
  if (ratio >= 4.5) return { ratio, label: 'AA', pass: true };
  if (ratio >= 3) return { ratio, label: 'AA Large', pass: true };
  return { ratio, label: 'Fail', pass: false };
}

export function getEffectiveSurfaceColors(
  theme: ThemeMode,
  brand: BrandColors
): { background: string; ink: string; accent: string; secondary: string } {
  if (brand.enabled) {
    return {
      background: brand.background,
      ink: brand.ink,
      accent: brand.accent,
      secondary: brand.ink,
    };
  }
  if (theme === 'dark') {
    return {
      background: '#18181B',
      ink: '#F5F5F7',
      accent: '#3898FF',
      secondary: '#B8B8BF',
    };
  }
  return {
    background: '#FFFFFF',
    ink: '#1D1D1F',
    accent: '#0066CC',
    secondary: '#515154',
  };
}

function mixHex(hexA: string, hexB: string, weightA: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const w = Math.max(0, Math.min(1, weightA));
  const r = Math.round(a[0] * w + b[0] * (1 - w));
  const g = Math.round(a[1] * w + b[1] * (1 - w));
  const bl = Math.round(a[2] * w + b[2] * (1 - w));
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

/**
 * Derives a complete set of surface, secondary/tertiary ink, and hairline border
 * CSS variables from custom Brand Colors so dark palettes look crisp in Light mode
 * and light palettes look crisp in Dark mode.
 */
export function buildBrandSurfaceVars(brand: BrandColors): Record<string, string> {
  const inkOnAccent =
    getContrastRatio(brand.accent, '#FFFFFF') >=
    getContrastRatio(brand.accent, '#111113')
      ? '#FFFFFF'
      : '#111113';

  return {
    '--bg-surface': brand.background,
    '--bg-elevated': mixHex(brand.ink, brand.background, 0.06),
    '--bg-subtle': hexToRgba(brand.ink, 0.075),
    '--bg-segment': hexToRgba(brand.ink, 0.11),
    '--bg-hover': hexToRgba(brand.ink, 0.11),
    '--ink-primary': brand.ink,
    '--ink-secondary': mixHex(brand.ink, brand.background, 0.76),
    '--ink-tertiary': mixHex(brand.ink, brand.background, 0.62),
    '--ink-inverse': inkOnAccent,
    '--accent': brand.accent,
    '--accent-hover': mixHex(brand.accent, brand.ink, 0.84),
    '--accent-soft': hexToRgba(brand.accent, 0.15),
    '--accent-ring': hexToRgba(brand.accent, 0.38),
    '--border-hairline': hexToRgba(brand.ink, 0.13),
    '--border-card': hexToRgba(brand.ink, 0.15),
    '--border-strong': hexToRgba(brand.ink, 0.25),
  };
}

// ── Webfont Performance Budget Estimator ─────────────────────────────────────

export interface FontBudgetInfo {
  familiesCount: number;
  stylesCount: number;
  estimatedKb: number;
  rating: 'Fast' | 'Moderate' | 'Heavy';
}

export function estimateFontBudget(
  typography: TypographyState,
  customFontFamilies: string[]
): FontBudgetInfo {
  const uniqueFamilies = Array.from(
    new Set([typography.heading.family, typography.body.family])
  );

  let stylesCount = 0;
  let estimatedKb = 0;

  uniqueFamilies.forEach((family) => {
    const isCustom = customFontFamilies.includes(family);
    const meta = FONT_MAP[family];
    const isHeading = typography.heading.family === family;
    const isBody = typography.body.family === family;

    if (isCustom) {
      stylesCount += 1;
      estimatedKb += 26;
      return;
    }

    // Estimate active styles needed in production (requested weights + italic if used)
    let familyStyles = 0;
    if (isHeading) {
      familyStyles += typography.heading.italic ? 2 : 1;
    }
    if (isBody) {
      familyStyles +=
        isHeading && typography.body.weight === typography.heading.weight
          ? typography.body.italic && !typography.heading.italic
            ? 1
            : 0
          : typography.body.italic
            ? 2
            : 1;
    }
    // Add bold/medium body companion in real apps
    if (isBody && (meta?.weights.length ?? 1) > 1) {
      familyStyles += 1;
    }

    const perStyleKb = meta?.category === 'serif' ? 19 : meta?.category === 'monospace' ? 16 : 15;
    stylesCount += Math.max(1, familyStyles);
    estimatedKb += Math.max(1, familyStyles) * perStyleKb;
  });

  const rating: FontBudgetInfo['rating'] =
    estimatedKb <= 75 ? 'Fast' : estimatedKb <= 125 ? 'Moderate' : 'Heavy';

  return {
    familiesCount: uniqueFamilies.length,
    stylesCount,
    estimatedKb,
    rating,
  };
}

// ── Shareable URL State Encoding / Decoding ──────────────────────────────────

export interface SharedUrlState {
  presetId?: string;
  layout?: PreviewLayout;
  theme?: ThemeMode;
  headingFamily?: string;
  headingWeight?: number;
  headingItalic?: boolean;
  bodyFamily?: string;
  bodyWeight?: number;
  bodyItalic?: boolean;
  scaleId?: ModularScaleId;
  openType?: Partial<OpenTypeFeatures>;
  brandColors?: Partial<BrandColors>;
}

const VALID_LAYOUTS: PreviewLayout[] = [
  'gallery',
  'hero',
  'article',
  'cards',
  'poster',
  'dashboard',
  'compare',
];

export function buildShareUrl(params: {
  presetId: string;
  layout: PreviewLayout;
  theme: ThemeMode;
  typography: TypographyState;
  scaleId: ModularScaleId;
  openType: OpenTypeFeatures;
  brandColors: BrandColors;
}): string {
  const url = new URL(window.location.href);
  const sp = new URLSearchParams();
  sp.set('p', params.presetId);
  sp.set('l', params.layout);
  sp.set('t', params.theme);

  const preset = CURATED_PRESETS.find((item) => item.id === params.presetId);
  if (!preset || preset.heading.family !== params.typography.heading.family) {
    sp.set('hf', params.typography.heading.family);
  }
  if (!preset || preset.heading.weight !== params.typography.heading.weight) {
    sp.set('hw', String(params.typography.heading.weight));
  }
  if (params.typography.heading.italic) {
    sp.set('hi', '1');
  }
  if (!preset || preset.body.family !== params.typography.body.family) {
    sp.set('bf', params.typography.body.family);
  }
  if (!preset || preset.body.weight !== params.typography.body.weight) {
    sp.set('bw', String(params.typography.body.weight));
  }
  if (params.typography.body.italic) {
    sp.set('bi', '1');
  }
  if (params.scaleId !== 'custom') {
    sp.set('sc', params.scaleId);
  }
  const otFlags = [
    params.openType.tnum ? 'tnum' : '',
    !params.openType.liga ? 'noliga' : '',
    params.openType.smcp ? 'smcp' : '',
    !params.openType.opsz ? 'noopsz' : '',
  ].filter(Boolean);
  if (otFlags.length > 0) {
    sp.set('ot', otFlags.join(','));
  }
  if (params.brandColors.enabled) {
    sp.set('bg', params.brandColors.background.replace('#', ''));
    sp.set('ink', params.brandColors.ink.replace('#', ''));
    sp.set('acc', params.brandColors.accent.replace('#', ''));
  }

  url.search = sp.toString();
  return url.toString();
}

export function parseShareUrl(): SharedUrlState | null {
  try {
    const sp = new URLSearchParams(window.location.search);
    if (!sp.has('p') && !sp.has('hf') && !sp.has('l')) return null;

    const result: SharedUrlState = {};
    const p = sp.get('p');
    if (p && CURATED_PRESETS.some((item) => item.id === p)) {
      result.presetId = p;
    }
    const l = sp.get('l') as PreviewLayout | null;
    if (l && VALID_LAYOUTS.includes(l)) {
      result.layout = l;
    }
    const t = sp.get('t');
    if (t === 'light' || t === 'dark') {
      result.theme = t;
    }

    const hf = sp.get('hf');
    if (hf && FONT_MAP[hf]) result.headingFamily = hf;
    const hw = Number(sp.get('hw'));
    if (hw >= 100 && hw <= 900) result.headingWeight = hw;
    if (sp.get('hi') === '1') result.headingItalic = true;

    const bf = sp.get('bf');
    if (bf && FONT_MAP[bf]) result.bodyFamily = bf;
    const bw = Number(sp.get('bw'));
    if (bw >= 100 && bw <= 900) result.bodyWeight = bw;
    if (sp.get('bi') === '1') result.bodyItalic = true;

    const sc = sp.get('sc') as ModularScaleId | null;
    if (sc && MODULAR_SCALES.some((m) => m.id === sc)) {
      result.scaleId = sc;
    }

    const ot = sp.get('ot');
    if (ot) {
      const set = new Set(ot.split(','));
      result.openType = {
        tnum: set.has('tnum'),
        liga: !set.has('noliga'),
        smcp: set.has('smcp'),
        opsz: !set.has('noopsz'),
      };
    }

    const bg = sp.get('bg');
    const ink = sp.get('ink');
    const acc = sp.get('acc');
    if (bg && ink && acc) {
      result.brandColors = {
        enabled: true,
        background: `#${bg}`,
        ink: `#${ink}`,
        accent: `#${acc}`,
      };
    }

    return result;
  } catch {
    return null;
  }
}
