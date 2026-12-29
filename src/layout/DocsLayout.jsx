import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Moon, Sun } from 'lucide-react';
import GrooveLogo from '../components/GrooveLogo';

const gettingStartedItems = [
  { path: '/', label: 'Home' },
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

const navSections = [
  { id: 'getting-started', title: 'Getting Started', items: gettingStartedItems },
  { id: 'foundations', title: 'Design Foundations', items: foundationItems },
  { id: 'components', title: 'Components', items: componentItems },
  { id: 'resources', title: 'Resources', items: resourceItems },
];

const COLLAPSED_KEY = 'groove-nav-collapsed';

const readCollapsed = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(COLLAPSED_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

// Whole path segments only, so /button-group does not also mark /button as current.
const isActive = (pathname, path) => pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

function NavLink({ path, label, active, onClick }) {
  return (
    <Link
      to={path}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center justify-start w-full px-4 py-2.5 rounded-lg transition-colors ${
        active ? 'bg-primary text-white' : 'text-ink-muted hover:bg-surface-muted'
      }`}
    >
      <span className="font-medium">{label}</span>
    </Link>
  );
}

function NavSection({ id, title, items, pathname, collapsed, onToggle, onNavigate }) {
  const listId = `nav-section-${id}`;
  return (
    <div>
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={!collapsed}
        aria-controls={listId}
        className="flex items-center justify-between w-full px-4 py-2 mb-1 rounded-lg text-xs font-semibold text-ink-subtle uppercase tracking-wider hover:text-ink hover:bg-surface-muted transition-colors"
      >
        <span>{title}</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 transition-transform motion-reduce:transition-none ${collapsed ? '-rotate-90' : ''}`}
        />
      </button>
      <div id={listId} hidden={collapsed}>
        {items.map((item) => (
          <NavLink key={item.path} {...item} active={isActive(pathname, item.path)} onClick={onNavigate} />
        ))}
      </div>
    </div>
  );
}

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

  const [collapsed, setCollapsed] = useState(readCollapsed);

  useEffect(() => {
    localStorage.setItem(COLLAPSED_KEY, JSON.stringify(collapsed));
  }, [collapsed]);

  // Arriving on a page opens its section, so the current link is never hidden.
  useEffect(() => {
    const current = navSections.find(({ items }) => items.some((item) => isActive(location.pathname, item.path)));
    if (current) setCollapsed((ids) => ids.filter((id) => id !== current.id));
  }, [location.pathname]);

  const toggleSection = (id) =>
    setCollapsed((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  const closeOnMobile = () => window.innerWidth < 1024 && setIsOpen(false);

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

      {/* Theme toggle - Top right of page, under the mobile overlay */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-20 p-2 bg-surface-raised text-ink rounded-lg shadow-elevation-2 hover:bg-surface-muted transition-colors"
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Sidebar Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-surface-raised border-r border-line flex flex-col z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header with logo + Close Button - stays put while the nav scrolls */}
        <div className="shrink-0 px-6 pt-6 pb-4 border-b border-line">
          <div className="relative">
            <Link to="/" className="block text-center" onClick={closeOnMobile}>
              <GrooveLogo className="w-14 h-14 mx-auto mb-3" />
              <h1 className="text-lg font-bold mb-1 text-ink whitespace-nowrap">Groove Design System</h1>
              <p className="text-sm text-ink-muted">Component Documentation</p>
            </Link>

            {/* Close Button - Top right of panel */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-0 right-0 p-1 text-ink-muted hover:bg-surface-muted rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 pt-4 pb-6">
          <nav aria-label="Documentation" className="space-y-4">
            {navSections.map((section) => (
              <NavSection
                key={section.id}
                {...section}
                pathname={location.pathname}
                collapsed={collapsed.includes(section.id)}
                onToggle={toggleSection}
                onNavigate={closeOnMobile}
              />
            ))}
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
