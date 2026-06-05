import { useEffect, useRef } from 'react';
import { User, Target, Lightbulb, Rocket } from 'lucide-react';
import { CircuitBoard } from './BackgroundElements';

const highlights = [
  { icon: Target, title: 'Goal-Oriented', desc: 'Focused on building real-world solutions that make an impact.' },
  { icon: Lightbulb, title: 'Innovative Thinker', desc: 'Combining AI/ML with web technologies to solve complex problems.' },
  { icon: Rocket, title: 'Fast Learner', desc: 'Constantly evolving through projects, internships, and hands-on learning.' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1f] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Circuit board background */}
        <CircuitBoard />
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>Get to know me</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Avatar / Visual */}
          <div className="reveal-left flex flex-col items-center lg:items-start">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 mb-8">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500 p-1 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="w-full h-full rounded-full bg-[#030712]" />
              </div>
              {/* Inner avatar */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img
                    src="/cp_cp.jpeg"
                    alt="Sinchana C P - Professional developer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600/30 to-violet-600/30" />
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-blue-500/30">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200">Open to Work</span>
              </div>
            </div>

            {/* Info pills */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                { label: 'B.Tech CSE', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
                { label: 'Srinivas University', color: 'text-violet-400 border-violet-500/30 bg-violet-500/10' },
                { label: 'CGPA: 9.17', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
                { label: 'Batch 2024–2028', color: 'text-green-400 border-green-500/30 bg-green-500/10' },
              ].map(({ label, color }) => (
                <span key={label} className={`px-3 py-1 rounded-full text-xs font-semibold border ${color}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Content */}
          <div className="reveal-right space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <User size={18} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Who am I?</h3>
            </div>

            <p className="text-slate-400 leading-relaxed text-base">
              I am a motivated Computer Science student with strong interests in{' '}
              <span className="text-blue-400 font-medium">Artificial Intelligence</span>,{' '}
              <span className="text-violet-400 font-medium">Machine Learning</span>, and{' '}
              <span className="text-cyan-400 font-medium">Full Stack Web Development</span>. I enjoy solving
              real-world problems through technology and continuously improving my technical skills through
              projects, internships, and practical learning experiences.
            </p>

            <p className="text-slate-400 leading-relaxed text-base">
              With a strong academic record of <span className="text-white font-semibold">9.17 CGPA</span> and
              hands-on experience from my internship at{' '}
              <span className="text-blue-400 font-medium">Zephyre Technologies</span>, I bring both theoretical
              knowledge and practical skills to every project I undertake.
            </p>

            {/* Highlight cards */}
            <div className="grid gap-4 mt-6">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="glass rounded-xl p-4 flex items-start gap-4 glass-hover border border-slate-700/50">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200 text-sm mb-0.5">{title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
