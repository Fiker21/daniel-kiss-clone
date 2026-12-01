
function Skills() {
  const skills = [
    ["01", "CREATIVE & MOTION", "GSAP · THREE.JS · WEBGL · MOTION"],
    ["02", "WORDPRESS DEVELOPMENT", "WORDPRESS · THEMES · PLUGINS"],
    ["03", "WEB DEVELOPMENT", "PHP · JAVASCRIPT · CSS · HTML"],
    ["04", "DESIGN & PRODUCT", "UI / UX · WEB DESIGN · PRODUCT DEVELOPMENT"]
  ];

  return (
    <section className="section" id="skills">
      <p className="eyebrow">02 / SKILLS</p>
      {skills.map(([number, title, details]) => (
        <div className="skill-row" key={number}>
          <span>{number}</span>
          <div>
            <h3>{title}</h3>
            <p>{details}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;
