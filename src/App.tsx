import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Internship from './components/Internship';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-[#030712] relative overflow-hidden">
        {/* Animated background layer */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 scan-lines opacity-40" />
        </div>
        <div className="relative z-10">
          <Navigation />
          <main>
            <Hero />
            <About />
            <Skills />
            <Internship />
            <Projects />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      </div>
    </>
  );
}

export default App;
