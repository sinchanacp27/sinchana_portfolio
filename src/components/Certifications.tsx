import { useEffect, useRef } from 'react';
import { Award, CheckCircle2, Trophy, Star } from 'lucide-react';

const certifications = [
  {
    title: 'Front-End Technologies',
    issuer: 'IBM',
    icon: '🎓',
    color: 'from-blue-500 to-blue-700',
    borderColor: 'border-blue-500/30',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
    desc: 'Certified in modern front-end web development technologies including HTML, CSS, JavaScript, and React fundamentals.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React Basics'],
  },
  {
    title: 'Data Visualization',
    issuer: 'IBM',
    icon: '📊',
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/30',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
    desc: 'Certified in data visualization techniques, tools, and best practices for presenting insights effectively.',
    skills: ['Data Analysis', 'Charts & Graphs', 'Visualization Tools', 'Data Storytelling'],
  },
  {
    title: 'Software Foundations using C',
    issuer: 'Ethnotech Academy',
    icon: '💻',
    color: 'from-violet-500 to-violet-700',
    borderColor: 'border-violet-500/30',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
    desc: 'Completed comprehensive training in software programming fundamentals using the C language, covering core CS concepts.',
    skills: ['C Programming', 'Algorithms', 'Memory Management', 'Problem Solving'],
  },
];

const achievements = [
  {
    title: 'Deloitte Technology Job Simulation',
    subtitle: 'Virtual Work Experience',
    icon: Trophy,
    color: 'text-yellow-400',
    borderColor: 'border-yellow-500/30',
    bgColor: 'bg-yellow-500/10',
    points: [
      'Completed Deloitte Technology Job Simulation program.',
      'Solved real-world business scenarios through virtual simulation exercises.',
      'Applied debugging, software development, and analytical problem-solving skills.',
    ],
  },
];

export default function Certifications() {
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
    <section id="certifications" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060f24] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Certifications Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>What I've earned</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            <span className="gradient-text">Certifications</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        {/* Cert Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`reveal glass rounded-2xl p-6 border ${cert.borderColor} glass-hover delay-${i * 100 + 100} group`}
            >
              {/* Top bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${cert.color} rounded-t-sm mb-5`} />

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl ${cert.iconBg} border ${cert.borderColor} flex items-center justify-center text-2xl`}>
                  {cert.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-base leading-tight">{cert.title}</h3>
                  <div className={`flex items-center gap-1.5 mt-0.5`}>
                    <Award size={12} className={cert.iconColor} />
                    <span className={`text-xs font-semibold ${cert.iconColor}`}>{cert.issuer}</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mb-4">{cert.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span key={skill} className="tech-tag px-2 py-0.5 rounded text-xs text-slate-300 bg-slate-800 border border-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Header */}
        <div className="text-center mb-12 reveal">
          <span className="font-mono text-yellow-400 text-sm uppercase tracking-widest">Recognition</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        {/* Achievement Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {achievements.map((achievement, i) => {
            const Icon = achievement.icon;
            return (
              <div
                key={i}
                className={`reveal glass rounded-2xl p-6 sm:p-8 border ${achievement.borderColor} glass-hover`}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl ${achievement.bgColor} border ${achievement.borderColor} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} className={achievement.color} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-xl font-black text-white">{achievement.title}</h3>
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    </div>
                    <span className="text-sm text-slate-400">{achievement.subtitle}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {achievement.points.map((point, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 size={15} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm leading-relaxed">{point}</span>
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
