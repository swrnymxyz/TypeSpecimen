import {
  CircleHelp,
  Code2,
  Link2,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from 'lucide-react';
import type { ThemeMode } from '../types/typography';

interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenExport: () => void;
  onOpenGuide: () => void;
  onShareLink: () => void;
  onGoHome: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  sidebarOpen,
  onToggleSidebar,
  onOpenExport,
  onOpenGuide,
  onShareLink,
  onGoHome,
}: TopBarProps) {
  return (
    <header className="ts-topbar" role="banner">
      <div className="ts-topbar-left">
        <button
          id="btn-toggle-sidebar"
          type="button"
          className="ts-icon-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Hide inspector sidebar' : 'Show inspector sidebar'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Hide inspector' : 'Show inspector'}
        >
          {sidebarOpen ? (
            <PanelLeftClose size={17} strokeWidth={1.7} />
          ) : (
            <PanelLeftOpen size={17} strokeWidth={1.7} />
          )}
        </button>

        <button
          id="btn-brand-home"
          type="button"
          className="ts-brand ts-brand-btn"
          onClick={onGoHome}
          title="Back to TypeSpecimen home"
          aria-label="Back to TypeSpecimen home"
        >
          <span className="ts-brand-badge" aria-hidden="true">
            Aa
          </span>
          <span className="ts-brand-wordmark">TypeSpecimen</span>
        </button>
      </div>

      <div className="ts-topbar-right">
        <div className="ts-utility-group" role="group" aria-label="Workspace utilities">
          <button
            id="btn-share-link"
            type="button"
            className="ts-theme-btn"
            onClick={onShareLink}
            aria-label="Copy shareable link to current typography setup"
            title="Copy shareable URL"
          >
            <Link2 size={14} strokeWidth={1.8} />
            <span className="ts-theme-label">Share</span>
          </button>

          <button
            id="btn-open-guide"
            type="button"
            className="ts-icon-btn"
            onClick={onOpenGuide}
            aria-label="How TypeSpecimen works"
            title="How TypeSpecimen works (?)"
          >
            <CircleHelp size={17} strokeWidth={1.7} />
          </button>

          <button
            id="btn-toggle-theme"
            type="button"
            className="ts-theme-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
          >
            {theme === 'light' ? (
              <Moon size={14} strokeWidth={1.7} />
            ) : (
              <Sun size={14} strokeWidth={1.7} />
            )}
            <span className="ts-theme-label">
              {theme === 'light' ? 'Dark' : 'Light'}
            </span>
          </button>
        </div>

        <span className="ts-topbar-divider" aria-hidden="true" />

        <button
          id="btn-open-export"
          type="button"
          className="ts-export-btn"
          onClick={onOpenExport}
        >
          <Code2 size={14} strokeWidth={1.8} />
          <span className="ts-export-label">Export Code</span>
        </button>
      </div>
    </header>
  );
}
