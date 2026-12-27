import {
  ArrowLeftRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Italic,
  Palette,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import type { ChangeEvent, RefObject } from 'react';
import { useMemo, useRef, useState } from 'react';
import type { SidebarSortMode } from '../App';
import {
  DEFAULT_COPY,
  FONT_CATALOG,
  FONT_MAP,
  PAIRING_CATEGORIES,
} from '../data/presets';
import type {
  BrandColors,
  ClampConfig,
  CustomFontMeta,
  ModularScaleId,
  OpenTypeFeatures,
  PairingCategoryId,
  SpecimenCopy,
  TextTransform,
  ThemeMode,
  TypePreset,
  TypeRoleSettings,
  TypographyState,
} from '../types/typography';
import { computeClampPx, formatClampCss, formatNum } from '../utils/codeExport';
import {
  BRAND_PALETTE_PRESETS,
  estimateFontBudget,
  getEffectiveSurfaceColors,
  gradeContrast,
  MODULAR_SCALES,
} from '../utils/designTools';

interface ControlSidebarProps {
  open: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  filteredPresets: TypePreset[];
  selectedCategory: PairingCategoryId;
  onSelectCategory: (cat: PairingCategoryId) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  sortMode: SidebarSortMode;
  onChangeSortMode: (mode: SidebarSortMode) => void;
  onResetFilters: () => void;
  activePresetId: string;
  savedIds: string[];
  onToggleSave: (presetId: string) => void;
  onSelectPreset: (presetId: string) => void;
  typography: TypographyState;
  onSwapFonts: () => void;
  onUpdateRole: (role: 'heading' | 'body', patch: Partial<TypeRoleSettings>) => void;
  onUpdateClamp: (role: 'heading' | 'body', patch: Partial<ClampConfig>) => void;
  scaleId: ModularScaleId;
  onSelectModularScale: (scaleId: ModularScaleId) => void;
  openType: OpenTypeFeatures;
  onToggleOpenType: (feature: keyof OpenTypeFeatures) => void;
  brandColors: BrandColors;
  onUpdateBrandColors: (patch: Partial<BrandColors>) => void;
  onResetBrandColors: () => void;
  theme: ThemeMode;
  customFonts: CustomFontMeta[];
  onUploadLocalFont: (file: File, targetRole: 'heading' | 'body') => void;
  copy: SpecimenCopy;
  onUpdateCopy: (patch: Partial<SpecimenCopy>) => void;
  onResetPreset: () => void;
  stageWidthPx: number;
}

const TRANSFORMS: { value: TextTransform; label: string }[] = [
  { value: 'none', label: 'Normal' },
  { value: 'uppercase', label: 'UPPER' },
  { value: 'capitalize', label: 'Title' },
];

const OPENTYPE_ITEMS: { key: keyof OpenTypeFeatures; code: string; title: string }[] = [
  { key: 'tnum', code: 'tnum', title: 'Tabular Numerals (aligned numbers for tables & KPIs)' },
  { key: 'liga', code: 'liga', title: 'Standard & Discretionary Ligatures' },
  { key: 'smcp', code: 'smcp', title: 'Small Caps' },
  { key: 'opsz', code: 'opsz', title: 'Optical Sizing (auto)' },
];

export function ControlSidebar({
  open,
  mobileOpen,
  onCloseMobile,
  searchInputRef,
  filteredPresets,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onChangeSearch,
  sortMode,
  onChangeSortMode,
  onResetFilters,
  activePresetId,
  savedIds,
  onToggleSave,
  onSelectPreset,
  typography,
  onSwapFonts,
  onUpdateRole,
  onUpdateClamp,
  scaleId,
  onSelectModularScale,
  openType,
  onToggleOpenType,
  brandColors,
  onUpdateBrandColors,
  onResetBrandColors,
  theme,
  customFonts,
  onUploadLocalFont,
  copy,
  onUpdateCopy,
  onResetPreset,
  stageWidthPx,
}: ControlSidebarProps) {
  const [activeRole, setActiveRole] = useState<'heading' | 'body'>('heading');
  const [activeClampRole, setActiveClampRole] = useState<'heading' | 'body'>('heading');
  const [colorsOpen, setColorsOpen] = useState(false);
  const [copyEditorOpen, setCopyEditorOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const groupedPresets = useMemo(() => {
    const groups: { id: string; label: string; items: TypePreset[] }[] = [];
    for (const cat of PAIRING_CATEGORIES) {
      if (cat.id === 'all' || cat.id === 'saved') continue;
      const items = filteredPresets.filter((p) => p.category === cat.id);
      if (items.length > 0) {
        groups.push({ id: cat.id, label: cat.label, items });
      }
    }
    return groups;
  }, [filteredPresets]);

  const roleSettings = typography[activeRole];
  const roleFontMeta = FONT_MAP[roleSettings.family];
  const availableWeights = roleFontMeta?.weights ?? [300, 400, 500, 600, 700];

  const clampSettings = typography[activeClampRole].clamp;
  const clampLimits =
    activeClampRole === 'heading'
      ? { min: [1.5, 4.5, 0.05], vw: [2.0, 9.0, 0.1], max: [2.5, 7.5, 0.05] }
      : { min: [0.75, 1.35, 0.025], vw: [0.6, 2.5, 0.05], max: [0.9, 1.75, 0.025] };

  const computedPx = computeClampPx(clampSettings, stageWidthPx);

  const budget = useMemo(
    () =>
      estimateFontBudget(
        typography,
        customFonts.map((f) => f.family)
      ),
    [typography, customFonts]
  );

  const surface = getEffectiveSurfaceColors(theme, brandColors);
  const inkGrade = gradeContrast(surface.background, surface.ink);
  const accentGrade = gradeContrast(surface.background, surface.accent);

  const handleFamilyChange = (newFamily: string) => {
    const meta = FONT_MAP[newFamily];
    const weights = meta?.weights ?? [400];
    const nearestWeight = weights.reduce((prev, curr) =>
      Math.abs(curr - roleSettings.weight) < Math.abs(prev - roleSettings.weight)
        ? curr
        : prev
    );
    onUpdateRole(activeRole, {
      family: newFamily,
      weight: nearestWeight,
    });
  };

  const handleFilePicked = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadLocalFont(file, activeRole);
      event.target.value = '';
    }
  };

  const renderPresetCard = (preset: TypePreset) => {
    const isActive = preset.id === activePresetId;
    const isSaved = savedIds.includes(preset.id);
    return (
      <div
        key={preset.id}
        className={`ts-preset-row${isActive ? ' is-active' : ''}`}
      >
        <button
          id={`preset-${preset.id}`}
          type="button"
          className="ts-preset-card"
          onClick={() => onSelectPreset(preset.id)}
          aria-pressed={isActive}
          aria-label={`Preview ${preset.name} (${preset.subtitle}) in Hero`}
          title={`Preview ${preset.name} in Hero`}
        >
          <div className="ts-preset-info">
            <span className="ts-preset-name">{preset.name}</span>
            <span className="ts-preset-tag">{preset.subtitle}</span>
          </div>

          <span
            className="ts-mini-specimen"
            aria-hidden="true"
            title={`Weights ${preset.heading.weight}/${preset.body.weight}`}
          >
            <span
              className="ts-mini-specimen-ag"
              style={{
                fontFamily: `'${preset.heading.family}', serif`,
                fontWeight: preset.heading.weight,
                fontStyle: preset.heading.italic ? 'italic' : 'normal',
              }}
            >
              Ag
            </span>
            <span className="ts-mini-specimen-wt">
              {preset.heading.weight}/{preset.body.weight}
            </span>
          </span>
        </button>

        <button
          type="button"
          className={`ts-preset-save-btn${isSaved ? ' is-saved' : ''}`}
          onClick={() => onToggleSave(preset.id)}
          aria-label={
            isSaved
              ? `Remove ${preset.name} from saved pairings`
              : `Bookmark ${preset.name} pairing`
          }
          aria-pressed={isSaved}
          title={isSaved ? 'Remove bookmark' : 'Bookmark pairing'}
        >
          <Bookmark
            size={13}
            strokeWidth={1.85}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>
    );
  };

  const showGrouped = sortMode === 'grouped' && selectedCategory === 'all';

  return (
    <>
      <div
        className={`ts-sidebar-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        id="control-sidebar"
        className={`ts-sidebar${!open ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}
        aria-label="Typography inspector and pairing library"
      >
        <div className="ts-sidebar-mobile-header">
          <span className="ts-section-label">Inspector</span>
          <button
            id="btn-close-mobile-drawer"
            type="button"
            className="ts-icon-btn"
            onClick={onCloseMobile}
            aria-label="Close inspector"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
        </div>

        <div className="ts-sidebar-scroll">
          {/* 1. Primary Single Location for Search & Style Categories */}
          <section className="ts-sidebar-section" aria-labelledby="label-presets">
            <div className="ts-section-header">
              <span id="label-presets" className="ts-section-label">
                Pairings
              </span>
              <select
                id="select-sort-pairings"
                className="ts-sort-select"
                value={sortMode}
                onChange={(e) =>
                  onChangeSortMode(e.target.value as SidebarSortMode)
                }
                aria-label="Sort or group pairings"
                title="Sort or group pairings"
              >
                <option value="grouped">Grouped</option>
                <option value="alpha">A–Z</option>
                <option value="saved">Saved</option>
              </select>
            </div>

            <div className="ts-search-wrap">
              <Search
                size={14}
                strokeWidth={1.8}
                className="ts-search-icon"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="input-search-pairings"
                type="text"
                className="ts-search-input"
                placeholder="Search style, font, or trend…"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                aria-label="Search font pairings (press slash to focus)"
              />
              {searchQuery ? (
                <button
                  id="btn-clear-search"
                  type="button"
                  className="ts-search-clear"
                  onClick={() => onChangeSearch('')}
                  aria-label="Clear search"
                  title="Clear search"
                >
                  <X size={12} strokeWidth={2} />
                </button>
              ) : (
                <kbd className="ts-search-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div
              className="ts-category-pills"
              role="tablist"
              aria-label="Filter pairings by design style"
            >
              {PAIRING_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`cat-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ts-cat-pill${active ? ' is-active' : ''}`}
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    {cat.shortLabel}
                    {cat.id === 'saved' && savedIds.length > 0
                      ? ` (${savedIds.length})`
                      : ''}
                  </button>
                );
              })}
            </div>

            <div className="ts-preset-browser" aria-label="Filtered font pairings">
              {filteredPresets.length === 0 ? (
                <div className="ts-empty-presets">
                  <p>
                    {selectedCategory === 'saved' || sortMode === 'saved'
                      ? 'No saved pairings yet.'
                      : 'No pairings match current filters.'}
                  </p>
                  <button
                    type="button"
                    className="ts-link-btn"
                    onClick={onResetFilters}
                  >
                    Reset filters
                  </button>
                </div>
              ) : showGrouped ? (
                groupedPresets.map((group) => (
                  <div key={group.id} className="ts-preset-group">
                    <div className="ts-preset-group-header">
                      <span>{group.label}</span>
                      <span>{group.items.length}</span>
                    </div>
                    <div className="ts-preset-list">
                      {group.items.map(renderPresetCard)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="ts-preset-list">
                  {filteredPresets.map(renderPresetCard)}
                </div>
              )}
            </div>
          </section>

          {/* 2. Typography Inspector Dock + Local Font Upload + OpenType + Budget */}
          <section
            className="ts-sidebar-section ts-typography-dock"
            aria-labelledby="label-typography"
          >
            <div className="ts-section-header">
              <span id="label-typography" className="ts-section-label-icon">
                <SlidersHorizontal size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Typography</span>
              </span>
              <button
                id="btn-swap-fonts"
                type="button"
                className="ts-swap-btn"
                onClick={onSwapFonts}
                title="Swap Heading and Body font families"
                aria-label="Swap Heading and Body font families"
              >
                <ArrowLeftRight size={12} strokeWidth={1.8} />
                <span>Swap</span>
              </button>
            </div>

            <div
              className="ts-role-tabs ts-role-dock-tabs"
              role="tablist"
              aria-label="Select typography role to tune"
            >
              <button
                id="tab-role-heading"
                type="button"
                role="tab"
                aria-selected={activeRole === 'heading'}
                className={`ts-role-tab ts-role-dock-btn${activeRole === 'heading' ? ' is-active' : ''}`}
                onClick={() => setActiveRole('heading')}
                title="Edit Heading font, weight, line-height, and tracking"
              >
                <span className="ts-role-dock-title">Heading</span>
                <span className="ts-role-dock-sub">
                  {typography.heading.family}
                </span>
              </button>
              <button
                id="tab-role-body"
                type="button"
                role="tab"
                aria-selected={activeRole === 'body'}
                className={`ts-role-tab ts-role-dock-btn${activeRole === 'body' ? ' is-active' : ''}`}
                onClick={() => setActiveRole('body')}
                title="Edit Body font, weight, line-height, and tracking"
              >
                <span className="ts-role-dock-title">Body</span>
                <span className="ts-role-dock-sub">{typography.body.family}</span>
              </button>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="select-font-family" className="ts-field-label">
                  Font Family
                </label>
                <button
                  id="btn-upload-local-font"
                  type="button"
                  className="ts-upload-inline-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload a local .woff2, .ttf, or .otf font file (runs 100% in browser)"
                >
                  <Upload size={11} strokeWidth={1.9} />
                  <span>Upload font</span>
                </button>
                <input
                  ref={fileInputRef}
                  id="input-upload-font"
                  type="file"
                  accept=".woff2,.woff,.ttf,.otf"
                  className="ts-sr-only"
                  onChange={handleFilePicked}
                />
              </div>

              <select
                id="select-font-family"
                className="ts-select"
                value={roleSettings.family}
                onChange={(e) => handleFamilyChange(e.target.value)}
              >
                {customFonts.length > 0 && (
                  <optgroup label="Custom Uploaded">
                    {customFonts.map((font) => (
                      <option key={font.family} value={font.family}>
                        {font.family} (Local)
                      </option>
                    ))}
                  </optgroup>
                )}
                <optgroup label={`Google Fonts (${FONT_CATALOG.length})`}>
                  {FONT_CATALOG.map((font) => (
                    <option key={font.family} value={font.family}>
                      {font.family}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="select-font-weight" className="ts-field-label">
                  Weight
                </label>
                <span className="ts-field-value">
                  {roleSettings.weight}
                  {roleSettings.italic ? ' Italic' : ''}
                </span>
              </div>
              <div className="ts-control-grid">
                <select
                  id="select-font-weight"
                  className="ts-select"
                  value={roleSettings.weight}
                  onChange={(e) =>
                    onUpdateRole(activeRole, { weight: Number(e.target.value) })
                  }
                >
                  {availableWeights.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
                <button
                  id="btn-toggle-italic"
                  type="button"
                  className={`ts-toggle-pill${roleSettings.italic ? ' is-active' : ''}`}
                  onClick={() =>
                    onUpdateRole(activeRole, { italic: !roleSettings.italic })
                  }
                  aria-pressed={roleSettings.italic}
                  title="Toggle italic style"
                >
                  <Italic size={13} strokeWidth={1.8} />
                  <span>Italic</span>
                </button>
              </div>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="range-line-height" className="ts-field-label">
                  Line Height
                </label>
                <span className="ts-field-value">
                  {formatNum(roleSettings.lineHeight, 2)}
                </span>
              </div>
              <input
                id="range-line-height"
                type="range"
                className="ts-range"
                min={activeRole === 'heading' ? 0.85 : 1.2}
                max={activeRole === 'heading' ? 1.6 : 2.2}
                step={0.02}
                value={roleSettings.lineHeight}
                onChange={(e) =>
                  onUpdateRole(activeRole, { lineHeight: Number(e.target.value) })
                }
              />
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="range-letter-spacing" className="ts-field-label">
                  Letter Spacing
                </label>
                <span className="ts-field-value">
                  {formatNum(roleSettings.letterSpacing, 3)}em
                </span>
              </div>
              <input
                id="range-letter-spacing"
                type="range"
                className="ts-range"
                min={-0.08}
                max={0.2}
                step={0.005}
                value={roleSettings.letterSpacing}
                onChange={(e) =>
                  onUpdateRole(activeRole, { letterSpacing: Number(e.target.value) })
                }
              />
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <span className="ts-field-label">Case</span>
              </div>
              <div className="ts-transform-group" role="group" aria-label="Text transform">
                {TRANSFORMS.map(({ value, label }) => (
                  <button
                    key={value}
                    id={`btn-transform-${value}`}
                    type="button"
                    className={`ts-mini-btn${
                      roleSettings.textTransform === value ? ' is-active' : ''
                    }`}
                    onClick={() => onUpdateRole(activeRole, { textTransform: value })}
                    aria-pressed={roleSettings.textTransform === value}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* OpenType Feature Toggles */}
            <div className="ts-field">
              <div className="ts-field-row">
                <span className="ts-field-label">OpenType Features</span>
              </div>
              <div className="ts-opentype-grid" role="group" aria-label="OpenType features">
                {OPENTYPE_ITEMS.map(({ key, code, title }) => {
                  const active = openType[key];
                  return (
                    <button
                      key={key}
                      id={`btn-ot-${key}`}
                      type="button"
                      className={`ts-ot-btn${active ? ' is-active' : ''}`}
                      onClick={() => onToggleOpenType(key)}
                      aria-pressed={active}
                      title={title}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Webfont Performance Budget Readout */}
            <div id="font-budget-readout" className="ts-budget-bar">
              <span>
                {budget.familiesCount} {budget.familiesCount === 1 ? 'family' : 'families'} ·{' '}
                {budget.stylesCount} styles
              </span>
              <span
                className={`ts-budget-pill is-${budget.rating.toLowerCase()}`}
                title="Estimated WOFF2 webfont payload"
              >
                ~{budget.estimatedKb} KB · {budget.rating}
              </span>
            </div>
          </section>

          {/* 3. Fluid clamp() Scale + Modular Ratio Selector */}
          <section className="ts-sidebar-section" aria-labelledby="label-clamp">
            <div className="ts-section-header">
              <span id="label-clamp" className="ts-section-label">
                Fluid Scale
              </span>
              <span className="ts-section-meta">CSS clamp()</span>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="select-modular-scale" className="ts-field-label">
                  Modular Ratio
                </label>
              </div>
              <select
                id="select-modular-scale"
                className="ts-select"
                value={scaleId}
                onChange={(e) =>
                  onSelectModularScale(e.target.value as ModularScaleId)
                }
              >
                {MODULAR_SCALES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="ts-role-tabs" role="tablist" aria-label="Fluid clamp role">
              <button
                id="tab-clamp-heading"
                type="button"
                role="tab"
                aria-selected={activeClampRole === 'heading'}
                className={`ts-role-tab${activeClampRole === 'heading' ? ' is-active' : ''}`}
                onClick={() => setActiveClampRole('heading')}
              >
                Display
              </button>
              <button
                id="tab-clamp-body"
                type="button"
                role="tab"
                aria-selected={activeClampRole === 'body'}
                className={`ts-role-tab${activeClampRole === 'body' ? ' is-active' : ''}`}
                onClick={() => setActiveClampRole('body')}
              >
                Body
              </button>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="range-clamp-min" className="ts-field-label">
                  Min Size
                </label>
                <span className="ts-field-value">
                  {formatNum(clampSettings.minRem, 3)}rem
                </span>
              </div>
              <input
                id="range-clamp-min"
                type="range"
                className="ts-range"
                min={clampLimits.min[0]}
                max={clampLimits.min[1]}
                step={clampLimits.min[2]}
                value={clampSettings.minRem}
                onChange={(e) =>
                  onUpdateClamp(activeClampRole, { minRem: Number(e.target.value) })
                }
              />
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="range-clamp-vw" className="ts-field-label">
                  Fluid Scaler
                </label>
                <span className="ts-field-value">
                  {formatNum(clampSettings.preferredVw, 2)}vw
                </span>
              </div>
              <input
                id="range-clamp-vw"
                type="range"
                className="ts-range"
                min={clampLimits.vw[0]}
                max={clampLimits.vw[1]}
                step={clampLimits.vw[2]}
                value={clampSettings.preferredVw}
                onChange={(e) =>
                  onUpdateClamp(activeClampRole, { preferredVw: Number(e.target.value) })
                }
              />
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="range-clamp-max" className="ts-field-label">
                  Max Size
                </label>
                <span className="ts-field-value">
                  {formatNum(clampSettings.maxRem, 3)}rem
                </span>
              </div>
              <input
                id="range-clamp-max"
                type="range"
                className="ts-range"
                min={clampLimits.max[0]}
                max={clampLimits.max[1]}
                step={clampLimits.max[2]}
                value={clampSettings.maxRem}
                onChange={(e) =>
                  onUpdateClamp(activeClampRole, { maxRem: Number(e.target.value) })
                }
              />
            </div>

            <div className="ts-clamp-readout" aria-live="polite">
              <div id="clamp-formula-readout" className="ts-clamp-formula">
                {formatClampCss(clampSettings, 'vw')}
              </div>
              <div className="ts-clamp-computed">
                <span>At {Math.round(stageWidthPx)}px</span>
                <strong id="clamp-computed-px">{computedPx.toFixed(1)}px</strong>
              </div>
            </div>
          </section>

          {/* 4. Brand Colors & Live WCAG Contrast Checker */}
          <section className="ts-sidebar-section" aria-labelledby="label-brand-colors">
            <button
              id="btn-toggle-brand-colors"
              type="button"
              className="ts-copy-toggle"
              onClick={() => setColorsOpen((v) => !v)}
              aria-expanded={colorsOpen}
            >
              <span id="label-brand-colors" className="ts-section-label-icon">
                <Palette size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Brand Colors</span>
              </span>
              <span className="ts-wcag-header-right">
                <span
                  id="wcag-header-badge"
                  className={`ts-wcag-pill${inkGrade.pass ? ' is-pass' : ' is-fail'}`}
                >
                  {inkGrade.ratio.toFixed(1)}:1 {inkGrade.label}
                </span>
                {colorsOpen ? (
                  <ChevronUp size={15} strokeWidth={1.7} />
                ) : (
                  <ChevronDown size={15} strokeWidth={1.7} />
                )}
              </span>
            </button>

            {colorsOpen && (
              <div className="ts-colors-panel">
                <div className="ts-palette-presets">
                  {BRAND_PALETTE_PRESETS.map((pal) => (
                    <button
                      key={pal.id}
                      id={`palette-${pal.id}`}
                      type="button"
                      className="ts-palette-chip"
                      onClick={() =>
                        onUpdateBrandColors({
                          enabled: true,
                          background: pal.background,
                          ink: pal.ink,
                          accent: pal.accent,
                        })
                      }
                    >
                      <span
                        className="ts-palette-dot"
                        style={{
                          backgroundColor: pal.background,
                          borderColor: pal.accent,
                        }}
                        aria-hidden="true"
                      />
                      <span>{pal.name}</span>
                    </button>
                  ))}
                </div>

                <div className="ts-color-pickers">
                  <label className="ts-color-row">
                    <span>Surface</span>
                    <div className="ts-color-input-wrap">
                      <code>{surface.background.toUpperCase()}</code>
                      <input
                        id="input-color-bg"
                        type="color"
                        value={surface.background}
                        onChange={(e) =>
                          onUpdateBrandColors({
                            enabled: true,
                            background: e.target.value,
                            ink: surface.ink,
                            accent: surface.accent,
                          })
                        }
                      />
                    </div>
                  </label>

                  <label className="ts-color-row">
                    <span>Text Ink</span>
                    <div className="ts-color-input-wrap">
                      <code>{surface.ink.toUpperCase()}</code>
                      <input
                        id="input-color-ink"
                        type="color"
                        value={surface.ink}
                        onChange={(e) =>
                          onUpdateBrandColors({
                            enabled: true,
                            background: surface.background,
                            ink: e.target.value,
                            accent: surface.accent,
                          })
                        }
                      />
                    </div>
                  </label>

                  <label className="ts-color-row">
                    <span>Accent</span>
                    <div className="ts-color-input-wrap">
                      <code>{surface.accent.toUpperCase()}</code>
                      <input
                        id="input-color-accent"
                        type="color"
                        value={surface.accent}
                        onChange={(e) =>
                          onUpdateBrandColors({
                            enabled: true,
                            background: surface.background,
                            ink: surface.ink,
                            accent: e.target.value,
                          })
                        }
                      />
                    </div>
                  </label>
                </div>

                <div className="ts-wcag-breakdown">
                  <div className="ts-wcag-row">
                    <span>Body Ink Contrast</span>
                    <strong className={inkGrade.pass ? 'is-pass' : 'is-fail'}>
                      {inkGrade.ratio.toFixed(2)}:1 · {inkGrade.label}
                    </strong>
                  </div>
                  <div className="ts-wcag-row">
                    <span>Accent / Link Contrast</span>
                    <strong className={accentGrade.pass ? 'is-pass' : 'is-fail'}>
                      {accentGrade.ratio.toFixed(2)}:1 · {accentGrade.label}
                    </strong>
                  </div>
                </div>

                {brandColors.enabled && (
                  <button
                    id="btn-reset-colors"
                    type="button"
                    className="ts-link-btn"
                    onClick={onResetBrandColors}
                  >
                    Reset to theme colors
                  </button>
                )}
              </div>
            )}
          </section>

          {/* 5. Custom Copy Editor */}
          <section className="ts-sidebar-section" aria-labelledby="label-copy">
            <button
              id="btn-toggle-copy-editor"
              type="button"
              className="ts-copy-toggle"
              onClick={() => setCopyEditorOpen((v) => !v)}
              aria-expanded={copyEditorOpen}
            >
              <span id="label-copy" className="ts-section-label">
                Custom Copy
              </span>
              {copyEditorOpen ? (
                <ChevronUp size={15} strokeWidth={1.7} />
              ) : (
                <ChevronDown size={15} strokeWidth={1.7} />
              )}
            </button>

            {copyEditorOpen && (
              <div className="ts-copy-fields">
                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-kicker" className="ts-field-label">
                      Eyebrow
                    </label>
                  </div>
                  <input
                    id="input-copy-kicker"
                    type="text"
                    className="ts-input"
                    value={copy.kicker}
                    onChange={(e) => onUpdateCopy({ kicker: e.target.value })}
                  />
                </div>

                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-headline" className="ts-field-label">
                      Headline Start
                    </label>
                  </div>
                  <input
                    id="input-copy-headline"
                    type="text"
                    className="ts-input"
                    value={copy.headlineStart}
                    onChange={(e) => onUpdateCopy({ headlineStart: e.target.value })}
                  />
                </div>

                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-accent" className="ts-field-label">
                      Italic Accent
                    </label>
                  </div>
                  <input
                    id="input-copy-accent"
                    type="text"
                    className="ts-input"
                    value={copy.headlineAccent}
                    onChange={(e) => onUpdateCopy({ headlineAccent: e.target.value })}
                  />
                </div>

                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-headline-end" className="ts-field-label">
                      Headline End
                    </label>
                  </div>
                  <input
                    id="input-copy-headline-end"
                    type="text"
                    className="ts-input"
                    value={copy.headlineEnd}
                    onChange={(e) => onUpdateCopy({ headlineEnd: e.target.value })}
                  />
                </div>

                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-body" className="ts-field-label">
                      Body Sample
                    </label>
                  </div>
                  <textarea
                    id="input-copy-body"
                    className="ts-textarea"
                    value={copy.bodyLead}
                    onChange={(e) => onUpdateCopy({ bodyLead: e.target.value })}
                  />
                </div>

                <button
                  id="btn-reset-copy"
                  type="button"
                  className="ts-link-btn"
                  onClick={() => onUpdateCopy(DEFAULT_COPY)}
                >
                  Reset sample text
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Separated Muted Reset Action */}
        <div className="ts-sidebar-footer">
          <button
            id="btn-reset-preset"
            type="button"
            className="ts-reset-btn"
            onClick={onResetPreset}
            title="Restore the active pairing's default weights, spacing, and clamp() scale"
          >
            <RotateCcw size={13} strokeWidth={1.7} />
            <span>Reset Preset Defaults</span>
          </button>
        </div>
      </aside>
    </>
  );
}
