import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MD</div>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1>Hi, I'm</h1>

        <h2>Madhumitha Dharshini S</h2>

        <h3>Aspiring Software Developer</h3>

        <p>
          Java • Spring Boot • React • AI & Data Science
        </p>

        <div className="buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a
            href="YOUR_RESUME_LINK"
            className="btn2"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I'm a B.Tech Artificial Intelligence and Data Science student at
          Sri Krishna College of Engineering and Technology with a CGPA of
          8.71. I enjoy building scalable software using Java, Spring Boot,
          React, and MySQL while continuously improving my Data Structures
          and Algorithms skills.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="skills">

          <div>Java</div>
          <div>C++</div>
          <div>Python</div>
          <div>Spring Boot</div>
          <div>React</div>
          <div>MySQL</div>
          <div>Git</div>
          <div>GitHub</div>
          <div>REST API</div>
          <div>DSA</div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">

        <h2>Projects</h2>

        <div className="card">
          <h3>Personal Blogging Platform</h3>
          <p>Java | Spring Boot | MySQL</p>
        </div>

        <div className="card">
          <h3>Alumni Management System</h3>
          <p>React | Spring Boot | MySQL</p>
        </div>

        <div className="card">
          <h3>Smart Community Health Monitoring</h3>
          <p>Python | Machine Learning</p>
        </div>

        <div className="card">
          <h3>Tanglewoods IoT Project</h3>
          <p>IoT</p>
        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="section">

        <h2>Contact</h2>

        <p>Email : madhumithadharshinis@gmail.com</p>

        <p>Phone : +91 8438072154</p>

        <p>
          GitHub :
          github.com/MADHUMITHADHARSHINIS
        </p>

        <p>
          LinkedIn :
          linkedin.com/in/madhumitha-dharshini-s-4699a6346
        </p>

      </section>

      <footer>
        © 2026 Madhumitha Dharshini S
      </footer>

    </>
  );
}

export default App;