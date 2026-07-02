function Hero() {
  return (
    <section className="hero" id="home">
      <p className="hello">👋 Hello, I'm</p>

      <h1>Madhumitha Dharshini S</h1>

      <h2>Aspiring Software Developer</h2>

      <p className="tagline">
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
  );
}

export default Hero;