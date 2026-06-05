import { useEffect, useRef } from 'react';
import { Code2, Globe, Server, Database, Wrench, BookOpen } from 'lucide-react';
import { HexGridBackground } from './BackgroundElements';

const skillCategories = [
  {
    icon: Code2,
    title: 'Programming Languages',
    color: 'from-blue-500 to-blue-700',
    borderColor: 'border-blue-500/30',
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 80 },
      { name: 'C', level: 70 },
    ],
  },
  {
    icon: Globe,
    title: 'Frontend',
    color: 'from-violet-500 to-violet-700',
    borderColor: 'border-violet-500/30',
    iconColor: 'text-violet-400',
    bgColor: 'bg-violet-500/10',
    skills: [
      { name: 'React', level: 82 },
      { name: 'JavaScript', level: 80 },
      { name: 'HTML & CSS', level: 90 },
    ],
  },
  {
    icon: Server,
    title: 'Backend',
    color: 'from-cyan-500 to-cyan-700',
    borderColor: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 73 },
      { name: 'Flask', level: 70 },
    ],
  },
  {
    icon: Database,
    title: 'Databases',
    color: 'from-green-500 to-green-700',
    borderColor: 'border-green-500/30',
    iconColor: 'text-green-400',
    bgColor: 'bg-green-500/10',
    skills: [
      { name: 'MongoDB', level: 75 },
      { name: 'MySQL', level: 78 },
    ],
  },
  {
    icon: Wrench,
    title: 'Tools & IDEs',
    color: 'from-orange-500 to-orange-700',
    borderColor: 'border-orange-500/30',
    iconColor: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'VS Code', level: 90 },
      { name: 'Jupyter Notebook', level: 75 },
      { name: 'Eclipse', level: 65 },
    ],
  },
  {
    icon: BookOpen,
    title: 'Core Subjects',
    color: 'from-pink-500 to-pink-700',
    borderColor: 'border-pink-500/30',
    iconColor: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    skills: [
      { name: 'Data Structures', level: 82 },
      { name: 'DBMS', level: 80 },
      { name: 'Operating Systems', level: 75 },
      { name: 'Computer Networks', level: 72 },
    ],
  },
];

const colorMap: Record<string, string> = {
  'from-blue-500 to-blue-700': 'bg-gradient-to-r from-blue-500 to-blue-700',
  'from-violet-500 to-violet-700': 'bg-gradient-to-r from-violet-500 to-violet-700',
  'from-cyan-500 to-cyan-700': 'bg-gradient-to-r from-cyan-500 to-cyan-700',
  'from-green-500 to-green-700': 'bg-gradient-to-r from-green-500 to-green-700',
  'from-orange-500 to-orange-700': 'bg-gradient-to-r from-orange-500 to-orange-700',
  'from-pink-500 to-pink-700': 'bg-gradient-to-r from-pink-500 to-pink-700',
};

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
              (bar as HTMLElement).style.animationPlayState = 'running';
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (barsRef.current) observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060f24] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={barsRef}>
        {/* Hex grid */}
        <HexGridBackground />
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>What I know</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => {
            const Icon = category.icon;
            const barClass = colorMap[category.color];
            return (
              <div
                key={category.title}
                className={`reveal glass rounded-2xl p-6 glass-hover border ${category.borderColor} delay-${(catIdx % 3) * 100 + 100}`}
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl ${category.bgColor} border ${category.borderColor} flex items-center justify-center`}>
                    <Icon size={18} className={category.iconColor} />
                  </div>
                  <h3 className="text-base font-bold text-slate-200">{category.title}</h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
                        <span className={`text-xs font-mono font-semibold ${category.iconColor}`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden relative">
                        <div
                          className={`h-full rounded-full skill-bar-fill ${barClass} shadow-lg`}
                          style={{
                            width: `${skill.level}%`,
                            animationPlayState: 'paused',
                            animationDuration: '1.2s',
                            animationTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: `0 0 15px ${barClass === 'bg-gradient-to-r from-blue-500 to-blue-700' ? 'rgba(59, 130, 246, 0.6)' : 'rgba(96, 165, 250, 0.4)'}`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
