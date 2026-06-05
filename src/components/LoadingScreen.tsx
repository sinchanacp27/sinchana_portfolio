import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />

      <div className="relative flex flex-col items-center z-10">
        {/* Logo */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-2xl mb-6 glow-blue" style={{ animation: 'loadingPulse 1.5s ease-in-out infinite' }}>
          <Code2 size={36} className="text-white" />
        </div>

        <h1 className="text-2xl font-black gradient-text mb-1">Sinchana C P</h1>
        <p className="text-slate-400 text-sm font-mono mb-8">Full Stack Developer & AI/ML Enthusiast</p>

        {/* Progress bar */}
        <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-slate-500 text-xs font-mono">{progress}%</p>
      </div>
    </div>
  );
}
