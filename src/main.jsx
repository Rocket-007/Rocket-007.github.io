import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Code,
  RectangleHorizontalPlay,
  Mail,
  ExternalLink,
  Play,
  Code2,
  Sparkles,
  Gamepad2,
  ChevronDown,
} from 'lucide-react';
import {
  SiGithub, SiItchdotio, SiYoutube, SiGodotengine, SiLua, SiOpengl, SiJavascript, SiTypescript,
  SiReact, SiHtml5, SiCss, SiNodedotjs, SiAndroid, SiKotlin, SiOpenjdk, SiPhp, SiPython, SiMysql,
  SiSqlite, SiFirebase, SiGit, SiGithubactions, SiDocker, SiBlender, SiFigma,
} from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from './components/LinkedInIcon';
import { projects } from './data/projects';
import { stories } from './data/stories';
import './styles.css';
import './alive.css';
import RocketArt, { RocketLogo } from './RocketArt';

const filters = ['All work', 'Web development', 'Software & apps', 'Game development', '3D & motion'];

const toolbox = [
  { name: 'Games', tools: [
    ['Godot', SiGodotengine, '#5fa8dd'], ['GDScript', SiGodotengine, '#5fa8dd'],
    ['LÖVE2D', Gamepad2, '#ea6ea6'], ['Lua', SiLua, '#7f8cff'], ['GLSL', SiOpengl, '#7fb4d6'],
  ] },
  { name: 'Web', tools: [
    ['JavaScript', SiJavascript, '#f7df1e'], ['TypeScript', SiTypescript, '#4e9bea'], ['React', SiReact, '#61dafb'],
    ['HTML', SiHtml5, '#f06a3f'], ['CSS', SiCss, '#a77bdc'], ['Node.js', SiNodedotjs, '#7cc36e'],
  ] },
  { name: 'Mobile', tools: [
    ['React Native', SiReact, '#61dafb'], ['Android', SiAndroid, '#3ddc84'],
    ['Kotlin', SiKotlin, '#a97bff'], ['Java', SiOpenjdk, '#f0a35e'],
  ] },
  { name: 'Backend & data', tools: [
    ['PHP', SiPhp, '#9ea4e0'], ['Python', SiPython, '#ffd45e'], ['REST APIs', Code2, '#c5f36b'],
    ['MySQL', SiMysql, '#6fb1cf'], ['SQLite', SiSqlite, '#7cc4ee'], ['Firebase', SiFirebase, '#ffb02e'],
  ] },
  { name: 'Workflow', tools: [
    ['Git', SiGit, '#f2735a'], ['GitHub', SiGithub, '#e9eae3'],
    ['GitHub Actions', SiGithubactions, '#5ea0ff'], ['Docker', SiDocker, '#4bb4f0'],
  ] },
  { name: 'Design & 3D', tools: [
    ['Blender', SiBlender, '#f5922f'], ['Figma', SiFigma, '#f57c5c'],
  ] },
];

const experience = [
  {
    date: 'JUL 2026 — PRESENT', title: 'Game Development Instructor', company: 'SKYBIL', type: 'TEACHING',
    summary: 'Mentor beginners learning Godot: explain debugging techniques, help with project architecture and review their code.',
    tags: ['Godot', 'GDScript', 'Mentoring', 'Code review'],
  },
  {
    date: 'SEP 2025 — PRESENT', title: 'Data Processing Officer / NELFUND Desk Officer', company: 'Institute of Management and Technology · Enugu', type: 'PROFESSIONAL',
    summary: 'Keep soft and hard copy records and prepare reports on student fee payments and disbursements to individual accounts. Support NELFUND (Nigerian Education Loan Fund) applications and verification, and troubleshoot registration, payment and system issues.',
    tags: ['Records & reporting', 'Fee disbursement', 'Data validation', 'Troubleshooting'],
  },
  {
    date: 'AUG 2024 — AUG 2025', title: 'Marketer & Internet Installation Technician', company: 'FiberOne Broadband · Port Harcourt', type: 'PROFESSIONAL',
    summary: 'Worked across customer relationships, telecommunications sales, and practical internet installation support, helping deliver reliable broadband services to customers.',
    tags: ['Customer relations', 'Technical support', 'Sales'],
  },
  {
    date: 'JAN 2022 — MAY 2024', title: 'Freelance Web & Software Developer', company: 'Self-employed', type: 'FREELANCE',
    summary: 'Built web applications, e-commerce platforms and real-time systems with React, TypeScript, PHP and MySQL, mobile apps with React Native and native Android, and games in Godot.',
    tags: ['React', 'TypeScript', 'PHP', 'MySQL', 'React Native', 'Java / Kotlin'],
  },
  {
    date: 'FEB 2018 — MAY 2019', title: 'Computer Center Assistant', company: 'Ben Supreme · Kwali, Abuja', type: 'EARLY CAREER',
    summary: 'Helped users troubleshoot computer and software issues, maintained lab equipment and provided basic IT support.',
    tags: ['IT support', 'Troubleshooting'],
  },
];

