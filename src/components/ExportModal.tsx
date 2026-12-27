import { Check, Copy, ImageDown, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  BrandColors,
  CustomFontMeta,
  ModularScaleId,
  OpenTypeFeatures,
  ThemeMode,
  TypographyState,
} from '../types/typography';
import {
  generateCssExport,
  generateDesignTokensJson,
  generateTailwindExport,
} from '../utils/codeExport';
import { estimateFontBudget } from '../utils/designTools';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  typography: TypographyState;
  theme: ThemeMode;
  scaleId: ModularScaleId;
  openType: OpenTypeFeatures;
  brandColors: BrandColors;
  customFonts: CustomFontMeta[];
  onDownloadPng: () => void;
  onNotify?: (message: string) => void;
}

type ExportTab = 'css' | 'tailwind' | 'tokens';

export function ExportModal({
  open,
  onClose,
  typography,
  theme,
  scaleId,
  openType,
  brandColors,
  customFonts,
  onDownloadPng,
  onNotify,
}: ExportModalProps) {
  const [activeTab, setActiveTab] = useState<ExportTab>('css');
  const [copied, setCopied] = useState(false);

  const budget = useMemo(
    () =>
      estimateFontBudget(
        typography,
        customFonts.map((f) => f.family)
      ),
    [typography, customFonts]
  );

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCopied(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  const handleTabChange = (tab: ExportTab) => {
    setActiveTab(tab);
    setCopied(false);
  };

  const exportOpts = { scaleId, openType, brandColors, customFonts };
  const code =
    activeTab === 'css'
      ? generateCssExport(typography, theme, exportOpts)
      : activeTab === 'tailwind'
        ? generateTailwindExport(typography, exportOpts)
        : generateDesignTokensJson(typography, theme, exportOpts);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    const label =
      activeTab === 'css'
        ? 'CSS tokens'
        : activeTab === 'tailwind'
          ? 'Tailwind config'
          : 'Design Tokens JSON';
    onNotify?.(
      `Copied ${label} for ${typography.heading.family} + ${typography.body.family}`
    );

    window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <div
      id="export-modal-backdrop"
      className="ts-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="ts-modal">
        <div className="ts-modal-header">
          <div>
            <h2 id="export-modal-title" className="ts-modal-title">
              Export Typography System
            </h2>
            <div className="ts-modal-subtitle">
              {typography.heading.family} + {typography.body.family} ·{' '}
              {budget.familiesCount} {budget.familiesCount === 1 ? 'family' : 'families'} · ~{budget.estimatedKb} KB WOFF2 ({budget.rating})
            </div>
          </div>

          <button
            id="btn-close-export"
            type="button"
            className="ts-icon-btn"
            onClick={handleClose}
            aria-label="Close export modal"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="ts-modal-toolbar">
          <div className="ts-modal-tabs" role="tablist" aria-label="Export format">
            <button
              id="tab-export-css"
              type="button"
              role="tab"
              aria-selected={activeTab === 'css'}
              className={`ts-modal-tab${activeTab === 'css' ? ' is-active' : ''}`}
              onClick={() => handleTabChange('css')}
            >
              CSS &amp; clamp()
            </button>
            <button
              id="tab-export-tailwind"
              type="button"
              role="tab"
              aria-selected={activeTab === 'tailwind'}
              className={`ts-modal-tab${activeTab === 'tailwind' ? ' is-active' : ''}`}
              onClick={() => handleTabChange('tailwind')}
            >
              Tailwind
            </button>
            <button
              id="tab-export-tokens"
              type="button"
              role="tab"
              aria-selected={activeTab === 'tokens'}
              className={`ts-modal-tab${activeTab === 'tokens' ? ' is-active' : ''}`}
              onClick={() => handleTabChange('tokens')}
            >
              Tokens JSON
            </button>
          </div>

          <div className="ts-modal-actions">
            <button
              id="btn-download-png"
              type="button"
              className="ts-png-btn"
              onClick={onDownloadPng}
              title="Download a 2x Retina PNG specimen sheet for brand decks"
            >
              <ImageDown size={14} strokeWidth={1.7} />
              <span>Download PNG</span>
            </button>

            <button
              id="btn-copy-code"
              type="button"
              className="ts-copy-btn"
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.8} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.5} />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="ts-code-wrap">
          <pre id="export-code-output" className="ts-code-block">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
