import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import GrooveLogo from '../components/GrooveLogo';

const gettingStartedItems = [
  { path: '/overview', label: 'Overview' },
  { path: '/installation', label: 'Installation' },
  { path: '/theming', label: 'Theming' },
];

const foundationItems = [
  { path: '/color-tokens', label: 'Color Tokens' },
  { path: '/color-usage', label: 'Color Usage' },
  { path: '/typography', label: 'Typography' },
  { path: '/iconography', label: 'Iconography' },
  { path: '/spacing', label: 'Spacing' },
  { path: '/sizing', label: 'Sizing' },
  { path: '/layout', label: 'Layout' },
  { path: '/elevation', label: 'Elevation' },
  { path: '/radius', label: 'Radius' },
  { path: '/motion', label: 'Motion' },
  { path: '/layering', label: 'Layering' },
  { path: '/accessibility', label: 'Accessibility' },
];

const componentItems = [
  { path: '/accordion', label: 'Accordion' },
  { path: '/alert', label: 'Alert' },
  { path: '/app-shell', label: 'App Shell' },
  { path: '/avatar', label: 'Avatar' },
  { path: '/badge', label: 'Badge' },
  { path: '/banner', label: 'Banner' },
  { path: '/breadcrumbs', label: 'Breadcrumbs' },
  { path: '/button', label: 'Button' },
  { path: '/button-group', label: 'Button Group' },
  { path: '/card', label: 'Card' },
  { path: '/checkbox', label: 'Checkbox' },
  { path: '/chip', label: 'Chip' },
  { path: '/combobox', label: 'Combobox' },
  { path: '/command-palette', label: 'Command Palette' },
  { path: '/data-table', label: 'Data Table' },
  { path: '/date-picker', label: 'Date Picker' },
  { path: '/divider', label: 'Divider' },
  { path: '/drawer', label: 'Drawer' },
  { path: '/empty-state', label: 'Empty State' },
  { path: '/field', label: 'Field' },
  { path: '/file-upload', label: 'File Upload' },
  { path: '/icon-button', label: 'Icon Button' },
  { path: '/link', label: 'Link' },
  { path: '/list', label: 'List' },
  { path: '/menu', label: 'Menu' },
  { path: '/modal', label: 'Modal' },
  { path: '/multi-select', label: 'Multi-Select' },
  { path: '/number-input', label: 'Number Input' },
  { path: '/pagination', label: 'Pagination' },
  { path: '/popover', label: 'Popover' },
  { path: '/progress', label: 'Progress' },
  { path: '/radio', label: 'Radio' },
  { path: '/segmented-control', label: 'Segmented Control' },
  { path: '/select', label: 'Select' },
  { path: '/skeleton', label: 'Skeleton' },
  { path: '/slider', label: 'Slider' },
  { path: '/spinner', label: 'Spinner' },
  { path: '/stat-card', label: 'Stat Card' },
  { path: '/stepper', label: 'Stepper' },
  { path: '/tabs', label: 'Tabs' },
  { path: '/text-input', label: 'Text Input' },
  { path: '/textarea', label: 'Textarea' },
  { path: '/toast', label: 'Toast' },
  { path: '/toggle', label: 'Toggle' },
  { path: '/tooltip', label: 'Tooltip' },
];

const resourceItems = [
  { path: '/status', label: 'Component Status' },
  { path: '/contributing', label: 'Contributing' },
  { path: '/changelog', label: 'Changelog' },
];

export default function DocsLayout({ children }) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [theme, setTheme] = useState(
    () => (typeof localStorage !== 'undefined' && localStorage.getItem('groove-theme')) || 'light'
  );

  // Reflect the chosen theme on <html> and persist it.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('groove-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  // The full-screen app view has no site sidebar, so it asks this layout to switch the theme.
  useEffect(() => {
    window.addEventListener('groove:toggle-theme', toggleTheme);
    return () => window.removeEventListener('groove:toggle-theme', toggleTheme);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const closeOnMobile = () => window.innerWidth < 1024 && setIsOpen(false);

  const NavLink = ({ path, label }) => (
    <Link
      to={path}
      onClick={closeOnMobile}
      className={`flex items-center justify-start w-full px-4 py-2.5 rounded-lg transition-colors ${
        isActive(path) ? 'bg-primary text-white' : 'text-ink-muted hover:bg-surface-muted'
      }`}
    >
      <span className="font-medium">{label}</span>
    </Link>
  );

  const NavSection = ({ title, items }) => (
    <div>
      <div className="text-xs font-semibold text-ink-subtle uppercase tracking-wider mb-2 px-4">
        {title}
      </div>
      {items.map((item) => (
        <NavLink key={item.path} path={item.path} label={item.label} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* Hamburger Button - Shows when sidebar is closed */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 p-2 bg-surface-raised text-ink rounded-lg shadow-elevation-2 hover:bg-surface-muted transition-colors"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      )}

      {/* Sidebar Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-surface-raised border-r border-line overflow-y-auto z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Header with theme toggle + Close Button */}
          <div className="relative mb-8">
            <Link to="/" className="block text-center" onClick={closeOnMobile}>
              <GrooveLogo className="w-14 h-14 mx-auto mb-3" />
              <h1 className="text-lg font-bold mb-1 text-ink whitespace-nowrap">Groove Design System</h1>
              <p className="text-sm text-ink-muted">Component Documentation</p>
            </Link>

            <div className="absolute top-0 right-0 flex items-center gap-1">
              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-1.5 text-ink-muted hover:text-ink hover:bg-surface-muted rounded-lg transition-colors"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Close Button - Top right of panel */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-ink-muted hover:bg-surface-muted rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <nav className="space-y-6">
            <div>
              <div className="text-xs font-semibold text-ink-subtle uppercase tracking-wider mb-2 px-4">
                Getting Started
              </div>
              <NavLink path="/" label="Home" />
              {gettingStartedItems.map((item) => (
                <NavLink key={item.path} path={item.path} label={item.label} />
              ))}
            </div>

            <NavSection title="Design Foundations" items={foundationItems} />
            <NavSection title="Components" items={componentItems} />
            <NavSection title="Resources" items={resourceItems} />
          </nav>

          <div className="mt-8 pt-8 border-t border-line space-y-3">
            <a
              href="https://github.com/RobMohan/groove-design-system"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink px-4 transition-colors"
            >
              <span>GitHub</span>
              <span>→</span>
            </a>
            <a
              href="https://www.figma.com/design/lfrGFBYB7xPSgFfNqOWKpA?node-id=14-266"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink px-4 transition-colors"
            >
              <span>Figma file</span>
              <span>→</span>
            </a>
            <a
              href="https://www.linkedin.com/in/robmohan/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink px-4 transition-colors"
            >
              <span>LinkedIn</span>
              <span>→</span>
            </a>
            <a
              href="mailto:rob@robertmohandesign.com"
              className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink px-4 transition-colors"
            >
              <span>Email</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`transition-all duration-300 ${isOpen ? 'ml-64' : 'ml-0'}`}>
        {children}
      </div>
    </div>
  );
}
