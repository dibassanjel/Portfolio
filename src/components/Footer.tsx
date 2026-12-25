import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Books', href: '#books' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'Instagram', emoji: '📸', href: 'https://instagram.com/dibas_sanjel' },
  { label: 'Facebook', emoji: '👤', href: 'https://facebook.com/dibas-sanjel' },
  { label: 'LinkedIn', emoji: '💼', href: 'https://linkedin.com/in/dibas-sanjel' },
  { label: 'Website', emoji: '🌐', href: 'https://dibasssanjel.com.np' },
  { label: 'GitHub', emoji: '🐙', href: 'https://github.com' },
];

export default function Footer({ darkMode }: FooterProps) {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <footer
      className={`relative py-12 border-t transition-colors duration-500 ${
        darkMode
          ? 'bg-gray-950 border-gray-800/50'
          : 'bg-gray-50 border-gray-200'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 blur-3xl opacity-10 ${
            darkMode ? 'bg-gradient-to-t from-indigo-600 to-transparent' : 'bg-gradient-to-t from-indigo-300 to-transparent'
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                DS
              </div>
              <span
                className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
              >
                Dibas Sanjel
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Aspiring Developer · AI Enthusiast · Problem Solver. Building the future, one project at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-bold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`text-sm transition-colors hover:text-indigo-500 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className={`text-sm font-bold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Connect
            </h4>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-base transition-all border ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 hover:border-indigo-500 hover:bg-gray-700'
                      : 'bg-white border-gray-200 hover:border-indigo-300 shadow-sm'
                  }`}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.emoji}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t mb-6 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`} />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-sm flex items-center gap-1.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            Crafted with{' '}
            <Heart size={13} className="text-red-400 fill-red-400 animate-pulse" />{' '}
            by{' '}
            <span className="gradient-text font-semibold">Dibas Sanjel</span>
            {' '}© {new Date().getFullYear()}
          </p>

          <motion.button
            onClick={scrollToTop}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl border transition-all ${
              darkMode
                ? 'border-gray-700 text-gray-400 hover:border-indigo-500 hover:text-indigo-400'
                : 'border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-500'
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={14} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
