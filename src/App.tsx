import profilePhoto from "./assets/profile.jpg";
import "./App.css";

function App() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">
          Khushi R
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">SOFTWARE ENGINEER</p>

          <h1>
            Hi, I'm <span>Khushi R</span>
          </h1>

          <h2>Software Engineering | Backend Development | Data Analytics</h2>

          <p className="intro">
            I enjoy building software solutions, working with data, and
            exploring technologies that solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={profilePhoto} alt="Khushi R." />
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about-section">
        <p className="eyebrow">01 / BACKGROUND</p>
        <h2>A little about me</h2>

        <h3>Curious about what happens behind the interface.</h3>

        <p className="about-description">
          I'm pursuing a B.Tech in Computer Science Engineering at Alliance
          University, specializing in Data Analytics, with graduation expected
          in 2027. My interests span services and APIs, data pipelines, and
          applied intelligence.
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="section experience-section">
        <p className="eyebrow">02 / IN PRACTICE</p>
        <h2>Experience</h2>

        <div className="experience-card">
          <h3>Azuga Telematics Pvt Ltd</h3>
          <p className="job-role">Software Engineer Apprentice</p>

          <p className="experience-intro">
            Working with Node.js and TypeScript services, tracing application
            workflows across controllers, services, routes, and database
            interactions.
          </p>

          <div className="experience-grid">
            <div>
              <h4>Cloud & observability</h4>
              <p>
                Dash0 integration for AWS Lambda, environment-specific
                configurations, and Lumigo monitoring updates.
              </p>
            </div>

            <div>
              <h4>Security & collaboration</h4>
              <p>
                Dependency vulnerability remediation with Snyk, GitLab
                workflows, merge requests, and code reviews.
              </p>
            </div>

            <div>
              <h4>Architecture & documentation</h4>
              <p>
                High-Level Design, Video Telematics architecture, and technical
                workflow documentation.
              </p>
            </div>

            <div>
              <h4>Event-driven systems</h4>
              <p>
                Working with AWS Lambda, Amazon SQS, Amazon EventBridge, and
                Amazon MSK workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects-section">
        <p className="eyebrow">03 / WHAT I'VE BUILT</p>
        <h2>Projects</h2>

        <div className="project-grid">
          <div className="content-card">
            <h3>SupplyPulse</h3>
            <p>
              A data engineering and machine learning project focused on product
              recommendations, demand forecasting, and delivery risk prediction
              using approximately 1.2 million records.
            </p>
            <p className="tech">Kafka · PySpark · Docker · Machine Learning</p>
          </div>

          <div className="content-card">
            <h3>Carelith</h3>
            <p>
              A healthcare records management application with Admin, Doctor,
              and Patient roles, OTP verification, and cloud-based file storage.
            </p>
            <p className="tech">Python · Django · PostgreSQL · Cloudinary</p>
          </div>

          <div className="content-card">
            <h3>AI-Driven Cyber Threat Intelligence System</h3>
            <p>
              An in-progress project combining intrusion detection, threat
              intelligence, and AI-generated incident reports to support
              cybersecurity analysis.
            </p>
            <p className="tech">
              Python · FastAPI · React · Machine Learning · RAG
            </p>
          </div>

          <div className="content-card">
            <h3>Instacart Future Order Prediction</h3>
            <p>
              A machine learning project focused on predicting customer grocery
              reorders by analysing purchasing behaviour and identifying product
              preferences and customer segments.
            </p>
            <p className="tech">
              Python · Pandas · Scikit-learn · Machine Learning
            </p>
          </div>
        </div>
      </section>
      <section id="skills" className="section skills-section">
        <p className="eyebrow">04 / SKILLS</p>
        <h2>Technical toolkit</h2>

        <div className="skill-categories">
          <div>
            <h3>Languages</h3>
            <p>Python · SQL · JavaScript · TypeScript</p>
          </div>

          <div>
            <h3>Backend & databases</h3>
            <p>
              Node.js · Express.js · Django · FastAPI · PostgreSQL · MySQL ·
              Redis
            </p>
          </div>

          <div>
            <h3>Data & analytics</h3>
            <p>Pandas · Excel · Power BI · Kafka · PySpark · Streamlit</p>
          </div>

          <div>
            <h3>Machine learning</h3>
            <p>Scikit-learn · XGBoost</p>
          </div>

          <div>
            <h3>API development & authentication</h3>
            <p>REST APIs · Postman · JWT</p>
          </div>

          <div>
            <h3>Cloud & DevOps</h3>
            <p>AWS Lambda · Docker · Kubernetes</p>
          </div>

          <div>
            <h3>Monitoring & security tools</h3>
            <p>Dash0 · Lumigo · Snyk</p>
          </div>

          <div>
            <h3>Data engineering</h3>
            <p>ETL / ELT · Data Pipelines</p>
          </div>

          <div>
            <h3>Tools & version control</h3>
            <p>Git · GitLab</p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section certifications-section">
        <p className="eyebrow">05 / CONTINUOUS LEARNING</p>
        <h2>Certifications & training</h2>

        <p className="cert-intro">
          Continuously building technical knowledge through industry-recognized
          certifications and professional learning.
        </p>

        <div className="cert-grid">
          <div className="cert-card">
            <h3>Azure AI Fundamentals</h3>
            <p className="cert-issuer">Microsoft</p>
            <p>Issued June 18, 2025</p>
            <a
              href="/certificates/Microsoft Azure AI Fundamentals.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <h3>OCI 2025 Certified AI Foundations Associate</h3>
            <p className="cert-issuer">Oracle</p>
            <p>Issued June 19, 2026 · Valid to June 19, 2028</p>
            <a
              href="/certificates/Oracle Certificate.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <h3>Data Analytics Job Simulation</h3>
            <p className="cert-issuer">Deloitte / Forage</p>
            <p>Completed April 11, 2026</p>
            <a
              href="/certificates/deloitte forage certificate.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <h3>Introduction to Database Systems</h3>
            <p className="cert-issuer">NPTEL, IIT Madras</p>
            <p>Jan–Apr 2025 · Score: 48%</p>
            <a
              href="/certificates/NPTEL25CS40S24220141604323668.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <h3>Introduction to Machine Learning</h3>
            <p className="cert-issuer">NPTEL, IIT Madras</p>
            <p>Jul–Sep 2025 · Score: 67%</p>
            <a
              href="/certificates/NPTEL25CS149S23210043509186215.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <h3>Compiler Design</h3>
            <p className="cert-issuer">NPTEL, IIT Madras</p>
            <p>Jan–Apr 2026 · Score: 56%</p>
            <a
              href="/certificates/NOC26CS56S228530039104819140.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate ↗
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <p className="eyebrow">06 / LET'S CONNECT</p>

        <h2>Let's work together.</h2>

        <p className="contact-intro">
          I'm open to new opportunities, professional collaborations, and
          meaningful projects. Feel free to reach out.
        </p>

        <div className="contact-details">
          <div className="contact-item">
            <span>Email</span>
            <a href="mailto:khushiprajapath19@gmail.com">
              khushiprajapath19@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>Phone</span>
            <a href="tel:+919483453779">+91 9483453779</a>
          </div>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/Khushiprajapath63"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/khushi-r-bab389317"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Khushi R. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
