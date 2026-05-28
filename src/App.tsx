import { useEffect, useState } from 'react'
import './App.css'

// Edit these values to update your personal details and links.
const profile = {
  name: 'Kasfiya Ahmed',
  logo: 'Kasfiya Ahmed',
  role: 'Computer Science Student',
  university: 'York University',
  major: 'Computer Science / CSE',
  location: 'Toronto, Canada',
  education: 'A Levels and O Levels from Mastermind School',
  email: 'kasfiya.ahmed@gmail.com',
  resumeUrl: '#', // Replace with your resume PDF link.
  hireUrl: 'mailto:kasfiya.ahmed@gmail.com',
  githubUrl: 'https://github.com/kasfiyaahmed',
  facebookUrl: 'https://www.facebook.com/kashfia.ahmed.505/',
  portrait: '/kash pic.jpeg', // Replace with another image in public/ if needed.
}

const socialLinks = [
  {
    label: 'GitHub',
    href: profile.githubUrl,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.51.47-3.16-.63-3.36-1.21-.11-.3-.6-1.21-1.03-1.45-.35-.19-.85-.66-.01-.67.79-.01 1.35.74 1.54 1.05.9 1.55 2.34 1.11 2.91.85.09-.67.35-1.11.64-1.37-2.22-.26-4.55-1.14-4.55-5.05 0-1.11.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.25 9.25 0 0 1 12 6.96c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.92-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.09 10.09 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.8 5h14.4C20.74 5 22 6.26 22 7.8v8.4c0 1.54-1.26 2.8-2.8 2.8H4.8A2.8 2.8 0 0 1 2 16.2V7.8C2 6.26 3.26 5 4.8 5Zm7.2 7.42 7.22-4.9H4.78L12 12.42Zm0 2.33L4 9.32v6.88c0 .44.36.8.8.8h14.4c.44 0 .8-.36.8-.8V9.32l-8 5.43Z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: profile.facebookUrl,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.91h-2.33V22C18.34 21.24 22 17.08 22 12.06Z" />
      </svg>
    ),
  },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'My Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
  { label: 'Blog', href: '#blog' },
]

const skills = ['Java', 'Python', 'JavaScript', 'React', 'HTML', 'CSS', 'Tailwind CSS', 'SQL']

const services = [
  'Front End Development',
  'React',
  'JavaScript',
  'Tailwind CSS',
  'UI Design',
  'Java',
  'Python',
  'Database Basics',
]

const filters = ['Front End Development', 'JavaScript', 'React', 'Java', 'SQL', 'UI Design']

const projects = [
  {
    title: 'Personal Portfolio Website',
    category: 'React + Vite',
    description:
      'A responsive personal website designed to present education, projects, skills, and contact details with a polished visual system.',
    link: '#', // Replace with your live project link.
    visual: 'portfolio',
  },
  {
    title: 'Student Course Planner',
    category: 'JavaScript',
    description:
      'A student planning concept for tracking courses, credits, deadlines, weekly tasks, and academic priorities in one simple dashboard.',
    link: '#', // Replace with your live project link.
    visual: 'planner',
  },
  {
    title: 'Restaurant/POS Dashboard',
    category: 'React UI',
    description:
      'A dashboard prototype for managing orders, menu items, revenue snapshots, table status, and daily restaurant operations.',
    link: '#', // Replace with your live project link.
    visual: 'pos',
  },
  {
    title: 'Java Banking System',
    category: 'Java',
    description:
      'A console-based banking system concept with account creation, deposit and withdrawal flows, balance checks, and simple validation.',
    link: '#', // Replace with your live project link.
    visual: 'banking',
  },
]

const blogs = [
  {
    title: 'My Journey as a CS Student',
    readTime: '6 Min Read',
    gradient: 'blog-one',
  },
  {
    title: 'Learning React for Beginners',
    readTime: '4 Min Read',
    gradient: 'blog-two',
  },
  {
    title: 'Building Better Student Projects',
    readTime: '5 Min Read',
    gradient: 'blog-three',
  },
]

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`site-header${isScrolled ? ' scrolled' : ''}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <a className="logo" href="#home" aria-label="Kasfiya Ahmed home" onClick={closeMenu}>
          <span>K</span>
          {profile.logo}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu${isMenuOpen ? ' open' : ''}`}>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="button button-outline" href={profile.resumeUrl} onClick={closeMenu}>
              My Resume
            </a>
            <a className="button button-dark" href={profile.hireUrl} onClick={closeMenu}>
              Hire Me Now
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <p className="hello">Hello I'm</p>
        <h1>
          <span>Kasfiya</span>
          <span>Ahmed</span>
        </h1>
        <h2>{profile.role}</h2>
        <p>
          I study {profile.major} at {profile.university} and I am building a strong
          foundation in software development, user-focused interfaces, and practical
          problem solving for modern technology teams.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href={profile.hireUrl}>
            Hire Me Now
          </a>
          <a className="button button-light" href="#contact">
            Contact Me
          </a>
        </div>
        <div className="social-row" aria-label="Social links">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
              aria-label={link.label}
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-media" aria-label="Portrait area">
        <div className="portrait-blob">
          <img src={profile.portrait} alt="Kasfiya Ahmed" />
        </div>
        <div className="hero-badge">
          <strong>{profile.location}</strong>
          <span>Aspiring tech professional</span>
        </div>
      </div>
    </section>
  )
}

