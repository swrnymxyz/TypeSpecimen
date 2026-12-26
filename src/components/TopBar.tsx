import {
  Code2,
  Monitor,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
  Sun,
  Tablet,
} from 'lucide-react';
import type { ThemeMode, ViewportMode } from '../types/typography';

interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  viewport: ViewportMode;
  onChangeViewport: (viewport: ViewportMode) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenExport: () => void;
}

const VIEWPORTS: { id: ViewportMode; label: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
];

export function TopBar({
  theme,
  onToggleTheme,
  viewport,
  onChangeViewport,
  sidebarOpen,
  onToggleSidebar,
  onOpenExport,
}: TopBarProps) {
  return (
    <header className="ts-topbar" role="banner">
      <div className="ts-topbar-left">
        <button
          id="btn-toggle-sidebar"
          type="button"
          className="ts-icon-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Collapse controls sidebar' : 'Expand controls sidebar'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Hide controls' : 'Show controls'}
        >
          {sidebarOpen ? (
            <PanelLeftClose size={16} strokeWidth={1.5} />
          ) : (
            <PanelLeftOpen size={16} strokeWidth={1.5} />
          )}
        </button>

        <div className="ts-brand">
          <span className="ts-brand-mark" aria-hidden="true">
            Ag
          </span>
          <span className="ts-brand-wordmark">TypeSpecimen</span>
          <span className="ts-brand-index">ED. 01</span>
        </div>
      </div>

      <div className="ts-topbar-center">
        <div
          className="ts-segmented"
          role="group"
          aria-label="Preview viewport width simulator"
        >
          {VIEWPORTS.map(({ id, label, icon: Icon }) => {
            const active = viewport === id;
            return (
              <button
                key={id}
                id={`btn-viewport-${id}`}
                type="button"
                className={`ts-segmented-btn${active ? ' is-active' : ''}`}
                onClick={() => onChangeViewport(id)}
                aria-pressed={active}
              >
                <Icon size={14} strokeWidth={1.5} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="ts-topbar-right">
        <button
          id="btn-toggle-theme"
          type="button"
          className="ts-theme-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'Obsidian dark' : 'Paper light'} theme`}
        >
          {theme === 'light' ? (
            <Moon size={14} strokeWidth={1.5} />
          ) : (
            <Sun size={14} strokeWidth={1.5} />
          )}
          <span className="ts-theme-label">
            {theme === 'light' ? 'Obsidian' : 'Paper'}
          </span>
        </button>

        <button
          id="btn-open-export"
          type="button"
          className="ts-export-btn"
          onClick={onOpenExport}
        >
          <Code2 size={14} strokeWidth={1.6} />
          <span className="ts-export-label">Export Code</span>
        </button>
      </div>
    </header>
  );
}