function withLinks(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

    return match ? (
      <a key={i} href={match[2]} target="_blank" rel="noreferrer">
        {match[1]}
      </a>
    ) : (
      part
    );
  });
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.button
      className={`project-card ${index === 0 ? 'project-card-featured' : ''}`}
      onClick={() => onOpen(project)}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.22 }}
    >
      <div className="project-image-wrap">
        <img
          src={project.cover}
          alt={`${project.title} preview`}
          loading="lazy"
        />
        <span className="view-project">
          View project <ArrowUpRight size={15} />
        </span>
        {/* <span className="project-index">{project.number}</span> */}
      </div>

      <div className="project-card-meta">
        <div>
          <p className="eyebrow">
            {project.category} <span>·</span> {project.year}
          </p>
          <h3>{project.title}</h3>
        </div>
        <ArrowUpRight className="card-arrow" size={21} />
      </div>

      <p className="project-summary">{project.description}</p>

      <div className="tag-row">
        {project.tools.slice(0, 4).map((tool) => (
          <span className="tag" key={tool}>
            {tool}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose, onMove }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [project?.id]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();

      if (event.key === 'ArrowRight') {
        setActiveImage((value) => (value + 1) % project.gallery.length);
      }

      if (event.key === 'ArrowLeft') {
        setActiveImage(
          (value) => (value - 1 + project.gallery.length) % project.gallery.length,
        );
      }
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, project]);

  if (!project) return null;

  const story = stories[project.id];

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) =>
        event.target === event.currentTarget && onClose()
      }
    >
      <motion.section
        className="project-modal"
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.99 }}
        transition={{ type: 'spring', damping: 27, stiffness: 240 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
      >
        <header className="modal-top">
          <span className="eyebrow">
            PROJECT: {project.title}  {/* / SELECTED WORK */}
          </span>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close project"
          >
            <X />
          </button>
        </header>

        <div className="modal-content">
          <div className="modal-gallery">
            <div className="gallery-main">
              <img
                src={project.gallery[activeImage] || project.cover}
                alt={`${project.title} screenshot ${activeImage + 1}`}
              />

              {project.gallery.length > 1 && (
                <>
                  <button
                    className="gallery-arrow prev"
                    onClick={() =>
                      setActiveImage(
                        (value) =>
                          (value - 1 + project.gallery.length) %
                          project.gallery.length,
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ArrowLeft />
                  </button>

                  <button
                    className="gallery-arrow next"
                    onClick={() =>
                      setActiveImage(
                        (value) => (value + 1) % project.gallery.length,
                      )
                    }
                    aria-label="Next image"
                  >
                    <ArrowRight />
                  </button>

                  <span className="gallery-count">
                    {String(activeImage + 1).padStart(2, '0')} /{' '}
                    {String(project.gallery.length).padStart(2, '0')}
                  </span>
                </>
              )}
            </div>

            {project.gallery.length > 1 && (
              <div className="gallery-thumbs">
                {project.gallery.map((src, index) => (
                  <button
                    key={src + index}
                    className={index === activeImage ? 'selected' : ''}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={src} alt={`Show screenshot ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {project.videos?.length > 0 && (
              <div className="video-section">
                <p className="eyebrow">
                  <Play size={12} /> VIDEO / PROCESS
                </p>
                <div className="video-grid">
                  {project.videos.map((id) => (
                    <div className="video-frame" key={id}>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${id}`}
                        title={`${project.title} video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {story && (
              <details className="story" key={project.id}>
                <summary className="eyebrow">
                  Behind the build <ChevronDown className="story-arrow" size={14} />
                </summary>
                {story.paragraphs.map((text) => (
                  <p key={text}>{withLinks(text)}</p>
                ))}
                {story.steps?.map((step) => (
                  <figure key={step.image}>
                    <img
                      src={step.image}
                      alt={step.caption || `${project.title} progress screenshot`}
                      loading="lazy"
                    />
                    {step.caption && <figcaption>{step.caption}</figcaption>}
                  </figure>
                ))}
              </details>
            )}

          </div>

          <aside className="modal-details">
            <p className="eyebrow">
              {project.category} <span>·</span> {project.year}
            </p>
            <h2>{project.title}</h2>
            <p className="modal-description">{project.description}</p>

            {project.note && (
              <p className="project-note">
                <Sparkles size={15} />
                {project.note}
              </p>
            )}

            <div className="detail-block">
              <span className="eyebrow">MY ROLE</span>
              <p>{project.role}</p>
            </div>

            <div className="detail-block">
              <span className="eyebrow">BUILT WITH</span>
              <div className="tag-row">
                {project.tools.map((tool) => (
                  <span className="tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  <SiGithub size={16} /> Source code <ExternalLink size={13} />
                </a>
              )}

              {project.links?.map((link) => (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  key={link.url}
                >
                  {link.label} <ExternalLink size={13} />
                </a>
              ))}
            </div>

            <div className="modal-next">
              <span className="eyebrow">KEEP EXPLORING</span>
              <button onClick={() => onMove(1)}>
                Next project <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </motion.section>
    </motion.div>
  );
}

function App() {
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState(null);

  const shown = useMemo(
    () =>
      projects.filter(
        (project) =>
          filter === 'All work' || project.category === filter,
      ),
    [filter],
  );

  const featured = projects.filter((project) => project.featured);
  const topProjects = featured.slice(0, 2);

  const gridProjects =
    filter === 'All work'
      ? shown.filter((project) => !topProjects.includes(project))
      : shown;

  const openNext = (direction) => {
    const index = projects.findIndex((project) => project.id === selected.id);
    setSelected(
      projects[(index + direction + projects.length) % projects.length],
    );
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
        <RocketLogo className="brand-logo" />
          <span>
            ROCKET<span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </a>

        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="availability" href="mailto:obinnangwu3@gmail.com">
          <span /> Available for opportunities <ArrowUpRight size={14} />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker">
              <span className="kicker-line" /> INDEPENDENT CREATIVE DEVELOPER
              <span className="hero-location">BASED IN NIGERIA</span>
            </p>

            <h1>
              I make digital
              <br />
              things <span className="accent-word">move.</span>
            </h1>

            <p className="hero-intro">
              I'm Charles — a developer exploring the space between games,
              software and visual experiences. I like turning curious ideas into
              things people can actually use and play.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="mailto:obinnangwu3@gmail.com">
                Let's talk <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <RocketArt />

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 — 04</span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / FEATURED WORK</p>
              <h2>
                Things I've <span className="muted-heading">made.</span>
              </h2>
            </div>
            <p className="section-aside">
              A mix of experiments, shipped projects
              <br />
              and things made just to learn.
            </p>
          </div>

          <div className="featured-grid">
            {featured.slice(0, 2).map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </div>

          <div className="work-toolbar">
            <div className="filter-list" role="group" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={filter === item ? 'active' : ''}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="project-count">
              {String(shown.length).padStart(2, '0')} PROJECTS
            </span>
          </div>

          <div className="project-grid">
            {gridProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
              <h2>
                Curious by <span className="muted-heading">default.</span>
              </h2>
            </div>
            
            
          </div>

          <div className="about-grid">
            <p className="about-lead">
              I enjoy building things that sit at the intersection of utility and
              creativity.
            </p>

            <div className="about-body">
              <p>
                My work moves between game development, software and 3D
                experiments. I enjoy the whole process; figuring out how
                something should work, making it feel right, and learning
                whatever is needed along the way.
              </p>
              <p>
                I've built games with Godot and LÖVE2D, experimented with web
                technologies and explored 3D modelling and animation in
                Blender. I also build mobile apps with React Native and
                 native Android (Java, Kotlin). I'm always looking for the next interesting problem to
                solve.
              </p>

              <div className="social-row">
                <a
                  href="https://github.com/Rocket-007"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SiGithub size={16} /> GitHub <ArrowUpRight size={13} />
                </a>
                <a
                  href="https://www.youtube.com/@rocket007"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SiYoutube size={16} /> YouTube{' '}
                  <ArrowUpRight size={13} />
                </a>
                <a href="https://rocket-007.itch.io" target="_blank" rel="noreferrer">
                  <SiItchdotio size={16} /> itch.io <ArrowUpRight size={13} />
                </a>
                <a href="https://www.linkedin.com/in/charles-ngwu-bbaaab292" target="_blank" rel="noreferrer">
                  <LinkedInIcon size={16} /> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href="mailto:obinnangwu3@gmail.com">
                  <Mail size={16} /> Email <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="toolbox">
            <span className="eyebrow">CURRENT TOOLBOX</span>
            <div className="toolbox-grid">
              {toolbox.map((group) => (
                <div className="toolbox-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <ul>
                    {group.tools.map(([name, Icon, color]) => (
                      <li key={name}>
                        <Icon size={18} color={color} aria-hidden="true" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / WHERE I'VE BEEN</p>
              <h2>
                Experience<span className="accent-dot">.</span>
              </h2>
            </div>
          </div>

          <div className="experience-list">
            {experience.map((job) => (
              <article key={job.title}>
                <span className="experience-date">{job.date}</span>
                <div>
                  <h3>{job.title}</h3>
                  <p className="experience-company">{job.company}</p>
                  <p>{job.summary}</p>
                  <div className="tag-row">
                    {job.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <span className="experience-type">{job.type}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <p className="eyebrow">04 / HAVE SOMETHING IN MIND?</p>
          <h2>
            Let's make
            <br />
            <span>something good.</span>
          </h2>
          <a className="contact-button" href="mailto:obinnangwu3@gmail.com">
            Get in touch <ArrowUpRight />
          </a>
          <div className="contact-foot">
            <span>CHARLES NGWU · CREATIVE DEVELOPER</span>
            <span>
             
            </span>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Charles Ngwu</span>
        <span>Designed &amp; built with care.</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            key={selected.id}
            //key="project-modal" // remove Modal flashing on_next_project
            project={selected}
            onClose={() => setSelected(null)}
            onMove={openNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
