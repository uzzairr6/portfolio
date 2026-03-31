const profile = {
  name: 'Uzair Shabir',
  title: 'Aspiring AI/ML Engineer',
  location: 'Jammu and Kashmir, India',
  summary:
    'Aspiring AI/ML engineer with hands-on experience in Python, Pandas, and practical machine learning workflows. I build data-driven products that turn raw signals into usable insight, from agricultural image classification to infant cry analysis.',
  email: 'bhatuxair111@gmail.com',
  github: 'https://github.com/uzzairr6',
  linkedin: 'https://linkedin.com/in/bhat-uzair-56444723a/',
  resumeHref: '/uzair shabir resume (2).pdf',
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'C', 'C++', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'AI / ML Toolkit',
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'Librosa', 'Flask', 'Jupyter Notebook'],
  },
  {
    title: 'Machine Learning',
    items: [
      'Supervised Learning',
      'Classification',
      'Model Evaluation',
      'Feature Engineering',
      'Dimensionality Reduction',
      'MFCC Feature Extraction',
    ],
  },
  {
    title: 'Platforms & Workflow',
    items: ['Git', 'GitHub', 'VS Code', 'Data Cleaning', 'Preprocessing', 'Visualization'],
  },
]

const profileMetrics = [
  { value: '2', label: 'featured AI/ML projects' },
  { value: '3', label: 'internships completed' },
  { value: '1', label: 'final-year AI product focus' },
]

const strengths = [
  'Machine learning prototypes grounded in real-world use cases',
  'Audio and image data preprocessing with practical feature extraction',
  'Full-stack implementation experience to turn models into usable products',
]

const projects = [
  {
    title: 'Potato Disease Classification',
    period: 'Aug 2025 - Nov 2025',
    stack: ['Python', 'TensorFlow/Keras', 'OpenCV', 'Flask', 'React.js', 'MySQL'],
    summary:
      'Built an AI-powered web application to detect potato leaf diseases early and help farmers reduce crop loss.',
    points: [
      'Trained a CNN model to classify Early Blight, Late Blight, and Healthy leaves from image datasets.',
      'Improved performance with augmentation, normalization, and noise reduction during preprocessing.',
      'Integrated a Flask API with a React frontend for real-time interaction and deployment-ready UX.',
    ],
    href: 'https://github.com/uzzairr6',
  },
  {
    title: 'Infant Cry Analysis Using Dimensionality Reduction',
    period: 'Jan 2026 - Mar 2026',
    stack: ['Python', 'NumPy', 'Librosa', 'Scikit-learn', 't-SNE', 'MFCC'],
    summary:
      'Analyzed infant cry recordings to surface acoustic patterns that can support interpretation of different cry states.',
    points: [
      'Extracted MFCC audio features from infant cry signals and prepared them for downstream analysis.',
      'Used t-SNE to visualize high-dimensional feature spaces and reveal meaningful clustering behavior.',
      'Handled preprocessing tasks such as segmentation, normalization, and noise reduction for cleaner inputs.',
    ],
    href: 'https://github.com/uzzairr6',
  },
]

