import { useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Hero3D from './components/Hero3D';

export default function App() {
  // Refs shared with the 3D scene — updated by scroll/mouse listeners,
  // read inside useFrame for smooth lerp-based rotation.
  const scrollData = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollData.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;

      // The scene belongs to the hero, so it hands the page over to the
      // content as the hero scrolls away. Written straight to the style to
      // keep a per-scroll-event value out of React's render path.
      if (sceneRef.current) {
        const exit = Math.min(window.scrollY / (window.innerHeight * 0.85), 1);
        sceneRef.current.style.opacity = String(1 - exit);
      }
    };
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
      <div className="relative">
        <div ref={sceneRef} className="fixed inset-0 z-0">
          <Hero3D scrollData={scrollData} mouse={mouse} />
        </div>

        <div className="relative z-10">
          <Navbar />
          <Hero />

          {/* Everything past the hero rides on an opaque page surface, so the
              planet stays a hero backdrop instead of sitting under body text.
              The gradient lip overlaps the base of the hero and dissolves the
              scene into the page, hiding the seam between 3D and flat content. */}
          <div className="relative bg-bg">
            <div className="pointer-events-none absolute inset-x-0 -top-40 h-40 bg-gradient-to-b from-transparent to-bg" />
            <About />
            <Projects />
            <Skills />
            <Footer />
          </div>
        </div>
      </div>
  );
}