import { useEffect, useRef } from 'react';
import { Briefcase, CheckCircle2, Calendar, MapPin, Building2 } from 'lucide-react';

const responsibilities = [
  'Developed responsive web applications with modern UI/UX design principles.',
  'Worked on full-stack frontend and backend development using React and Node.js.',
  'Integrated databases (MongoDB) and RESTful APIs into web applications.',
  'Followed software development lifecycle (SDLC) practices and agile methodologies.',
  'Collaborated on project implementation, testing, and deployment workflows.',
];

export default function Internship() {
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
    <section id="internship" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1f] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>Work Experience</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            <span className="gradient-text">Internship</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        {/* Card */}
        <div className="reveal">
          <div className="glass rounded-3xl p-8 sm:p-10 border border-blue-500/20 relative overflow-hidden card-tilt">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Tech corner indicator */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-400 opacity-50" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-violet-400 opacity-50" />
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0 glow-blue shadow-xl">
                  <Building2 size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="text-2xl font-black text-white">Full Stack Web Development Intern</h3>
                    <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold">
                      Completed
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex items-center gap-1.5 text-blue-400 text-sm font-semibold">
                      <Briefcase size={14} />
                      Zephyr Technologies
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                      <MapPin size={14} />
                      Mangalore, Karnataka
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                      <Calendar size={14} />
                      2026
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="section-divider mb-8" />

              {/* Description */}
              <p className="text-slate-400 mb-8 leading-relaxed">
                Gained hands-on industry experience in full-stack web development at Zephyr Technologies,
                working on real-world applications using the MERN stack. Contributed to building the
                Event Management System that is live and functional.
              </p>

              {/* Responsibilities */}
              <div>
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className="w-4 h-px bg-blue-500" />
                  Key Responsibilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {responsibilities.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/50"
                    >
                      <CheckCircle2 size={16} className="text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8">
                {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'HTML/CSS', 'JavaScript', 'SDLC'].map((tag) => (
                  <span
                    key={tag}
                    className="tech-tag px-3 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
