import { useEffect, useState } from 'react'
import projectsData from './data/projects.json'
import type { Project } from './types'
import { ProjectIndex } from './components/ProjectIndex'
import { GitHubIcon, LinkedInIcon, MailIcon, FileIcon } from './components/icons'
import './index.css'

const projects = projectsData as Project[]
const lastSynced = projects.reduce((max, p) => (p.updatedAt > max ? p.updatedAt : max), '')

const PROFILE = {
  name: 'Amit A Chengode',
  focus: 'Software engineer building data pipelines, AI applications, and desktop tools.',
  bio: 'I build software across the stack — Python data and AI pipelines, desktop applications, and web tooling. Most of my work is self-directed: I design, build, and ship projects end to end, and I care about correct, well-tested code over surface polish.',
  github: 'https://github.com/amitachengode',
  email: 'amitachengode@gmail.com',
  linkedin: null as string | null,
  resume: null as string | null,
  location: 'Trivandrum, India',
  focusNow: 'Python, RAG systems, desktop apps',
}

const NAV = [
  { id: 'projects', index: '01.', label: 'Projects' },
  { id: 'stack', index: '02.', label: 'Stack' },
]

const STACK = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'Java', 'GDScript', 'HTML', 'CSS'],
  frameworks: ['Streamlit', 'CustomTkinter', 'ChromaDB', 'LiteLLM', 'Gemini API', 'Open-Meteo'],
  systems: ['pytest', 'uv / pip', 'Git', 'GitHub', 'JSON', 'PDF processing'],
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="side-link"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        } catch {
          window.location.href = `mailto:${PROFILE.email}`
        }
      }}
    >
      <span className="link-label">
        <MailIcon /> Email
      </span>
      <span className="link-action">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

function NavLinks({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  return (
    <>
      {NAV.map((item) => (
        <button
          key={item.id}
          className={`nav-item${active === item.id ? ' active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <span className="nav-index">{item.index}</span>
          {item.label}
        </button>
      ))}
    </>
  )
}

export default function App() {
  const [active, setActive] = useState('projects')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="shell">
      {/* Mobile sticky bar */}
      <div className="mobile-bar">
        <span className="identity-name">{PROFILE.name}</span>
        <nav className="mobile-nav">
          <NavLinks active={active} onNavigate={scrollTo} />
        </nav>
      </div>

      {/* Sidebar */}
      <aside className="sidebar">
        <header>
          <h1 className="identity-name">{PROFILE.name}</h1>
          <p className="identity-focus">{PROFILE.focus}</p>
          <p className="identity-bio">{PROFILE.bio}</p>
        </header>

        <nav className="section-nav" aria-label="Sections">
          <NavLinks active={active} onNavigate={scrollTo} />
        </nav>

        <div className="side-links">
          <a className="side-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <span className="link-label">
              <GitHubIcon /> GitHub
            </span>
            <span className="link-action">@amitachengode</span>
          </a>
          <CopyEmail />
          {PROFILE.linkedin && (
            <a className="side-link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="link-label">
                <LinkedInIcon /> LinkedIn
              </span>
              <span className="link-action">Profile</span>
            </a>
          )}
          {PROFILE.resume && (
            <a className="side-link" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
              <span className="link-label">
                <FileIcon /> Resume / CV
              </span>
              <span className="link-action">PDF</span>
            </a>
          )}
        </div>

        <div className="side-meta">
          <span className="meta-row">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 1.5a4.5 4.5 0 0 1 4.5 4.5c0 3-4.5 8.5-4.5 8.5S3.5 9 3.5 6A4.5 4.5 0 0 1 8 1.5Z" />
              <circle cx="8" cy="6" r="1.6" />
            </svg>
            {PROFILE.location}
          </span>
          <span className="focus-line">
            <span className="focus-dot" />
            {PROFILE.focusNow}
          </span>
        </div>
      </aside>

      {/* Content */}
      <main className="content">
        <section className="section" id="projects">
          <div className="section-head">
            <span className="section-index">01.</span>
            <span className="section-title">Projects</span>
          </div>
          <ProjectIndex projects={projects} />
        </section>

        <section className="section" id="stack">
          <div className="section-head">
            <span className="section-index">02.</span>
            <span className="section-title">Technical Stack</span>
          </div>
          <div className="stack-group">
            <p className="stack-group-label">Languages</p>
            <div className="stack-tags">
              {STACK.languages.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="stack-group">
            <p className="stack-group-label">Frameworks &amp; Runtimes</p>
            <div className="stack-tags">
              {STACK.frameworks.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="stack-group">
            <p className="stack-group-label">Systems &amp; Tooling</p>
            <div className="stack-tags">
              {STACK.systems.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>Amit A Chengode</span>
          <span>
            Last synced {lastSynced} ·{' '}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </span>
        </footer>
      </main>
    </div>
  )
}
