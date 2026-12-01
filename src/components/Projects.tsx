import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Asterisk,
  Braces,
  Check,
  Code2,
  ExternalLink,
  Keyboard,
  Play,
  RotateCcw,
  X,
} from 'lucide-react'

const projects = [
  {
    id: 'calculator',
    number: '01',
    title: 'Everyday Calculator',
    category: 'A LITTLE UTILITY',
    description:
      'A keyboard-friendly calculator for everyday math, built with care for the little details.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    type: 'WEB APPLICATION',
    color: 'mint',
  },
  {
    id: 'memory',
    number: '02',
    title: 'Memory Match',
    category: 'A LITTLE BRAIN TRAINING',
    description:
      'Flip, remember, repeat. A card-matching game that gives your memory a little workout.',
    tags: ['JavaScript', 'CSS Grid', 'Game Logic'],
    type: 'BROWSER GAME',
    color: 'lavender',
  },
  {
    id: 'typing',
    number: '03',
    title: 'Typing Sprint',
    category: 'A LITTLE FRIENDLY CHALLENGE',
    description:
      'A 30-second typing challenge with live speed, accuracy, and a little friendly pressure.',
    tags: ['JavaScript', 'DOM', 'Web APIs'],
    type: 'INTERACTIVE TOOL',
    color: 'peach',
  },
]

type Project = (typeof projects)[number]

function ProjectPreview({ id }: { id: string }) {
  if (id === 'calculator')
    return (
      <div className="mini-calculator" aria-hidden="true">
        <div className="mini-calc-label">a little everyday math.</div>
        <div className="mini-calc-expression">128 × 4</div>
        <div className="mini-calc-answer">
          512<span>_</span>
        </div>
        <div className="mini-calc-keys">
          {[
            'AC',
            '±',
            '%',
            '÷',
            '7',
            '8',
            '9',
            '×',
            '4',
            '5',
            '6',
            '−',
            '1',
            '2',
            '3',
            '+',
            '0',
            '.',
            '⌫',
            '=',
          ].map((key) => (
            <span key={key} className={key === '=' ? 'key-equals' : ''}>
              {key}
            </span>
          ))}
        </div>
      </div>
    )
  if (id === 'memory')
    return (
      <div className="mini-memory" aria-hidden="true">
        <div className="memory-top">
          <span>find your match.</span>
          <span>02 / 06</span>
        </div>
        <div className="mini-memory-grid">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <span
              className={
                i === 2 || i === 7
                  ? 'memory-flipped'
                  : i === 5 || i === 9
                    ? 'memory-matched'
                    : ''
              }
              key={i}
            >
              {i === 2 || i === 7 ? (
                <Braces size={25} />
              ) : i === 5 || i === 9 ? (
                <Check size={23} />
              ) : (
                <Asterisk className="memory-card-mark" size={19} />
              )}
            </span>
          ))}
        </div>
        <div className="memory-bottom">
          <span>08 moves</span>
          <span>00:24</span>
        </div>
      </div>
    )
  return (
    <div className="mini-typing" aria-hidden="true">
      <div className="typing-preview-top">
        <Keyboard size={17} />
        <span>the flow state.</span>
        <span>30s</span>
      </div>
      <div className="typing-preview-stats">
        <strong>
          64<span>WPM</span>
        </strong>
        <strong>
          98<span>ACCURACY %</span>
        </strong>
      </div>
      <p>
        <span>the best way to learn</span>
        <br />
        <span>to code is to </span>
        <b>b</b>uild
        <br />
        something you love.
      </p>
      <div className="typing-preview-bottom">
        <span>stay curious. keep typing.</span>
        <RotateCcw size={12} />
      </div>
    </div>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const launchButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!selected || !dialog) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = oldOverflow
      launchButtonRef.current?.focus()
    }
  }, [selected])

  return (
    <section
      id="projects"
      className="section-wrap content-section"
      aria-labelledby="projects-heading"
    >
      <div className="section-label reveal">
        <span>03 / THE PLAYGROUND</span>
        <span>LESS THEORY. MORE MAKING.</span>
      </div>
      <div className="section-heading-row reveal">
        <h2 id="projects-heading">
          Small builds.
          <br />
          <span className="muted-heading">Real learning.</span>
        </h2>
        <p>
          Ideas turned into something you can click.
          <br />
          Go on — give them a try.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className={`project-card project-${project.color} reveal`}
            key={project.id}
          >
            <div className="project-preview">
              <div className="project-preview-label mono">
                <span>{project.category}</span>
                <span>/{project.number}</span>
              </div>
              <ProjectPreview id={project.id} />
              <button
                type="button"
                className="preview-launch"
                aria-label={`Try ${project.title}`}
                onClick={(event) => {
                  launchButtonRef.current = event.currentTarget
                  setSelected(project)
                }}
              >
                <Play size={15} fill="currentColor" />
              </button>
            </div>
            <div className="project-info">
              <div className="project-type mono">
                <span className="mini-dot" /> {project.type}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={`/demos/${project.id}.html`}
                  download={`${project.id}-source.html`}
                  title="Download the complete source code"
                >
                  <Code2 size={15} /> Source code
                </a>
                <button
                  type="button"
                  onClick={(event) => {
                    launchButtonRef.current = event.currentTarget
                    setSelected(project)
                  }}
                >
                  Live demo <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="projects-note reveal">
        <span className="mono">&lt; / &gt;</span>
        <p>
          Every project is a stepping stone.{' '}
          <span>More experiments on the way.</span>
        </p>
        <a href="#contact">
          Let’s build something <ArrowUpRight size={15} />
        </a>
      </div>
      <dialog
        ref={dialogRef}
        className="demo-dialog"
        aria-labelledby="demo-title"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}
      >
        {selected && (
          <>
            <div className="demo-dialog-header">
              <div>
                <span className="mono">THE PLAYGROUND / LIVE DEMO</span>
                <h3 id="demo-title">{selected.title}</h3>
              </div>
              <div className="demo-dialog-actions">
                <a
                  href={`/demos/${selected.id}.html`}
                  target="_blank"
                  rel="noreferrer"
                  title="Open in a new tab"
                  aria-label="Open demo in a new tab"
                >
                  <ExternalLink size={18} />
                </a>
                <button
                  type="button"
                  autoFocus
                  aria-label="Close demo"
                  onClick={() => setSelected(null)}
                >
                  <X size={21} />
                </button>
              </div>
            </div>
            <iframe
              title={`${selected.title} interactive demo`}
              src={`/demos/${selected.id}.html`}
            />
            <p className="demo-dialog-footer">
              Made to learn. Built to play.{' '}
              <span>Close to return to the portfolio.</span>
            </p>
          </>
        )}
      </dialog>
    </section>
  )
}
