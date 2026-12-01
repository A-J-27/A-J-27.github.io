import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Braces,
  Check,
  Code2,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'
import { NeuralGlobe } from '../components/NeuralGlobe'
import { Projects } from '../components/Projects'
import { ContactForm } from '../components/ContactForm'
import { pageMeta, site } from '../lib/site'

export const Route = createFileRoute('/')({
  component: PortfolioHome,
  head: () =>
    pageMeta('Ashish Anand — AJ | AI & ML Portfolio', site.description),
})

const skillGroups = [
  {
    icon: Code2,
    number: '01',
    title: 'The languages',
    subtitle: 'Turning ideas into instructions.',
    skills: ['Python', 'C Programming', 'HTML', 'CSS', 'JavaScript'],
    label: 'PROGRAMMING',
  },
  {
    icon: Workflow,
    number: '02',
    title: 'The intelligence',
    subtitle: 'Learning how machines learn.',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Structures',
      'Prompt Engineering',
    ],
    label: 'AI / ML & FUNDAMENTALS',
  },
  {
    icon: Terminal,
    number: '03',
    title: 'The toolkit',
    subtitle: 'A solid foundation, under the hood.',
    skills: [
      'Git & GitHub',
      'Linux / macOS',
      'Computer Networks',
      'Networking Fundamentals',
    ],
    label: 'TOOLS & NETWORKING',
  },
]

