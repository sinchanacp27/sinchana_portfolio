import { Mail, Phone, Linkedin, Github, Code2, Heart } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sinchana-c-p-390b33362', label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/50' },
  { icon: Github, href: 'https://github.com/sinchanacp27', label: 'GitHub', color: 'hover:text-slate-200 hover:border-slate-400/50' },
  { icon: Mail, href: 'mailto:sinchanacp110@gmail.com', label: 'Email', color: 'hover:text-cyan-400 hover:border-cyan-400/50' },
  { icon: Phone, href: 'tel:+919482764284', label: 'Phone', color: 'hover:text-green-400 hover:border-green-400/50' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-8 border-t border-slate-800">
      <div className="absolute inset-0 bg-gradient-to-t from-[#020510] to-[#030712] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="font-bold text-lg gradient-text">Sinchana C P</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Full Stack Developer & AI/ML Enthusiast. Building innovative digital solutions with passion and precision.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-lg glass border border-slate-700 flex items-center justify-center text-slate-400 transition-all duration-200 ${color}`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-200 text-sm uppercase tracking-widest mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {footerLinks.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => handleNav(href)}
                  className="text-left text-slate-400 hover:text-blue-400 text-sm py-1 transition-colors duration-200"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-slate-200 text-sm uppercase tracking-widest mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="mailto:sinchanacp110@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200">
                <Mail size={14} />
                sinchanacp110@gmail.com
              </a>
              <a href="tel:+919482764284" className="flex items-center gap-2 text-slate-400 hover:text-green-400 text-sm transition-colors duration-200">
                <Phone size={14} />
                +91 9482764284
              </a>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Sinchana C P. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Crafted with <Heart size={11} className="text-red-400 fill-red-400" /> by Sinchana C P
          </p>
        </div>
      </div>
    </footer>
  );
}
