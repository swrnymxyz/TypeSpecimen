import { ChevronDown, ChevronUp, Italic, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { CURATED_PRESETS, DEFAULT_COPY, FONT_CATALOG, FONT_MAP } from '../data/presets';
import type {
  ClampConfig,
  SpecimenCopy,
  TextTransform,
  TypeRoleSettings,
  TypographyState,
} from '../types/typography';
import { computeClampPx, formatClampCss, formatNum } from '../utils/codeExport';

interface ControlSidebarProps {
  open: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activePresetId: string;
  onSelectPreset: (presetId: string) => void;
  typography: TypographyState;
  onUpdateRole: (role: 'heading' | 'body', patch: Partial<TypeRoleSettings>) => void;
  onUpdateClamp: (role: 'heading' | 'body', patch: Partial<ClampConfig>) => void;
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

export function ControlSidebar({
  open,
  mobileOpen,
  onCloseMobile,
  activePresetId,
  onSelectPreset,
  typography,
  onUpdateRole,
  onUpdateClamp,
  copy,
  onUpdateCopy,
  onResetPreset,
  stageWidthPx,
}: ControlSidebarProps) {
  const [activeRole, setActiveRole] = useState<'heading' | 'body'>('heading');
  const [activeClampRole, setActiveClampRole] = useState<'heading' | 'body'>('heading');
  const [copyEditorOpen, setCopyEditorOpen] = useState(false);

  const roleSettings = typography[activeRole];
  const roleFontMeta = FONT_MAP[roleSettings.family];
  const availableWeights = roleFontMeta?.weights ?? [400, 500, 600, 700];

  const clampSettings = typography[activeClampRole].clamp;
  const clampLimits =
    activeClampRole === 'heading'
      ? { min: [1.5, 4.5, 0.05], vw: [2.0, 9.0, 0.1], max: [2.5, 7.5, 0.05] }
      : { min: [0.75, 1.35, 0.025], vw: [0.6, 2.5, 0.05], max: [0.9, 1.75, 0.025] };

  const computedPx = computeClampPx(clampSettings, stageWidthPx);

  const handleFamilyChange = (newFamily: string) => {
    const meta = FONT_MAP[newFamily];
    const weights = meta?.weights ?? [400];
    // Snap weight to nearest supported weight so Google Fonts & browser rendering stay crisp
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
        aria-label="Typography controls"
      >
        <div className="ts-sidebar-mobile-header">
          <span className="ts-section-label">Specimen Controls</span>
          <button
            id="btn-close-mobile-drawer"
            type="button"
            className="ts-icon-btn"
            onClick={onCloseMobile}
            aria-label="Close controls drawer"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="ts-sidebar-scroll">
          {/* 1. Curated Pairings */}
          <section className="ts-sidebar-section" aria-labelledby="label-presets">
            <div className="ts-section-header">
              <span id="label-presets" className="ts-section-label">
                01 / Pairings
              </span>
              <span className="ts-section-meta">{CURATED_PRESETS.length} presets</span>
            </div>

            <div className="ts-preset-list">
              {CURATED_PRESETS.map((preset) => {
                const isActive = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    id={`preset-${preset.id}`}
                    type="button"
                    className={`ts-preset-card${isActive ? ' is-active' : ''}`}
                    onClick={() => onSelectPreset(preset.id)}
                    aria-pressed={isActive}
                  >
                    <div className="ts-preset-info">
                      <span className="ts-preset-name">{preset.name}</span>
                      <span className="ts-preset-tag">{preset.tag}</span>
                    </div>
                    <span
                      className="ts-preset-glyph"
                      style={{
                        fontFamily: `'${preset.heading.family}', serif`,
                        fontStyle: preset.heading.italic ? 'italic' : 'normal',
                      }}
                      aria-hidden="true"
                    >
                      Aa
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Heading & Body Controls */}
          <section className="ts-sidebar-section" aria-labelledby="label-typography">
            <div className="ts-section-header">
              <span id="label-typography" className="ts-section-label">
                02 / Typeface
              </span>
              <span className="ts-section-meta">
                {roleFontMeta?.category ?? 'editorial'}
              </span>
            </div>

            <div className="ts-role-tabs" role="tablist" aria-label="Typography role">
              <button
                id="tab-role-heading"
                type="button"
                role="tab"
                aria-selected={activeRole === 'heading'}
                className={`ts-role-tab${activeRole === 'heading' ? ' is-active' : ''}`}
                onClick={() => setActiveRole('heading')}
              >
                Heading
              </button>
              <button
                id="tab-role-body"
                type="button"
                role="tab"
                aria-selected={activeRole === 'body'}
                className={`ts-role-tab${activeRole === 'body' ? ' is-active' : ''}`}
                onClick={() => setActiveRole('body')}
              >
                Body
              </button>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="select-font-family" className="ts-field-label">
                  Font Family
                </label>
                <span className="ts-field-value">
                  {roleFontMeta?.classification.split(' ')[0]}
                </span>
              </div>
              <select
                id="select-font-family"
                className="ts-select"
                value={roleSettings.family}
                onChange={(e) => handleFamilyChange(e.target.value)}
              >
                {FONT_CATALOG.map((font) => (
                  <option key={font.family} value={font.family}>
                    {font.family} ({font.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="ts-field">
              <div className="ts-field-row">
                <label htmlFor="select-font-weight" className="ts-field-label">
                  Weight &amp; Style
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
                  title={
                    roleFontMeta?.hasItalic
                      ? 'Toggle italic style'
                      : 'Toggle synthetic oblique style'
                  }
                >
                  <Italic size={13} strokeWidth={1.7} />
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
                <span className="ts-field-label">Text Transform</span>
                <span className="ts-field-value">{roleSettings.textTransform}</span>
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
          </section>

          {/* 3. Fluid clamp() Sizing */}
          <section className="ts-sidebar-section" aria-labelledby="label-clamp">
            <div className="ts-section-header">
              <span id="label-clamp" className="ts-section-label">
                03 / Fluid clamp()
              </span>
              <span className="ts-section-meta">rem · vw</span>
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
                Display / H1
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
                  Min Size (rem)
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
                  Preferred Scaler (vw)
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
                  Max Size (rem)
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
                <span>Computed at {Math.round(stageWidthPx)}px</span>
                <strong id="clamp-computed-px">{computedPx.toFixed(1)}px</strong>
              </div>
            </div>
          </section>

          {/* 4. Custom Copy Editor */}
          <section className="ts-sidebar-section" aria-labelledby="label-copy">
            <button
              id="btn-toggle-copy-editor"
              type="button"
              className="ts-copy-toggle"
              onClick={() => setCopyEditorOpen((v) => !v)}
              aria-expanded={copyEditorOpen}
            >
              <span id="label-copy" className="ts-section-label">
                04 / Custom Copy
              </span>
              {copyEditorOpen ? (
                <ChevronUp size={15} strokeWidth={1.5} />
              ) : (
                <ChevronDown size={15} strokeWidth={1.5} />
              )}
            </button>

            {copyEditorOpen && (
              <div className="ts-copy-fields">
                <div>
                  <div className="ts-field-row">
                    <label htmlFor="input-copy-kicker" className="ts-field-label">
                      Kicker / Eyebrow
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
                      Headline Lead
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
                      Italic Accent Word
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
                      Headline Ending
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
                      Body Sample Copy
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
                  Restore default specimen copy
                </button>
              </div>
            )}
          </section>
        </div>

        <div className="ts-sidebar-footer">
          <button
            id="btn-reset-preset"
            type="button"
            className="ts-reset-btn"
            onClick={onResetPreset}
          >
            <RotateCcw size={13} strokeWidth={1.6} />
            <span>Reset Preset Defaults</span>
          </button>
        </div>
      </aside>
    </>
  );
}