const experience = [
  {
    role: 'AI/ML Intern',
    company: 'IIT Jammu',
    period: 'Jan 2026 - Mar 2026',
    location: 'Jammu, India',
    points: [
      'Developed a machine learning workflow for infant cry classification to distinguish different cry types.',
      'Applied t-SNE to visualize high-dimensional audio features and improve interpretability of the dataset.',
      'Performed audio preprocessing including MFCC extraction, normalization, and noise handling.',
    ],
  },
  {
    role: 'AI/ML Intern',
    company: 'Code Today',
    period: 'May 2025 - Jul 2025',
    location: 'Srinagar, India',
    points: [
      'Built practical Python skills for real-world data analysis and problem solving.',
      'Worked with Pandas and NumPy for data manipulation, preprocessing, and numerical computation.',
      'Strengthened foundations in data handling, model building, and evaluation techniques.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Edu-versity',
    period: 'Feb 2022 - Jan 2023',
    location: 'India',
    points: [
      'Developed and maintained web applications using modern frontend and backend technologies.',
      'Built responsive user interfaces with HTML, CSS, and React.js.',
      'Implemented backend logic and REST APIs using Node.js.',
    ],
  },
]

const certifications = [
  'Advanced Entrepreneurship & Skill Development Program (A-ESDP)',
  'Research Intern - IIT Jammu',
  'IP Awareness / Training Program - Government of India',
]

const education = {
  degree: 'B.Tech in Computer Science',
  school: 'Government College of Engineering and Technology, Safapora, Kashmir, India',
  note: 'Final Year Project: Potato Disease Classification',
}

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}`, detail: profile.email },
  { label: 'LinkedIn', href: profile.linkedin, detail: 'linkedin.com/in/bhat-uzair-56444723a' },
  { label: 'GitHub', href: profile.github, detail: 'github.com/uzzairr6' },
]

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  )
}

export function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--page-bg)] text-white">
      <div className="page-aura page-aura-top" />
      <div className="page-aura page-aura-bottom" />

      <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(7,10,24,0.72)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[var(--line)] bg-white/6 text-sm font-semibold tracking-[0.2em] text-[var(--accent)] shadow-[0_14px_30px_rgba(15,92,255,0.2)]">
              UZ
            </span>
            <span>
              <span className="block text-sm font-semibold text-white">Uzair Shabir</span>
              <span className="block text-xs uppercase tracking-[0.28em] text-white/45">
                AI/ML Portfolio
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-white/70 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <a href={profile.resumeHref} className="button-secondary hidden sm:inline-flex" download>
            Download Resume
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative mx-auto max-w-7xl px-5 pb-18 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div className="space-y-8">
              <div className="glass-panel reveal-card inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-white/72">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_18px_rgba(74,146,255,0.9)]" />
                Open to AI/ML jobs/internships
              </div>

              <div className="max-w-4xl">
                <p className="section-eyebrow">Aspiring AI/ML Engineer</p>
                <h1 className="hero-title">
                  Building practical machine learning experiences that turn raw data into
                  meaningful decisions.
                </h1>
                <p className="hero-copy">{profile.summary}</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="button-primary">
                  View Projects
                </a>
                <a href={profile.resumeHref} className="button-secondary" download>
                  Download Resume
                </a>
                <a href={`mailto:${profile.email}`} className="button-ghost">
                  Email Me
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {profileMetrics.map((metric) => (
                  <div key={metric.label} className="metric-card reveal-card">
                    <p className="text-3xl font-semibold text-white">{metric.value}</p>
                    <p className="mt-2 text-sm leading-6 text-white/65">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="hero-orbit hero-orbit-large" />
              <div className="hero-orbit hero-orbit-small" />
              <div className="glass-panel hero-panel reveal-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--accent-soft)]">
                      Profile Snapshot
                    </p>
                    <h2 className="mt-4 font-['Space_Grotesk',sans-serif] text-3xl font-semibold text-white">
                      {profile.name}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[var(--line)] bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-white/60">
                    {profile.location}
                  </span>
                </div>

                <div className="mt-8 grid gap-4">
                  {strengths.map((item) => (
                    <div key={item} className="signal-card">
                      <span className="signal-dot" />
                      <p className="text-sm leading-6 text-white/78">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="info-tile">
                    <span className="info-label">GitHub</span>
                    <span className="info-value">View code and project work</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="info-tile"
                  >
                    <span className="info-label">LinkedIn</span>
                    <span className="info-value">Connect for jobs/internships</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell">
          <SectionHeading
            eyebrow="About"
            title="A focused foundation in AI/ML with product-minded execution."
            copy="I enjoy solving practical problems with data, building the preprocessing pipeline, understanding the model behavior, and turning the result into a usable experience. My work combines machine learning curiosity with enough web engineering experience to present solutions in a real product format."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="glass-panel reveal-card p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                Professional Summary
              </p>
              <p className="mt-5 text-base leading-8 text-white/76 sm:text-lg">
                Aspiring AI/ML engineer with hands-on experience in Python, Pandas, and basic
                machine learning. Interested in data analysis, model building, and solving
                real-world problems while continuously learning through internships and applied
                projects.
              </p>
            </div>

            <div className="grid gap-5">
              <div className="glass-panel reveal-card p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                  Current Focus
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {[
                    'Machine Learning',
                    'Feature Engineering',
                    'Model Optimization',
                    'Model Evaluation',
                  ].map((focus) => (
                    <span key={focus} className="skill-pill">
                      {focus}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel reveal-card p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                  Working Style
                </p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  I like structured experimentation: clean the data, understand the feature space,
                  evaluate the model carefully, and present the result clearly for real users or
                  stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-shell">
          <SectionHeading
            eyebrow="Skills"
            title="Core tools for machine learning, data preparation, and product delivery."
            copy="The portfolio is centered on AI/ML readiness, while still showing the engineering breadth needed to ship complete solutions."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="glass-panel reveal-card p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-['Space_Grotesk',sans-serif] text-2xl font-semibold text-white">
                    {group.title}
                  </h3>
                  <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/45">
                    {group.items.length} items
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill skill-pill-animated">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell">
          <SectionHeading
            eyebrow="Projects"
            title="Featured AI/ML work with real-world relevance."
            copy="These projects show how I approach classification, preprocessing, visualization, and integration from model experimentation to user-facing delivery."
          />

          <div className="mt-10 grid gap-6">
            {projects.map((project) => (
              <article
                key={project.title}
                className="project-card reveal-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div>
                  <p className="section-eyebrow">{project.period}</p>
                  <h3 className="mt-4 font-['Space_Grotesk',sans-serif] text-3xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-5 text-base leading-8 text-white/72">{project.summary}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex text-sm font-semibold text-[var(--accent-soft)] transition hover:text-white"
                  >
                    View GitHub Profile
                  </a>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-3">
                    {project.stack.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {project.points.map((point) => (
                      <div key={point} className="signal-card">
                        <span className="signal-dot" />
                        <p className="text-sm leading-7 text-white/74">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell">
          <SectionHeading
            eyebrow="Experience"
            title="Internship experience across AI/ML and application development."
            copy="The strongest emphasis stays on machine learning work, while the web-development internship supports my ability to turn technical work into usable products."
          />

          <div className="mt-10 space-y-5">
            {experience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="timeline-card reveal-card">
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="section-eyebrow">{item.company}</p>
                      <h3 className="mt-3 font-['Space_Grotesk',sans-serif] text-2xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-2 text-sm text-white/56">{item.location}</p>
                    </div>
                    <span className="rounded-full border border-[var(--line)] bg-white/5 px-4 py-2 text-sm text-white/60">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {item.points.map((point) => (
                      <div key={point} className="signal-card">
                        <span className="signal-dot" />
                        <p className="text-sm leading-7 text-white/72">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="glass-panel reveal-card p-6 sm:p-8">
              <SectionHeading
                eyebrow="Certifications"
                title="Programs and recognitions that support the learning path."
                copy="Additional programs reinforce the technical and practical direction of the portfolio."
              />
              <div className="mt-8 grid gap-3">
                {certifications.map((item) => (
                  <div key={item} className="signal-card">
                    <span className="signal-dot" />
                    <p className="text-sm leading-7 text-white/74">{item}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-panel reveal-card p-6 sm:p-8">
              <SectionHeading
                eyebrow="Education"
                title="Academic foundation aligned with applied AI work."
                copy="Formal computer science study combined with an ML-focused final-year project gives the portfolio a clear technical base."
              />
              <div className="mt-8 rounded-[1.75rem] border border-[var(--line)] bg-white/[0.03] p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                  {education.degree}
                </p>
                <h3 className="mt-4 font-['Space_Grotesk',sans-serif] text-2xl font-semibold text-white">
                  {education.school}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/70">{education.note}</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section-shell pb-20 sm:pb-24">
          <div className="contact-panel reveal-card">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Contact</p>
              <h2 className="section-title">Ready for jobs/internships</h2>
              <p className="section-copy">
                If you are hiring for machine learning, data-driven product work, or an intern who
                can learn fast and build seriously, I would love to connect.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="contact-card"
                >
                  <span className="info-label">{item.label}</span>
                  <span className="mt-3 text-base leading-7 text-white">{item.detail}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
