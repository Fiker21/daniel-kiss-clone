
import { ArrowDown } from "lucide-react";

function Hero() {
  const socials = [
    { name: "LINKEDIN", url: "https://www.linkedin.com/in/danielkiss-web-development/" },
    { name: "WORDPRESS", url: "https://profiles.wordpress.org/wpkoithemes/" },
    { name: "BEHANCE", url: "https://www.behance.net/wpkoi" },
  ];

  const navigation = [
    { number: "01", name: "INTRODUCE", link: "#intro" },
    { number: "02", name: "SKILLS", link: "#skills" },
    { number: "03", name: "WORKS", link: "#works" },
    { number: "04", name: "AWARDS", link: "#awards" },
    { number: "05", name: "CONTACT", link: "#contact" },
  ];

  return (
    <section className="hero-wrapper" id="home">

      {/* HEADER */}
      <header className="hero-header">
        <div className="header-brand">
          <p className="brand-title">CODE / MOTION / WEBGL</p>
          <p className="brand-subtitle">
            INDEX - PORTFOLIO / 2026
          </p>
        </div>

        <nav className="navbar">
          {navigation.map((item) => (
            <a href={item.link} key={item.number}>
              <span>{item.number}</span> {item.name}
            </a>
          ))}

          <button className="language">HU</button>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="hero-main">

        <div className="hero-name-area">
          <p className="hero-tagline">
            <span className="tagline-arrow">↙</span>
            I MAKE THE WEB MISBEHAVE
          </p>

          <h1 className="hero-title">
            DANIEL <span>KISS</span>
          </h1>

          <div className="name-underline"></div>

          <a href="#intro" className="keep-digging">
            <ArrowDown size={16} />
            <span>KEEP DIGGING</span>
          </a>
        </div>

        {/* PORTRAIT */}
        <div className="hero-portrait-area">
        

          <img
            className="hero-portrait"
            src="https://danielkiss.vercel.app/daniel.jpg"
            alt="Daniel Kiss portrait"
          />

    

         <div className="portrait-socials">
  <a
    href="https://www.linkedin.com/in/danielkiss-web-development/"
    target="_blank"
    rel="noopener noreferrer"
  >
    LINKEDIN ↗
  </a>

  <a
    href="https://profiles.wordpress.org/wpkoithemes/"
    target="_blank"
    rel="noopener noreferrer"
  >
    WORDPRESS ↗
  </a>

  <a
    href="https://www.behance.net/wpkoi"
    target="_blank"
    rel="noopener noreferrer"
  >
    BEHANCE ↗
  </a>
</div>
        </div>

      </main>
    </section>
  );
}

export default Hero;
