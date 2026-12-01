
function Works() {
  const projects = [
    "KALPITA / ELECTRO",
    "HRASVA / NEXUS",
    "MADHURA / HAVE FUN",
    "PLUTA / INSPIRATION",
    "PRAKATA / MAKE NOISE",
    "TRIPTI / MOTIVATION",
    "SUGUPTA / EUPHORIA"
  ];

  return (
    <section className="section" id="works">
      <p className="eyebrow">03 / SELECTED WORKS</p>
      <h2>MADE SOME.<br />BROKE SOME...</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project}>
            <span>0{index + 1}</span>
            <h3>{project}</h3>
            <p>CREATIVE WEB EXPERIENCE</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Works;
