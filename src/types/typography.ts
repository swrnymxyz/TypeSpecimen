export type ThemeMode = 'light' | 'dark';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type PreviewLayout =
  | 'gallery'
  | 'hero'
  | 'article'
  | 'cards'
  | 'poster'
  | 'dashboard'
  | 'compare';

export type TextTransform = 'none' | 'uppercase' | 'capitalize';

export type FontCategory = 'serif' | 'sans-serif' | 'monospace';

export type PairingCategoryId =
  | 'all'
  | 'saved'
  | 'ui-product'
  | 'editorial'
  | 'swiss'
  | 'tech'
  | 'poster'
  | 'brand'
  | 'publishing';

export type PairingStructure =
  | 'all'
  | 'serif-sans'
  | 'sans-sans'
  | 'sans-serif'
  | 'display'
  | 'mono';

export type ModularScaleId =
  | 'custom'
  | 'minor-third'
  | 'major-third'
  | 'perfect-fourth'
  | 'augmented-fourth'
  | 'golden-ratio';

export interface OpenTypeFeatures {
  tnum: boolean; // Tabular numerals
  liga: boolean; // Standard & discretionary ligatures
  smcp: boolean; // Small caps
  opsz: boolean; // Optical sizing
}

export interface BrandColors {
  enabled: boolean;
  background: string;
  ink: string;
  accent: string;
}

export interface CustomFontMeta {
  family: string;
  fileName: string;
  format: string;
}

export interface PairingCategoryMeta {
  id: PairingCategoryId;
  label: string;
  shortLabel: string;
}

export interface FontOption {
  family: string;
  category: FontCategory;
  weights: number[];
  hasItalic: boolean;
  italicWeights?: number[];
  classification: string;
}

export interface ClampConfig {
  minRem: number;
  preferredVw: number;
  maxRem: number;
}

export interface TypeRoleSettings {
  family: string;
  weight: number;
  italic: boolean;
  lineHeight: number;
  letterSpacing: number; // in em
  textTransform: TextTransform;
  clamp: ClampConfig;
}

export interface TypographyState {
  heading: TypeRoleSettings;
  body: TypeRoleSettings;
}

export interface TypePreset {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<PairingCategoryId, 'all' | 'saved'>;
  structure: Exclude<PairingStructure, 'all'>;
  useCase: string;
  sampleTitle: string;
  sampleBody: string;
  heading: TypeRoleSettings;
  body: TypeRoleSettings;
}

export interface SpecimenCopy {
  kicker: string;
  headlineStart: string;
  headlineAccent: string;
  headlineEnd: string;
  subhead: string;
  bodyLead: string;
  bodySecond: string;
}
