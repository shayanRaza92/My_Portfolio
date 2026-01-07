import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="app">
      <header style={{ padding: '0 40px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', width: '100%', top: 0, zIndex: 100, background: 'rgba(10, 25, 47, 0.85)', backdropFilter: 'blur(10px)', transition: 'all 0.3s' }}>
        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '24px', fontWeight: 'bold', border: '2px solid var(--accent)', padding: '5px 10px', borderRadius: '4px' }}>SR</div>
        <Navbar />
      </header>

      <main>
        <Hero />
        <div id="about"> {/* Shared with Experience or Hero? For now separating logic */} </div>
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
