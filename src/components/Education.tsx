import { useEffect, useRef } from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech – Computer Science',
    institution: 'Srinivas University',
    period: '2024 – 2028',
    score: '9.17 CGPA',
    scoreType: 'CGPA',
    status: 'Pursuing',
    statusColor: 'text-green-400 border-green-500/30 bg-green-500/10',
    icon: GraduationCap,
    gradient: 'from-blue-500 to-violet-500',
    borderColor: 'border-blue-500/30',
    desc: 'Pursuing B.Tech in Computer Science with a specialization in AI/ML and Full Stack Development. Consistent academic excellence throughout.',
    highlights: ['AI & Machine Learning', 'Full Stack Development', 'Data Structures & Algorithms', 'DBMS & Operating Systems'],
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: "Bhandarkars' PU College",
    period: '2022 – 2024',
    score: '80.5%',
    scoreType: 'Percentage',
    status: 'Completed',
    statusColor: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    icon: Award,
    gradient: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/30',
    desc: 'Completed PUC with Computer Science stream, achieving strong results and building foundational knowledge in mathematics and sciences.',
    highlights: ['Computer Science', 'Mathematics', 'Physics', 'Science Stream'],
  },
  {
    degree: 'SSLC (Class X)',
    institution: 'Sri Venkatramana English Medium School',
    period: '2021 – 2022',
    score: '90.85%',
    scoreType: 'Percentage',
    status: 'Completed',
    statusColor: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    icon: Award,
    gradient: 'from-violet-500 to-pink-500',
    borderColor: 'border-violet-500/30',
    desc: 'Achieved exceptional results in SSLC with 90.85%, demonstrating consistent academic excellence and strong foundational skills.',
    highlights: ['Mathematics', 'Science', 'English', 'Top Performer'],
  },
];

export default function Education() {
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
    <section id="education" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#050d1f] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>Academic Journey</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            <span className="gradient-text">Education</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 timeline-line hidden sm:block" />

          <div className="space-y-8">
            {education.map((edu, i) => {
              const Icon = edu.icon;
              return (
                <div
                  key={i}
                  className={`reveal sm:pl-20 delay-${i * 200}`}
                >
                  {/* Timeline dot */}
                  <div className="hidden sm:flex absolute left-4 w-8 h-8 rounded-full bg-gradient-to-br ${edu.gradient} items-center justify-center border-2 border-[#030712] shadow-lg"
                    style={{ top: `${i === 0 ? '2rem' : 'auto'}`, marginTop: i > 0 ? `${i * 2}rem` : '0' }}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${edu.gradient} flex items-center justify-center border-4 border-[#030712] shadow-lg`}>
                      <Icon size={14} className="text-white" />
                    </div>
                  </div>

                  <div className={`glass rounded-2xl p-6 sm:p-8 border ${edu.borderColor} glass-hover relative overflow-hidden`}>
                    {/* Glow */}
                    <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${edu.gradient} opacity-5 rounded-full blur-2xl pointer-events-none`} />

                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 relative z-10">
                      {/* Mobile icon */}
                      <div className={`sm:hidden w-10 h-10 rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={18} className="text-white" />
                      </div>

                      <div className="flex-1">
                        {/* Top row */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                          <div>
                            <h3 className="text-xl font-black text-white">{edu.degree}</h3>
                            <p className={`text-sm font-semibold bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent mt-0.5`}>
                              {edu.institution}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${edu.statusColor}`}>
                              {edu.status}
                            </span>
                            <div className={`text-xl font-black bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent`}>
                              {edu.score}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                          <Calendar size={13} />
                          {edu.period}
                        </div>

                        <p className="text-slate-400 text-sm leading-relaxed mb-4">{edu.desc}</p>

                        {/* Highlights */}
                        <div className="flex flex-wrap gap-2">
                          {edu.highlights.map((h) => (
                            <span
                              key={h}
                              className="tech-tag px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/60 border border-slate-700"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
