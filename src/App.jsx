import { useCallback, useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import avatarImg from './assets/avatar.png';
import { CommandPalette } from './components/CommandPalette';
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CommandIcon,
  CopyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  TechGlyph,
} from './components/Icons';
import { ProjectMockup } from './components/ProjectMockup';
import { ProjectModal } from './components/ProjectModal';
import { PORTFOLIO_COPY, SOCIAL_LINKS } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState('pt');
  const [theme, setTheme] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const [roleIndex, setRoleIndex] = useState(0);
  const [dossierTab, setDossierTab] = useState('profile');
  const [projectFilter, setProjectFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const [skillCategory, setSkillCategory] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState('java');

  const [topicIndex, setTopicIndex] = useState(0);
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [composerError, setComposerError] = useState('');
  const [toast, setToast] = useState('');

  const copy = PORTFOLIO_COPY[lang];

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
  }, [theme, lang]);

  // Role rotation in Hero
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % copy.hero.roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [copy.hero.roles.length]);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll progress + active section detection
  useEffect(() => {
    const sectionIds = ['home', 'sobre', 'projetos', 'skills', 'contato'];
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      setScrollProgress(ratio);

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle ambient spotlight tracking pointer on desktop
  const handlePointerMove = useCallback((e) => {
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY}px`);
  }, []);

  const navigateToSection = useCallback((id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const copyText = useCallback(
    async (text, feedbackMessage) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(feedbackMessage);
      } catch {
        showToast(text);
      }
    },
    [showToast],
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return copy.projects.items;
    return copy.projects.items.filter((item) => item.category === projectFilter);
  }, [copy.projects.items, projectFilter]);

  const filteredSkills = useMemo(() => {
    if (skillCategory === 'all') return copy.skills.items;
    return copy.skills.items.filter((item) => item.category === skillCategory);
  }, [copy.skills.items, skillCategory]);

  const selectedSkill = useMemo(() => {
    return (
      filteredSkills.find((s) => s.id === selectedSkillId) ||
      filteredSkills[0] ||
      copy.skills.items[0]
    );
  }, [filteredSkills, selectedSkillId, copy.skills.items]);

  const activeDossier = useMemo(() => {
    return (
      copy.hero.dossier.tabs.find((t) => t.id === dossierTab) || copy.hero.dossier.tabs[0]
    );
  }, [copy.hero.dossier.tabs, dossierTab]);

  const handleCopyFormattedMessage = () => {
    if (!senderName.trim() || !senderMessage.trim()) {
      setComposerError(copy.contact.composer.validationError);
      return;
    }
    setComposerError('');
    const topic = copy.contact.composer.topics[topicIndex] || copy.contact.composer.topics[0];
    const formatted = `[${topic}] — ${senderName.trim()}\n\n${senderMessage.trim()}`;
    copyText(formatted, copy.contact.composer.copiedToast);
  };

  const handleOpenLinkedInWithMessage = () => {
    if (senderName.trim() && senderMessage.trim()) {
      const topic = copy.contact.composer.topics[topicIndex] || copy.contact.composer.topics[0];
      const formatted = `[${topic}] — ${senderName.trim()}\n\n${senderMessage.trim()}`;
      copyText(formatted, copy.contact.composer.copiedToast);
    }
    window.open(SOCIAL_LINKS.linkedin, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="app-shell" onPointerMove={handlePointerMove}>
      <a href="#home" className="skip-link">
        {copy.skipLink}
      </a>

      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); navigateToSection('home'); }}>
            <span className="brand__mark" aria-hidden="true">AC</span>
            <span>
              Arthur <span className="brand__accent">Calebe</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {[
              { id: 'sobre', label: copy.nav.about },
              { id: 'projetos', label: copy.nav.projects },
              { id: 'skills', label: copy.nav.skills },
              { id: 'contato', label: copy.nav.contact },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
            >
              <CommandIcon size={14} />
              <span>{copy.nav.cmdButton}</span>
              <kbd>Ctrl+K</kbd>
            </button>

            <button
              type="button"
              className="control-pill"
              onClick={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
              aria-label={copy.nav.toggleLang}
              title={copy.nav.toggleLang}
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={copy.nav.toggleTheme}
              title={copy.nav.toggleTheme}
            >
              {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <nav className="mobile-drawer__links" aria-label="Menu mobile">
          {[
            { id: 'sobre', label: copy.nav.about },
            { id: 'projetos', label: copy.nav.projects },
            { id: 'skills', label: copy.nav.skills },
            { id: 'contato', label: copy.nav.contact },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-drawer__link"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(item.id);
              }}
            >
              <span>{item.label}</span>
              <ArrowUpRightIcon size={16} />
            </a>
          ))}
        </nav>
        <div className="mobile-drawer__actions">
          <button
            type="button"
            className="btn btn--secondary"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileMenuOpen(false);
              setCmdOpen(true);
            }}
          >
            <CommandIcon size={15} />
            <span>{copy.nav.cmdButton}</span>
          </button>
        </div>
      </div>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">
          <div className="container hero__grid">
            <div>
              <div className="availability-pill">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{copy.hero.availability}</span>
              </div>

              <div className="hero__role-line" aria-live="polite">
                <span>&gt;_</span>
                <span>{copy.hero.roles[roleIndex]}</span>
              </div>

              <h1 className="hero__title">
                {copy.hero.headlinePre}{' '}
                <span className="hero__title-accent">{copy.hero.headlineAccent}</span>{' '}
                {copy.hero.headlinePost}
              </h1>

              <p className="hero__description">{copy.hero.description}</p>

              <div className="hero__actions">
                <a
                  href="#projetos"
                  className="btn btn--primary"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('projetos');
                  }}
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowUpRightIcon size={16} />
                </a>
                <a
                  href="#contato"
                  className="btn btn--secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('contato');
                  }}
                >
                  <span>{copy.hero.ctaSecondary}</span>
                </a>
              </div>

              <p className="hero__shortcut">{copy.hero.shortcutHint}</p>

              <div className="hero__metrics">
                {copy.hero.metrics.map((metric) => (
                  <div key={metric.label} className="metric-chip">
                    <span className="metric-chip__value">{metric.value}</span>
                    <span className="metric-chip__label">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Engineer Dossier Console */}
            <aside className="dossier-card" aria-label="Dossiê Técnico">
              <div className="dossier-card__profile">
                <div className="dossier-card__avatar-wrap">
                  <img
                    src={avatarImg}
                    alt="Arthur Calebe"
                    className="dossier-card__avatar"
                  />
                </div>
                <div className="dossier-card__identity">
                  <h2>Arthur Calebe</h2>
                  <div className="dossier-card__meta">
                    <span>IBMEC-RJ · Software Engineering</span>
                  </div>
                </div>
              </div>

              <div className="dossier-tabs" role="tablist" aria-label="Arquivos do perfil">
                {copy.hero.dossier.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDossier.id === tab.id}
                    className={`dossier-tab ${activeDossier.id === tab.id ? 'is-active' : ''}`}
                    onClick={() => setDossierTab(tab.id)}
                  >
                    {tab.filename}
                  </button>
                ))}
              </div>

              <pre className="dossier-code" role="tabpanel">
                <code>
                  {activeDossier.lines.map((line, i) => (
                    <span key={`${activeDossier.id}-${i}`} className="dossier-code__line">
                      <span className="dossier-code__num">{i + 1}</span>
                      <span>{line || ' '}</span>
                    </span>
                  ))}
                </code>
              </pre>

              <div className="dossier-card__footer">
                <div className="dossier-stat">
                  <span className="dossier-stat__label">{copy.hero.dossier.locationLabel}</span>
                  <span className="dossier-stat__value">{copy.hero.dossier.locationValue}</span>
                </div>
                <div className="dossier-stat">
                  <span className="dossier-stat__label">{copy.hero.dossier.focusLabel}</span>
                  <span className="dossier-stat__value">{copy.hero.dossier.focusValue}</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ABOUT / ROADMAP SECTION */}
        <section id="sobre" className="section section--bordered">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{copy.about.eyebrow}</span>
              <h2 className="section-title">{copy.about.title}</h2>
              <p className="section-subtitle">{copy.about.lead}</p>
            </div>

            <div className="roadmap-grid">
              {copy.about.pillars.map((pillar) => (
                <article key={pillar.step} className="roadmap-card">
                  <div className="roadmap-card__top">
                    <span className="roadmap-card__step">{pillar.step}</span>
                    <span className="mono-badge">{pillar.tag}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projetos" className="section section--bordered">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{copy.projects.eyebrow}</span>
              <h2 className="section-title">{copy.projects.title}</h2>
              <p className="section-subtitle">{copy.projects.subtitle}</p>
            </div>

            <div className="filter-bar" role="group" aria-label="Filtrar projetos">
              {copy.projects.filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`filter-pill ${projectFilter === filter.id ? 'is-active' : ''}`}
                  onClick={() => setProjectFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-card__preview">
                    <ProjectMockup type={project.mockupType} />
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="mono-badge">{project.year}</span>
                    </div>

                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.shortDesc}</p>

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__actions">
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => setSelectedProject(project)}
                      >
                        {copy.projects.inspectLabel}
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn--secondary"
                        aria-label={`${copy.projects.repoLabel}: ${project.title}`}
                      >
                        <GitHubIcon size={16} />
                        <ArrowUpRightIcon size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE SKILLS MATRIX */}
        <section id="skills" className="section section--bordered">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{copy.skills.eyebrow}</span>
              <h2 className="section-title">{copy.skills.title}</h2>
              <p className="section-subtitle">{copy.skills.subtitle}</p>
            </div>

            <div className="filter-bar" role="group" aria-label="Filtrar tecnologias">
              {copy.skills.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${skillCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => setSkillCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="skills-layout">
              <div className="skills-grid">
                {filteredSkills.map((skill) => {
                  const isSelected = selectedSkill?.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      className={`skill-btn ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedSkillId(skill.id)}
                    >
                      <span className="skill-btn__icon">
                        <TechGlyph id={skill.id} size={22} />
                      </span>
                      <span>
                        <span className="skill-btn__name">{skill.name}</span>
                        <span className="skill-btn__summary">{skill.summary}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedSkill && (
                <aside className="skill-inspector" aria-live="polite">
                  <div className="skill-inspector__head">
                    <span className="skill-inspector__icon">
                      <TechGlyph id={selectedSkill.id} size={26} />
                    </span>
                    <div>
                      <h3>{selectedSkill.name}</h3>
                      <span className="mono-badge">{selectedSkill.level}</span>
                    </div>
                  </div>
                  <p className="skill-inspector__detail">{selectedSkill.detail}</p>
                  <div className="skill-inspector__related">
                    <strong>{copy.skills.selectedPrefix}</strong>
                    <span>{selectedSkill.relatedProject}</span>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* SMART CONTACT CONSOLE */}
        <section id="contato" className="section section--bordered">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{copy.contact.eyebrow}</span>
              <h2 className="section-title">{copy.contact.title}</h2>
              <p className="section-subtitle">{copy.contact.subtitle}</p>
            </div>

            <div className="contact-grid">
              <div className="composer-card">
                <div>
                  <span className="mono-badge">{copy.contact.composer.badge}</span>
                </div>

                <div className="field-group">
                  <label>{copy.contact.composer.topicLabel}</label>
                  <div className="composer-card__topics">
                    {copy.contact.composer.topics.map((topic, idx) => (
                      <button
                        key={topic}
                        type="button"
                        className={`filter-pill ${topicIndex === idx ? 'is-active' : ''}`}
                        onClick={() => setTopicIndex(idx)}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-name">{copy.contact.composer.nameLabel}</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    placeholder={copy.contact.composer.namePlaceholder}
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (composerError) setComposerError('');
                    }}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-msg">{copy.contact.composer.messageLabel}</label>
                  <textarea
                    id="contact-msg"
                    className="field-textarea"
                    placeholder={copy.contact.composer.messagePlaceholder}
                    value={senderMessage}
                    onChange={(e) => {
                      setSenderMessage(e.target.value);
                      if (composerError) setComposerError('');
                    }}
                  />
                </div>

                {composerError && <p className="composer-error">{composerError}</p>}

                <div className="composer-actions">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleCopyFormattedMessage}
                  >
                    <CopyIcon size={16} />
                    <span>{copy.contact.composer.copyButton}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={handleOpenLinkedInWithMessage}
                  >
                    <LinkedInIcon size={16} />
                    <span>{copy.contact.composer.sendLinkedIn}</span>
                    <ArrowUpRightIcon size={15} />
                  </button>
                </div>
              </div>

              <div className="channels-stack">
                {copy.contact.channels.map((channel) => (
                  <div key={channel.id} className="channel-card">
                    <div className="channel-card__left">
                      <span className="channel-card__icon">
                        {channel.id === 'linkedin' && <LinkedInIcon size={20} />}
                        {channel.id === 'github' && <GitHubIcon size={20} />}
                        {channel.id === 'instagram' && <InstagramIcon size={20} />}
                      </span>
                      <div>
                        <h3>{channel.title}</h3>
                        <span className="channel-card__handle">{channel.handle}</span>
                        <p>{channel.desc}</p>
                      </div>
                    </div>

                    <div className="channel-card__actions">
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`${copy.contact.copyUrlTitle}: ${channel.title}`}
                        title={copy.contact.copyUrlTitle}
                        onClick={() => copyText(channel.url, copy.contact.copiedUrlToast)}
                      >
                        <CopyIcon size={15} />
                      </button>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn--secondary"
                      >
                        <span>{channel.action}</span>
                        <ArrowUpRightIcon size={15} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <a
              href="#home"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
            >
              <span className="brand__mark" aria-hidden="true">AC</span>
              <span>
                Arthur <span className="brand__accent">Calebe</span>
              </span>
            </a>
            <p className="site-footer__quote">“{copy.footer.quote}”</p>
            <p className="site-footer__note">{copy.footer.madeWith}</p>
          </div>

          <div className="site-footer__right">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="footer-link">
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="footer-link">
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="footer-link">
              <InstagramIcon size={16} />
              <span>Instagram</span>
            </a>
            <button
              type="button"
              className="footer-link"
              style={{ cursor: 'pointer' }}
              onClick={() => navigateToSection('home')}
            >
              <ArrowUpIcon size={16} />
              <span>{copy.footer.backToTop}</span>
            </button>
          </div>
        </div>
      </footer>

      {cmdOpen && (
        <CommandPalette
          isOpen={cmdOpen}
          onClose={() => setCmdOpen(false)}
          copy={copy}
          projects={copy.projects.items}
          onNavigateSection={navigateToSection}
          onOpenProject={(proj) => setSelectedProject(proj)}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onToggleLang={() => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'))}
          onCopyLink={(url) => copyText(url, copy.contact.copiedUrlToast)}
          socialLinks={SOCIAL_LINKS}
          lang={lang}
          theme={theme}
        />
      )}

      <ProjectModal
        project={selectedProject}
        modalCopy={copy.projects.modal}
        onClose={() => setSelectedProject(null)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast__icon">
            <CheckIcon size={16} />
          </span>
          <span>{toast}</span>
        </div>
      )}

      <Analytics />
    </div>
  );
}
