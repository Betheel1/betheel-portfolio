
import "./App.css";

const projects = [
  {
    number: "01",
    title: "Wellness Wisdom Blog",
    category: "Frontend Development",
    description:
      "A responsive wellness blog featuring articles, categories, featured content and search functionality.",
    technologies: ["React", "Vite", "CSS", "JavaScript"],
    link: "https://my-well-blog-site.netlify.app/",
    github: "https://github.com/Betheel1/Well-Blog",
  },
  {
    number: "02",
    title: "Educational Chat Application",
    category: "Web Application",
    description:
      "An educational messaging platform designed with chat rooms and interactive messaging functionality.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    link: "https://education-chat-app.vercel.app/",
    github: "",
  },
  {
    number: "03",
    title: "Zemenay Web Redesign",
    category: "Website Redesign",
    description:
      "A modern website redesign focused on clean layouts, responsive navigation and improved user experience.",
    technologies: ["React", "Vite", "CSS", "JavaScript"],
    link: "",
    github: "https://github.com/Betheel1/Zemenay-Web",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Git & GitHub",
  "Responsive Design",
  "REST APIs",
  "Node.js Basics",
  "MongoDB Basics",
  "UI/UX Design",
];

function App() {
  return (
    <>
      {/* Navigation */}
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo">
            PORTFOLIO<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="nav-contact">
              Let's Talk ↗
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="container hero-content">
            <div className="hero-text">
              <p className="eyebrow">
                COMPUTER SCIENCE GRADUATE
              </p>

              <h1>
                Hello, I'm <span>Betty.</span>
                <br />
                A Web Developer.
              </h1>

              <p className="hero-description">
                I create modern, responsive and user-friendly
                web experiences through thoughtful design
                and frontend development.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-primary">
                  Explore My Work ↗
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>

              <div className="hero-socials">
                <a href="https://github.com/Betheel1" target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <span>•</span>
                <a href="#contact">Get in touch ↗</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-card">
                <div className="visual-top">
                  <span>MY CREATIVE SPACE</span>
                  <span>✳</span>
                </div>
                <div className="visual-symbol">&lt;/&gt;</div>
                <h2>Design.</h2>
                <h2>Develop.</h2>
                <h2 className="visual-highlight">Create.</h2>
                <p>
                  Turning ideas into meaningful digital
                  experiences.
                </p>
                <div className="visual-bottom">
                  <span>WEB DEVELOPMENT</span>
                  <span>2026</span>
                </div>
              </div>
              <div className="floating-note">
                <span>✦</span> Always learning, always creating.
              </div>
            </div>
          </div>

          <div className="hero-bottom container">
            <span>BASED IN ETHIOPIA</span>
            <span>FRONTEND DEVELOPMENT · UI/UX</span>
          </div>
        </section>

        {/* About */}
        <section className="section about-section" id="about">
          <div className="container">
            <p className="section-label">01 — ABOUT ME</p>

            <div className="about-grid">
              <h2 className="section-heading">
                Building digital
                <br />
                experiences with
                <br />
                <span>purpose.</span>
              </h2>

              <div className="about-content">
                <p>
                  I am a Computer Science graduate with
                  a strong interest in web development,
                  particularly frontend development and
                  user interface design.
                </p>
                <p>
                  I enjoy transforming ideas into
                  functional, accessible and visually
                  appealing websites using modern web
                  technologies.
                </p>
                <p>
                  I also have foundational knowledge of
                  backend development, APIs and databases,
                  and I am continuously improving my skills
                  through practical projects and learning.
                </p>
                <a href="#contact" className="text-link">
                  Let's connect ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section skills-section" id="skills">
          <div className="container">
            <p className="section-label">02 — MY EXPERTISE</p>
            <h2 className="section-heading">
              Skills & <span>Technologies.</span>
            </h2>
            <p className="section-intro">
              Tools and technologies I use to bring
              web experiences to life.
            </p>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <span>0{index + 1}</span>
                  <h3>{skill}</h3>
                  <span className="skill-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <p className="section-label">03 — SELECTED WORK</p>

            <div className="projects-heading">
              <h2 className="section-heading">
                Featured <span>Projects.</span>
              </h2>
              <p>
                A selection of projects that reflect
                my learning, creativity and development skills.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-preview">
                    <span>PROJECT {project.number}</span>
                    <div className="preview-symbol">&lt;/&gt;</div>
                    <span className="preview-category">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tech-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer">
                          Live Website ↗
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="academic-project">
              <div>
                <p className="section-label">ACADEMIC PROJECT</p>
                <h3>Smart Project Title Similarity Detection Platform</h3>
                <p>
                  A web-based platform developed to help identify
                  similarities between student project titles
                  using natural language processing.
                </p>
                <div className="tech-list">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                  <span>Python NLP</span>
                </div>
              </div>
              <span className="academic-icon">&lt;/&gt;</span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact-section" id="contact">
          <div className="container contact-content">
            <p className="section-label">04 — GET IN TOUCH</p>
            <h2>
              Have a project
              <br />
              in <span>mind?</span>
            </h2>
            <p>
              I'm open to web development opportunities,
              collaborations and meaningful projects.
              Let's connect!
            </p>

            <a
              href="mailto:your-email@example.com"
              className="btn btn-light"
            >
              Send Me an Email ↗
            </a>

            <div className="contact-socials">
              <a href="https://github.com/Betheel1" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">
            PORTFOLIO<span>.</span>
          </a>
          <p>Designed & developed with care.</p>
          <p>© 2026 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