function SkillsStrip() {
  return (
    <section className="skills-strip" aria-label="Technical skills">
      <div className="skills-marquee">
        {skills.map((skill) => (
          <span key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about section-wrap narrow-section">
      <p className="section-kicker">About Me</p>
      <h2>Student developer focused on clean, useful digital experiences.</h2>
      <p>
        I am a Computer Science / CSE student at York University in Toronto, Canada.
        Before university, I completed my A Levels and O Levels at Mastermind School,
        where I built the academic discipline that now supports my technical learning.
      </p>
      <p>
        My current focus is strengthening core programming, frontend development,
        databases, and teamwork skills through coursework and independent projects.
        I enjoy organized problem solving, clear communication, and building interfaces
        that feel simple and professional.
      </p>
      <div className="center-actions">
        <a className="button button-dark" href={profile.hireUrl}>
          Hire Me Now
        </a>
        <a className="button button-light" href="#contact">
          Contact Me
        </a>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="services section-wrap narrow-section">
      <p className="section-kicker">My Services</p>
      <div className="service-pills">
        {services.map((service) => (
          <span key={service}>{service}</span>
        ))}
      </div>
    </section>
  )
}

function ProjectVisual({ variant }: { variant: string }) {
  return (
    <div className={`project-visual ${variant}`}>
      <div className="visual-window">
        <div className="visual-topbar">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="visual-content">
          <strong>{variant}</strong>
          <span>Project Preview</span>
        </div>
      </div>
    </div>
  )
}

function Work() {
  return (
    <section id="work" className="work-section">
      <div className="section-wrap">
        <p className="section-kicker light">My Work</p>
        <div className="filter-tabs" aria-label="Project filters">
          {filters.map((filter, index) => (
            <button className={index === 0 ? 'active' : ''} type="button" key={filter}>
              {filter}
            </button>
          ))}
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="work-card" key={project.title}>
              <ProjectVisual variant={project.visual} />
              <div className="work-copy">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a className="button button-dark" href={project.link}>
                  Live Preview
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact section-wrap narrow-section">
      <p className="section-kicker">Get In Touch</p>
      <p className="contact-intro">
        Have a project, internship opportunity, or collaboration idea? Send a quick
        message and I will get back to you.
      </p>
      <form className="contact-form">
        <div className="form-grid">
          <label>
            Full Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Your Email
            <input type="email" name="email" placeholder="you@example.com" />
          </label>
        </div>
        <label>
          About Project
          <textarea name="project" placeholder="Tell me about your project..." rows={6}></textarea>
        </label>
        <button className="button button-dark form-submit" type="button">
          Submit
        </button>
      </form>
    </section>
  )
}

function Blog() {
  return (
    <section id="blog" className="blog section-wrap">
      <p className="section-kicker">Read Blogs</p>
      <div className="blog-grid">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.title}>
            <div className={`blog-image ${blog.gradient}`}>
              <span>CS</span>
            </div>
            <h3>{blog.title}</h3>
            <div className="blog-meta">
              <a href="#blog">Read</a>
              <span>{blog.readTime}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="pager" aria-label="Blog pagination">
        <button type="button">‹</button>
        <button className="active" type="button">›</button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-wrap footer-inner">
        <a className="footer-logo" href="#home">
          <span>K</span>
          {profile.name}
        </a>
        <p>
          Building thoughtful student projects, learning modern development practices,
          and preparing for opportunities in technology.
        </p>
        <div className="footer-socials">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
              aria-label={link.label}
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
        <a className="button button-light" href="#contact">
          Contact Me
        </a>
      </div>
      <div className="copyright">2026 Kasfiya Ahmed. All Rights Reserved.</div>
    </footer>
  )
}

function App() {
  return (
    <main className="portfolio-page">
      <Navbar />
      <Hero />
      <SkillsStrip />
      <About />
      <Services />
      <Work />
      <Contact />
      <Blog />
      <Footer />
    </main>
  )
}

export default App
