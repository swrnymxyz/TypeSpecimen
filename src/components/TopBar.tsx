import {
  CircleHelp,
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
  onOpenGuide: () => void;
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
  onOpenGuide,
}: TopBarProps) {
  return (
    <header className="ts-topbar" role="banner">
      <div className="ts-topbar-left">
        <button
          id="btn-toggle-sidebar"
          type="button"
          className="ts-icon-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Hide inspector' : 'Show inspector'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Hide inspector' : 'Show inspector'}
        >
          {sidebarOpen ? (
            <PanelLeftClose size={17} strokeWidth={1.7} />
          ) : (
            <PanelLeftOpen size={17} strokeWidth={1.7} />
          )}
        </button>

        <div className="ts-brand">
          <span className="ts-brand-badge" aria-hidden="true">
            Aa
          </span>
          <span className="ts-brand-wordmark">TypeSpecimen</span>
        </div>
      </div>

      <div className="ts-topbar-center">
        <div
          className="ts-segmented"
          role="group"
          aria-label="Preview viewport width"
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
                <Icon size={14} strokeWidth={1.7} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="ts-topbar-right">
        <button
          id="btn-open-guide"
          type="button"
          className="ts-icon-btn"
          onClick={onOpenGuide}
          aria-label="How TypeSpecimen works"
          title="How TypeSpecimen works"
        >
          <CircleHelp size={17} strokeWidth={1.7} />
        </button>

        <button
          id="btn-toggle-theme"
          type="button"
          className="ts-theme-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} appearance`}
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
