import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Globe, Brain } from 'lucide-react';
import { DataNodes } from './BackgroundElements';

const projects = [
  {
    id: 1,
    title: 'Event Management System',
    category: 'Full Stack Web App',
    icon: Globe,
    gradient: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    glowColor: 'hover:shadow-blue-500/20',
    description:
      'A complete Full Stack Event Management System developed during internship at Zephyre Technologies. Enables users to create, manage, and book events with a fully functional admin dashboard.',
    features: [
      'User Registration & Login with Authentication',
      'Event Creation and Management',
      'Event Booking System',
      'Admin Dashboard with Analytics',
      'Database Integration (MongoDB)',
      'Responsive UI with React',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
    badge: 'Internship Project',
    badgeColor: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    github: 'https://github.com/sinchanacp27',
  },
  {
    id: 2,
    title: 'AI-Based Resume Analyzer',
    category: 'AI / Machine Learning',
    icon: Brain,
    gradient: 'from-violet-500 to-pink-500',
    borderColor: 'border-violet-500/30',
    glowColor: 'hover:shadow-violet-500/20',
    description:
      'An intelligent Resume Analyzer powered by AI and ML that extracts information from resumes, scores them, and predicts suitable job roles using NLP techniques and machine learning models.',
    features: [
      'Resume Parsing & Information Extraction',
      'Skill Extraction using NLP',
      'Resume Scoring Algorithm',
      'Education & Experience Analysis',
      'Job Role Prediction with ML',
      'Personalized Recommendation System',
    ],
    tech: ['Python', 'NLP', 'Scikit-Learn', 'Flask', 'MongoDB'],
    badge: 'AI/ML Project',
    badgeColor: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    github: 'https://github.com/sinchanacp27',
  },
];

export default function Projects() {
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
    <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#060f24] to-[#030712] pointer-events-none" />
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Data nodes background */}
        <DataNodes />
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-blue-400 text-sm uppercase tracking-widest" style={{ fontFamily: "'Poppins', sans-serif" }}>What I've built</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className={`reveal glass rounded-3xl overflow-hidden border ${project.borderColor} transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${project.glowColor} delay-${i * 200 + 100} group relative`}
              >
                {/* Card top bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

                {/* Tech corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border border-blue-500/30 rounded pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border border-violet-500/30 rounded pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity" />

                <div className="p-7 sm:p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon size={22} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white group-hover:gradient-text transition-all duration-300">
                          {project.title}
                        </h3>
                        <span className="text-xs text-slate-400">{project.category}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex-shrink-0 ${project.badgeColor}`}>
                      {project.badge}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {project.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${project.gradient} mt-1.5 flex-shrink-0`} />
                          <span className="text-slate-300 text-xs leading-relaxed">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="tech-tag px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2 border-t border-slate-700/50">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 text-xs font-semibold transition-all duration-200"
                    >
                      <Github size={14} />
                      Source Code
                    </a>
                    <button className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${project.gradient} text-white text-xs font-semibold hover:opacity-90 transition-opacity duration-200`}>
                      <ExternalLink size={14} />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
