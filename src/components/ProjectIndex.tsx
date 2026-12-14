import { useMemo, useState } from 'react'
import type { Project } from '../types'
import { ExternalIcon } from './icons'

const CATEGORY_LABELS: Record<string, string> = {
  ai: 'AI / ML',
  web: 'Web',
  desktop: 'Desktop',
  game: 'Games',
  tooling: 'Tooling',
  misc: 'Misc',
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="proj-row">
      <div className="proj-meta">
        <span className="proj-cat">{CATEGORY_LABELS[project.category] ?? project.category}</span>
        {project.updatedAt}
      </div>
      <div>
        <div className="proj-title-row">
          <h3 className="proj-title">{project.name}</h3>
          <div className="proj-links">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              Source <ExternalIcon />
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live <ExternalIcon />
              </a>
            )}
          </div>
        </div>
        <p className="proj-desc">{project.description}</p>
        <ul className="proj-functions">
          {project.functions.map((fn) => (
            <li key={fn}>{fn}</li>
          ))}
        </ul>
        <div className="proj-tech">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('all')

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  )

  const visible =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn${filter === cat ? ' active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'All' : (CATEGORY_LABELS[cat] ?? cat)}
          </button>
        ))}
      </div>

      <div className="proj-list">
        {visible.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </div>
    </>
  )
}
