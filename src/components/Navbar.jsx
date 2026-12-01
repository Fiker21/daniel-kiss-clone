
function Navbar() {
  const links = [
    { name: "01 INTRODUCE", id: "intro" },
    { name: "02 SKILLS", id: "skills" },
    { name: "03 WORKS", id: "works" },
    { name: "04 AWARDS", id: "awards" },
    { name: "05 CONTACT", id: "contact" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        DK<span>®</span>
      </a>

      <div className="nav-links">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.name}
          </a>
        ))}
      </div>

      <button className="language">EN</button>
    </nav>
  );
}

export default Navbar;
