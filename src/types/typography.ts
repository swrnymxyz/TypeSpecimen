export type ThemeMode = 'light' | 'dark';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type PreviewLayout = 'hero' | 'article' | 'cards';

export type TextTransform = 'none' | 'uppercase' | 'capitalize';

export type FontCategory = 'serif' | 'sans-serif' | 'monospace';

export type PairingCategoryId =
  | 'all'
  | 'ui-product'
  | 'editorial'
  | 'swiss'
  | 'tech'
  | 'poster'
  | 'brand'
  | 'publishing';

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
  category: Exclude<PairingCategoryId, 'all'>;
  useCase: string;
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
