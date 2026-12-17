import { useEffect, useMemo, useRef, useState } from 'react';
import { CloseIcon, CommandIcon } from './Icons';

export function CommandPalette({
  isOpen,
  onClose,
  copy,
  projects,
  onNavigateSection,
  onOpenProject,
  onToggleTheme,
  onToggleLang,
  onCopyLink,
  socialLinks,
  lang,
  theme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navGroup = [
      {
        id: 'nav-home',
        group: copy.commandPalette.groupNav,
        label: 'Hero / Top',
        hint: '#home',
        run: () => onNavigateSection('home'),
      },
      {
        id: 'nav-about',
        group: copy.commandPalette.groupNav,
        label: copy.nav.about,
        hint: '#sobre',
        run: () => onNavigateSection('sobre'),
      },
      {
        id: 'nav-projects',
        group: copy.commandPalette.groupNav,
        label: copy.nav.projects,
        hint: '#projetos',
        run: () => onNavigateSection('projetos'),
      },
      {
        id: 'nav-skills',
        group: copy.commandPalette.groupNav,
        label: copy.nav.skills,
        hint: '#skills',
        run: () => onNavigateSection('skills'),
      },
      {
        id: 'nav-contact',
        group: copy.commandPalette.groupNav,
        label: copy.nav.contact,
        hint: '#contato',
        run: () => onNavigateSection('contato'),
      },
    ];

    const projectGroup = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: copy.commandPalette.groupProjects,
      label: proj.title,
      hint: proj.year,
      run: () => onOpenProject(proj),
    }));

    const prefGroup = [
      {
        id: 'act-theme',
        group: copy.commandPalette.groupActions,
        label:
          theme === 'dark'
            ? lang === 'pt'
              ? 'Mudar para Tema Claro'
              : 'Switch to Light Theme'
            : lang === 'pt'
              ? 'Mudar para Tema Escuro'
              : 'Switch to Dark Theme',
        hint: 'Theme',
        run: onToggleTheme,
      },
      {
        id: 'act-lang',
        group: copy.commandPalette.groupActions,
        label: lang === 'pt' ? 'Switch Language to English' : 'Mudar Idioma para Português',
        hint: lang === 'pt' ? 'EN' : 'PT',
        run: onToggleLang,
      },
      {
        id: 'act-copy-linkedin',
        group: copy.commandPalette.groupActions,
        label: lang === 'pt' ? 'Copiar URL do LinkedIn' : 'Copy LinkedIn URL',
        hint: 'Copy',
        run: () => onCopyLink(socialLinks.linkedin),
      },
      {
        id: 'act-copy-github',
        group: copy.commandPalette.groupActions,
        label: lang === 'pt' ? 'Copiar URL do GitHub' : 'Copy GitHub URL',
        hint: 'Copy',
        run: () => onCopyLink(socialLinks.github),
      },
    ];

    return [...navGroup, ...projectGroup, ...prefGroup];
  }, [
    copy,
    projects,
    onNavigateSection,
    onOpenProject,
    onToggleTheme,
    onToggleLang,
    onCopyLink,
    socialLinks,
    lang,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-palette">
        <div className="cmd-palette__header">
          <span className="cmd-palette__icon">
            <CommandIcon size={16} />
          </span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-palette__input"
            placeholder={copy.commandPalette.placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={copy.projects.modal.close}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="cmd-palette__list" role="listbox">
          {filtered.length === 0 ? (
            <p className="cmd-palette__empty">{copy.commandPalette.empty}</p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-palette__item ${idx === activeIndex ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span className="cmd-palette__item-main">
                  <span className="cmd-palette__group">{item.group}</span>
                  <span className="cmd-palette__label">{item.label}</span>
                </span>
                <kbd className="cmd-palette__hint">{item.hint}</kbd>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
