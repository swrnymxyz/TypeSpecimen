export type ThemeMode = 'light' | 'dark';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type PreviewLayout = 'hero' | 'article' | 'cards';

export type TextTransform = 'none' | 'uppercase' | 'capitalize';

export type FontCategory = 'serif' | 'sans-serif' | 'monospace';

export interface FontOption {
  family: string;
  category: FontCategory;
  weights: number[];
  hasItalic: boolean;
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
  tag: string;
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
