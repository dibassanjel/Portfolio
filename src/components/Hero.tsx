import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const roles = [
  'Aspiring Developer',
  'AI Enthusiast',
  'Problem Solver',
  'Full-Stack Explorer',
  'Creative Builder',
];

function TypewriterText({ words, darkMode }: { words: string[]; darkMode: boolean }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausing, setIsPausing] = useState(false);

  useEffect(() => {
    if (isPausing) return;
    const current = words[currentWordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        setIsPausing(true);
        timeout = setTimeout(() => {
          setIsPausing(false);
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
      } else {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, isPausing, currentWordIndex, words]);

  return (
    <span className={`font-semibold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// Floating particle component
function Particle({ darkMode }: { darkMode: boolean }) {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${darkMode ? 'bg-indigo-500/20' : 'bg-indigo-400/15'}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function Hero({ darkMode }: HeroProps) {
  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center overflow-hidden transition-colors duration-500 ${
        darkMode
          ? 'bg-gray-950'
          : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50'
      }`}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orb top-right */}
        <motion.div
          className={`absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl ${
            darkMode
              ? 'bg-gradient-to-br from-indigo-600 to-purple-600'
              : 'bg-gradient-to-br from-indigo-300 to-purple-300'
          }`}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Small orb bottom-left */}
        <motion.div
          className={`absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl ${
            darkMode
              ? 'bg-gradient-to-br from-cyan-600 to-blue-600'
              : 'bg-gradient-to-br from-cyan-300 to-blue-300'
          }`}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Grid pattern */}
        <div
          className={`absolute inset-0 opacity-[0.03] ${darkMode ? 'opacity-[0.05]' : ''}`}
          style={{
            backgroundImage: `linear-gradient(${darkMode ? '#ffffff' : '#000000'} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? '#ffffff' : '#000000'} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Particle darkMode={darkMode} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 ${
                darkMode
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
              }`}
            >
              <Sparkles size={12} className="animate-pulse" />
              Available for Opportunities
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight mb-4 font-poppins ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">Dibas</span>
              <br />
              <span className="gradient-text">Sanjel</span>
            </motion.h1>

            {/* Subtitle typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`text-xl sm:text-2xl font-medium mb-6 min-h-[2rem] ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              <TypewriterText words={roles} darkMode={darkMode} />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className={`text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0 ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Passionate about technology and driven by curiosity — I focus on learning, building
              real-world projects, and exploring the intersections of software development and AI.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10"
            >
              <motion.button
                onClick={() => handleNavClick('#projects')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl text-white font-semibold text-sm btn-primary shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects ✦
              </motion.button>
              <motion.button
                onClick={() => handleNavClick('#contact')}
                className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-sm border-2 transition-all duration-300 ${
                  darkMode
                    ? 'border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-indigo-400 hover:bg-indigo-500/5'
                    : 'border-gray-300 text-gray-700 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              <span className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Find me on:
              </span>
              {[
                { emoji: '🐙', href: 'https://github.com', label: 'GitHub' },
                { emoji: '💼', href: 'https://linkedin.com/in/dibas-sanjel', label: 'LinkedIn' },
                { emoji: '📸', href: 'https://instagram.com/dibas_sanjel', label: 'Instagram' },
                { emoji: '👤', href: 'https://facebook.com/dibas-sanjel', label: 'Facebook' },
                { emoji: '🌐', href: 'https://dibasssanjel.com.np', label: 'Website' },
              ].map(({ emoji: em, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-base transition-all duration-300 ${
                    darkMode
                      ? 'bg-gray-800/80 hover:bg-indigo-500/20 border border-gray-700/50 hover:border-indigo-500/30'
                      : 'bg-white hover:bg-indigo-50 border border-gray-200 hover:border-indigo-300'
                  } shadow-sm`}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {em}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center items-center relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            {/* Rotating ring */}
            <motion.div
              className="absolute w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #6366f1, #8b5cf6, #ec4899, #6366f1)',
                padding: '3px',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <div className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-950' : 'bg-slate-50'}`} />
            </motion.div>

            {/* Glowing blob behind */}
            <div
              className={`absolute w-80 h-80 rounded-full blur-3xl opacity-30 ${
                darkMode
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600'
                  : 'bg-gradient-to-br from-indigo-300 to-purple-300'
              }`}
            />

            {/* Profile image */}
            <motion.div
              className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-full h-full rounded-full overflow-hidden animate-pulse-glow border-4 border-white/20">
                <img
                  src="/profile.jpg"
                  alt="Dibas Sanjel - Developer & AI Enthusiast"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* Floating badge 1 */}
              <motion.div
                className={`absolute -bottom-4 -left-8 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold ${
                  darkMode
                    ? 'bg-gray-800 text-white border border-gray-700'
                    : 'bg-white text-gray-800 border border-gray-100'
                }`}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <span className="text-lg">🤖</span>
                AI Explorer
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                className={`absolute -top-4 -right-8 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold ${
                  darkMode
                    ? 'bg-gray-800 text-white border border-gray-700'
                    : 'bg-white text-gray-800 border border-gray-100'
                }`}
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <span className="text-lg">💻</span>
                Dev Mode ON
              </motion.div>

              {/* Floating badge 3 */}
              <motion.div
                className={`absolute top-1/2 -right-12 px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 text-xs font-semibold ${
                  darkMode
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                }`}
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to Work
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center mt-16 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          onClick={handleScrollDown}
        >
          <span className={`text-xs font-medium mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              darkMode ? 'border-gray-700 text-gray-500' : 'border-gray-300 text-gray-400'
            }`}
          >
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
