import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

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

function TypewriterText({ darkMode }: { darkMode: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const current = roles[currentWordIndex];
    const finished = displayed === current;
    const timeout = window.setTimeout(
      () => {
        if (finished && !isDeleting) {
          setIsDeleting(true);
        } else if (isDeleting && displayed.length === 0) {
          setIsDeleting(false);
          setCurrentWordIndex((index) => (index + 1) % roles.length);
        } else {
          setDisplayed(current.slice(0, displayed.length + (isDeleting ? -1 : 1)));
        }
      },
      finished && !isDeleting ? 1700 : isDeleting ? 38 : 72,
    );
    return () => window.clearTimeout(timeout);
  }, [currentWordIndex, displayed, isDeleting, reducedMotion]);

  return (
    <span className={darkMode ? 'text-emerald-300' : 'text-emerald-800'}>
      {reducedMotion ? roles[0] : displayed}
      {!reducedMotion && <span aria-hidden="true" className="ml-1 opacity-60">|</span>}
    </span>
  );
}

const socialLinks = [
  { emoji: '🐙', href: 'https://github.com', label: 'GitHub' },
  { emoji: '💼', href: 'https://linkedin.com/in/dibas-sanjel', label: 'LinkedIn' },
  { emoji: '📸', href: 'https://instagram.com/dibas_sanjel', label: 'Instagram' },
  { emoji: '👤', href: 'https://facebook.com/dibas-sanjel', label: 'Facebook' },
  { emoji: '🌐', href: 'https://dibasssanjel.com.np', label: 'Website' },
];

export default function Hero({ darkMode }: HeroProps) {
  const scrollTo = (id: string) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById(id)?.scrollIntoView({ behavior });
  };

  return (
    <section
      id="home"
      className={`relative flex min-h-[min(760px,100svh)] items-center overflow-hidden pt-20 ${
        darkMode ? 'bg-gray-950' : 'bg-[#f7f7f2]'
      }`}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <div className={`mb-7 inline-flex items-center gap-2 text-sm ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for Opportunities
          </div>

          <p className={`mb-3 text-sm font-medium uppercase tracking-[0.16em] ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Dibas Sanjel · Developer &amp; AI Enthusiast
          </p>
          <h1 className={`text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl ${
            darkMode ? 'text-white' : 'text-gray-950'
          }`}>
            Hi, I’m Dibas
            <br />
            <span className={darkMode ? 'text-emerald-300' : 'text-emerald-800'}>Sanjel.</span>
          </h1>

          <p className={`mt-5 min-h-7 text-lg font-medium sm:text-xl ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            <TypewriterText darkMode={darkMode} />
          </p>
          <p className={`mx-auto mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8 lg:mx-0 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Passionate about technology and driven by curiosity — I focus on learning, building
            real-world projects, and exploring the intersections of software development and AI.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white"
            >
              View Projects ✦ <ArrowDown size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors ${
                darkMode
                  ? 'border-gray-700 text-gray-200 hover:bg-gray-900'
                  : 'border-gray-300 text-gray-700 hover:bg-white'
              }`}
            >
              Contact Me <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Find me on:</span>
            {socialLinks.map(({ emoji, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm transition-colors ${
                  darkMode
                    ? 'border-gray-800 bg-gray-900 hover:border-gray-600'
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
              >
                {emoji}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="order-1 mx-auto w-full max-w-[360px] lg:order-2 lg:max-w-[410px]"
        >
          <div className={`relative aspect-[4/4.5] overflow-hidden rounded-[2rem] border ${
            darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'
          }`}>
            <img
              src="/profile.jpg"
              alt="Dibas Sanjel - Developer & AI Enthusiast"
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
            <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-6 pt-16 text-white`}>
              <div>
                <p className="font-medium">Based in Nepal</p>
                <p className="mt-1 text-sm text-white/75">Open to remote opportunities</p>
              </div>
              <div className="flex flex-wrap justify-end gap-1.5">
                {['AI Explorer', 'Dev Mode ON', 'Open to Work'].map((label) => (
                  <span key={label} className="rounded-full border border-white/30 bg-black/20 px-2.5 py-1 text-[11px]">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <button
        type="button"
        onClick={() => scrollTo('about')}
        className={`absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-xs transition-colors ${
          darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'
        }`}
      >
        Scroll to explore <ArrowDown size={13} />
      </button>
    </section>
  );
}
