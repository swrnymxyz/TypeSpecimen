import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ThemeMode, TypographyState } from '../types/typography';
import { generateCssExport, generateTailwindExport } from '../utils/codeExport';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  typography: TypographyState;
  theme: ThemeMode;
  onNotify?: (message: string) => void;
}

type ExportTab = 'css' | 'tailwind';

export function ExportModal({
  open,
  onClose,
  typography,
  theme,
  onNotify,
}: ExportModalProps) {
  const [activeTab, setActiveTab] = useState<ExportTab>('css');
  const [copied, setCopied] = useState(false);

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

  const code =
    activeTab === 'css'
      ? generateCssExport(typography, theme)
      : generateTailwindExport(typography);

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

    onNotify?.(
      activeTab === 'css'
        ? `Copied CSS tokens for ${typography.heading.family} + ${typography.body.family}`
        : `Copied Tailwind config for ${typography.heading.family} + ${typography.body.family}`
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
              {typography.heading.family} + {typography.body.family} · Live synced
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
              CSS Variables &amp; clamp()
            </button>
            <button
              id="tab-export-tailwind"
              type="button"
              role="tab"
              aria-selected={activeTab === 'tailwind'}
              className={`ts-modal-tab${activeTab === 'tailwind' ? ' is-active' : ''}`}
              onClick={() => handleTabChange('tailwind')}
            >
              Tailwind Config / CSS
            </button>
          </div>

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
                <span>Copy to Clipboard</span>
              </>
            )}
          </button>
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
