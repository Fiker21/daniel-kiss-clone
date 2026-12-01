import "./index.css";

import Hero from "./components/Hero";

import Intro from "./sections/Intro";
import Skills from "./sections/skills";
import Works from "./sections/works";
import Experience from "./sections/Experience";
import Awards from "./sections/Awards";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Hero />

      <main>
        
        <Intro />
        <Skills />
        <Works />
        <Experience />
        <Awards />
        <Contact />
      </main>
    </>
  );
}

export default App;
