import { useEffect } from 'react';
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons';
import { ProjectMockup } from './ProjectMockup';

export function ProjectModal({ project, modalCopy, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="project-modal">
        <div className="project-modal__top">
          <div>
            <span className="mono-badge">{project.year}</span>
            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={modalCopy.close}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="project-modal__preview">
          <ProjectMockup type={project.mockupType} />
        </div>

        <div className="project-modal__grid">
          <section className="project-modal__block">
            <h4>{modalCopy.problemTitle}</h4>
            <p>{project.problem}</p>
          </section>

          <section className="project-modal__block">
            <h4>{modalCopy.architectureTitle}</h4>
            <p>{project.solution}</p>
          </section>
        </div>

        <section className="project-modal__block">
          <h4>{modalCopy.highlightsTitle}</h4>
          <ul className="project-modal__list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="project-modal__footer">
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--primary"
          >
            <GitHubIcon size={17} />
            <span>{modalCopy.openRepo}</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </article>
    </div>
  );
}