function PortfolioHome() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    document.documentElement.classList.add('reveal-ready')
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopyError(true)
    }
  }

  return (
    <>
      <section
        id="home"
        className="hero section-wrap"
        aria-labelledby="hero-title"
      >
        <div className="hero-content">
          <div className="availability entrance">
            <span className="status-dot" /> OPEN TO LEARNING & COLLABORATING
          </div>
          <p className="hero-intro entrance delay-1">
            Hey, I’m Ashish Anand. <span>You can call me AJ.</span>{' '}
            <Asterisk className="greeting-mark" size={20} aria-hidden="true" />
          </p>
          <h1 id="hero-title" className="entrance delay-2">
            Curiosity.
            <br />
            Code.
            <br />
            <span className="accent-text">Possibilities.</span>
          </h1>
          <p className="hero-role entrance delay-3">
            B.Tech CSE <span>(AI & ML)</span> Undergraduate
            <br />
            Aspiring AI Engineer & Developer
          </p>
          <p className="hero-description entrance delay-3">
            Exploring the intersection of human ideas and machine intelligence.
            Building small things. Learning something new, every day.
          </p>
          <div className="hero-actions entrance delay-4">
            <a href="#projects" className="button button-primary">
              View Projects <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="button button-secondary">
              Contact Me <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-footnote entrance delay-4">
            <a
              href={`mailto:${site.email}`}
              aria-label="Email Ashish Anand"
              title="Email Ashish"
            >
              <Mail size={15} />
            </a>
            <a
              href="#projects"
              aria-label="Explore project source code"
              title="Explore my code"
            >
              <Code2 size={16} />
            </a>
            <span className="tiny-line" />
            <span>Good things start with a little curiosity.</span>
          </div>
        </div>
        <div className="hero-art entrance delay-2">
          <div className="art-topline mono">
            <span>
              <span className="status-dot" /> A MIND IN MOTION
            </span>
            <span>2026 — ∞</span>
          </div>
          <NeuralGlobe />
          <div className="floating-tag tag-python">
            <span className="tag-icon">
              <Braces size={17} />
            </span>
            <span>
              Python
              <span className="tag-subtitle">building the fundamentals</span>
            </span>
          </div>
          <div className="floating-tag tag-ai">
            <span className="tag-icon">
              <Sparkles size={17} />
            </span>
            <span>
              AI & Machine Learning
              <span className="tag-subtitle">connecting the dots</span>
            </span>
            <span className="mini-dot" />
          </div>
          <div className="art-caption">
            <span className="mono">
              const future = <span className="accent-text">learn</span> +{' '}
              <span className="accent-text">build</span>;
            </span>
            <span className="blinking-cursor" aria-hidden="true" />
          </div>
          <span className="art-coordinate mono">
            22.3072° N&nbsp;&nbsp; 73.1812° E
          </span>
        </div>
        <div className="hero-bottom entrance delay-4">
          <span>
            <MapPin size={13} /> PARUL UNIVERSITY, VADODARA
          </span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span className="hero-bottom-right">
            IDEAS INTO REALITY, ONE COMMIT AT A TIME.
          </span>
        </div>
      </section>

      <div className="focus-strip" aria-label="Core focus areas">
        <div className="section-wrap focus-strip-inner">
          <span>DRIVEN BY CURIOSITY</span>
          <span>Artificial Intelligence</span>
          <i />
          <span>Machine Learning</span>
          <i />
          <span>Creative Coding</span>
          <i />
          <span>Continuous Learning</span>
          <Sparkles size={16} />
        </div>
      </div>

      <section
        id="about"
        className="section-wrap content-section"
        aria-labelledby="about-heading"
      >
        <div className="section-label reveal">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE CONTEXT</span>
        </div>
        <div className="about-grid">
          <div className="about-copy reveal">
            <h2 id="about-heading">
              A learner by nature.
              <br />
              <span className="muted-heading">A builder by choice.</span>
            </h2>
            <p>
              I’m <strong>Ashish Anand</strong>, a Computer Science
              undergraduate specializing in Artificial Intelligence & Machine
              Learning at Parul University. I’m at the beginning of my
              engineering journey — and that’s the exciting part.
            </p>
            <p>
              I’m building strong foundations in Python, C, data structures, and
              computer networks, while exploring how AI can solve everyday
              problems. For me, the best way to understand something is to{' '}
              <span className="accent-text">make something with it.</span>
            </p>
            <div className="about-note">
              <Asterisk className="note-spark" size={23} aria-hidden="true" />
              <span>
                Small projects. Thoughtful code. A little better every day.
              </span>
            </div>
          </div>
          <div className="education-card reveal">
            <div className="card-topline">
              <span className="icon-box">
                <GraduationCap size={21} />
              </span>
              <span className="mono">THE JOURNEY SO FAR</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="education-timeline">
              <span className="timeline-node" />
              <span className="education-period mono">2026 — 2030</span>
              <h3>Parul University</h3>
              <p className="education-place">
                <MapPin size={13} /> Vadodara, Gujarat
              </p>
              <div className="education-divider" />
              <h4>Bachelor of Technology</h4>
              <p>Computer Science & Engineering</p>
              <span className="education-specialization">
                Artificial Intelligence & Machine Learning
              </span>
              <span className="education-status">
                <span className="status-dot" /> Undergraduate journey
              </span>
            </div>
            <div className="education-footer mono">
              FOUNDATIONS TODAY. POSSIBILITIES TOMORROW.
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="skills-section content-section"
        aria-labelledby="skills-heading"
      >
        <div className="section-wrap">
          <div className="section-label reveal">
            <span>02 / MY TOOLBOX</span>
            <span>ALWAYS EXPANDING</span>
          </div>
          <div className="section-heading-row reveal">
            <h2 id="skills-heading">
              Learning the tools.
              <br />
              <span className="muted-heading">Understanding the why.</span>
            </h2>
            <p>
              The technologies I’m working with
              <br />
              and the foundations I’m growing.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-card-top">
                  <group.icon size={24} strokeWidth={1.5} />
                  <span className="mono">/{group.number}</span>
                </div>
                <p className="skill-category mono">{group.label}</p>
                <h3>{group.title}</h3>
                <p className="skill-subtitle">{group.subtitle}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="skills-footnote reveal">
            <span className="status-dot" /> A work in progress. Just like any
            good developer.
          </p>
        </div>
      </section>

      <Projects />

      <section
        id="certifications"
        className="section-wrap content-section"
        aria-labelledby="certifications-heading"
      >
        <div className="section-label reveal">
          <span>04 / TRAINING & CERTIFICATIONS</span>
          <span>STAYING A STUDENT</span>
        </div>
        <div className="section-heading-row reveal">
          <h2 id="certifications-heading">
            Learning beyond
            <br />
            <span className="muted-heading">the classroom.</span>
          </h2>
          <p>
            Building practical knowledge
            <br />
            with industry learning programs.
          </p>
        </div>
        <div className="certification-grid">
          <article className="certification-card reveal">
            <div
              className="certification-symbol apple-symbol"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 12.54c.02 3.05 2.68 4.07 2.71 4.08-.02.07-.43 1.45-1.41 2.88-.85 1.23-1.73 2.46-3.12 2.49-1.36.03-1.8-.8-3.35-.8-1.55 0-2.04.77-3.32.83-1.34.05-2.36-1.33-3.21-2.55-1.75-2.52-3.08-7.13-1.28-10.24a4.97 4.97 0 0 1 4.2-2.55c1.31-.02 2.55.88 3.35.88.8 0 2.3-1.09 3.88-.93.66.03 2.52.27 3.71 2.01-.1.06-2.22 1.29-2.2 3.9ZM14.5 4.95c.71-.86 1.18-2.05 1.05-3.24-1.02.04-2.25.68-2.99 1.54-.66.75-1.25 1.95-1.09 3.11 1.14.09 2.3-.58 3.03-1.41Z" />
              </svg>
            </div>
            <div className="certification-content">
              <span className="mono">APPLE ECOSYSTEM</span>
              <h3>
                Apple Authorized
                <br />
                Training Center
              </h3>
              <p>Parul University</p>
              <span className="certification-type">
                Training & skill development
              </span>
            </div>
            <div className="certification-corner">
              <ArrowUpRight size={19} />
            </div>
          </article>
          <article className="certification-card reveal">
            <div className="certification-symbol">
              <Network size={36} strokeWidth={1.4} />
            </div>
            <div className="certification-content">
              <span className="mono">NETWORKS & CONNECTIONS</span>
              <h3>
                Cisco Networking
                <br />
                Academy
              </h3>
              <p>Networking & digital foundations</p>
              <span className="certification-type">
                Training & skill development
              </span>
            </div>
            <div className="certification-corner">
              <ArrowUpRight size={19} />
            </div>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section content-section"
        aria-labelledby="contact-heading"
      >
        <div className="section-wrap">
          <div className="section-label reveal">
            <span>05 / SAY HELLO</span>
            <span>CONNECTIONS START HERE</span>
          </div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <div className="availability">
                <span className="status-dot" /> ALWAYS UP FOR A GOOD
                CONVERSATION
              </div>
              <h2 id="contact-heading">
                Have an idea?
                <br />
                Let’s <span className="accent-text">connect.</span>
                <Asterisk
                  className="contact-asterisk"
                  size={53}
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
              </h2>
              <p>
                A project to collaborate on, something to learn together, or
                just a hello — my inbox is open.
              </p>
              <div className="email-row">
                <a href={`mailto:${site.email}`}>
                  <Mail size={18} />
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="copy-button"
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  title={copied ? 'Copied!' : 'Copy email address'}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
              <p className="copy-feedback" role="status">
                {copied
                  ? 'Email copied. Let’s make something happen.'
                  : copyError
                    ? 'Please select and copy the email address above.'
                    : '\u00A0'}
              </p>
              <div className="contact-location mono">
                <MapPin size={14} /> VADODARA, INDIA <span>·</span> OPEN TO
                POSSIBILITIES
              </div>
            </div>
            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a href="#home" className="footer-brand" aria-label="AJ — back to top">
          AJ<span>.</span>
        </a>
        <p>
          Built with curiosity. <span>And a fair bit of coffee.</span>
        </p>
        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>
        <div className="footer-bottom mono">
          <span>© {new Date().getUTCFullYear()} ASHISH ANAND</span>
          <span>LEARNING. BUILDING. BECOMING.</span>
          <span>
            MADE WITH <span className="accent-text">&lt;/&gt;</span> & INTENTION
          </span>
        </div>
      </footer>
    </>
  )
}
