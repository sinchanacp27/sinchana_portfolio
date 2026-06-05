import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, Mail, ExternalLink, Github, Linkedin, Phone } from 'lucide-react';

const roles = [
  'Full Stack Web Developer',
  'AI & Machine Learning Enthusiast',
  'Computer Science Student',
  'Problem Solver & Innovator',
];

const stats = [
  { value: '1', label: 'Internship', suffix: '' },
  { value: '2', label: 'Major Projects', suffix: '' },
  { value: '3', label: 'Certifications', suffix: '' },
  { value: '9.17', label: 'CGPA', suffix: '' },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typing animation
  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length) {
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(80);
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
          setTypingSpeed(300);
        } else {
          setTypingSpeed(40);
        }
      }
    }, typingSpeed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; alpha: number;
    }> = [];

    const colors = ['#3b82f6', '#8b5cf6', '#22d3ee', '#60a5fa', '#a78bfa'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticles = () => {
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 2 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.6 + 0.2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      // Draw connections
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrame = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      createParticles();
    });
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030712]"
    >
      {/* Tech grid background */}
      <div className="absolute inset-0 tech-grid opacity-50 pointer-events-none" />

      {/* Gradient orbs with enhanced glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/30 rounded-full blur-[80px] orb1 pointer-events-none shadow-2xl" style={{ boxShadow: '0 0 100px rgba(59, 130, 246, 0.4)' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-600/30 rounded-full blur-[100px] orb2 pointer-events-none shadow-2xl" style={{ boxShadow: '0 0 120px rgba(139, 92, 246, 0.3)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" style={{ boxShadow: '0 0 80px rgba(34, 211, 238, 0.2)' }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Floating code snippets */}
      <div className="absolute top-20 left-20 code-float text-blue-400/40 font-bold">
        &lt;React /&gt;
      </div>
      <div className="absolute top-32 right-32 code-float text-violet-400/40 font-bold" style={{ animationDelay: '0.5s' }}>
        function AI() {}
      </div>
      <div className="absolute bottom-32 left-1/4 code-float text-cyan-400/40 font-bold" style={{ animationDelay: '1s' }}>
        const web3 = {}
      </div>
      <div className="absolute bottom-20 right-1/3 code-float text-pink-400/40 font-bold" style={{ animationDelay: '1.5s' }}>
        [...algorithms]
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 text-sm text-blue-400 mb-8 font-mono">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for Internships & Projects
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-tight">
          <span className="text-white">Hi, I'm </span>
          <span className="shimmer-text">Sinchana C P</span>
        </h1>

        {/* Typing role */}
        <div className="h-12 flex items-center justify-center mb-6">
          <span className="text-xl sm:text-2xl font-semibold text-slate-300" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {displayText}
            <span className="cursor-blink text-blue-400 ml-0.5">|</span>
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text mb-5 max-w-3xl mx-auto leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em' }}>
          Building Smart Web Applications and AI-Powered Solutions
        </h2>

        {/* Subheading */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          A passionate Computer Science student specializing in Full Stack Development, Artificial Intelligence,
          and Machine Learning, focused on creating innovative and impactful digital experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <button
            onClick={scrollToProjects}
            className="btn-primary btn-glow px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm hover:from-blue-500 hover:to-violet-500 transition-all duration-200 flex items-center gap-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <ExternalLink size={16} />
            View Projects
          </button>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="px-7 py-3.5 rounded-xl glass border border-slate-600 text-slate-200 font-semibold text-sm hover:border-blue-500/50 hover:text-white transition-all duration-200 flex items-center gap-2"
          >
            <Download size={16} />
            Download Resume
          </a>
          <button
            onClick={scrollToContact}
            className="px-7 py-3.5 rounded-xl glass border border-cyan-500/30 text-cyan-400 font-semibold text-sm hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-all duration-200 flex items-center gap-2"
          >
            <Mail size={16} />
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-14">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-5 text-center gradient-border hover:scale-105 transition-all duration-300 relative group"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              <div className="relative z-10">
                <div className="text-3xl font-black gradient-text mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { icon: Linkedin, href: 'https://www.linkedin.com/in/sinchana-c-p-390b33362', label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/50' },
            { icon: Github, href: 'https://github.com/sinchanacp27', label: 'GitHub', color: 'hover:text-slate-200 hover:border-slate-400/50' },
            { icon: Mail, href: 'mailto:sinchanacp110@gmail.com', label: 'Email', color: 'hover:text-cyan-400 hover:border-cyan-400/50' },
            { icon: Phone, href: 'tel:+919482764284', label: 'Phone', color: 'hover:text-green-400 hover:border-green-400/50' },
          ].map(({ icon: Icon, href, label, color }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className={`w-11 h-11 rounded-xl glass border border-slate-700 flex items-center justify-center text-slate-400 transition-all duration-200 ${color}`}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors animate-float"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </button>
    </section>
  );
}
