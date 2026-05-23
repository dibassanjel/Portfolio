import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, Brain, Wrench, Search } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const strengths = [
  {
    icon: Zap,
    title: 'Fast Learner',
    desc: 'Quickly adapts to new technologies, frameworks, and concepts with minimal friction.',
    color: 'from-yellow-500 to-orange-500',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    iconColor: 'text-yellow-500',
  },
  {
    icon: Brain,
    title: 'Logical Thinking',
    desc: 'Breaks down complex problems into manageable, step-by-step solutions.',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-500',
  },
  {
    icon: Wrench,
    title: 'Builder Mindset',
    desc: 'Focused on creating, shipping, and iterating — always turning ideas into reality.',
    color: 'from-indigo-500 to-purple-500',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    iconColor: 'text-indigo-500',
  },
  {
    icon: Search,
    title: 'Curious & Detail-Oriented',
    desc: 'Digs deep into how things work and strives for precision in every detail.',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    iconColor: 'text-pink-500',
  },
];

const stats = [
  { value: '10+', label: 'Projects Built' },
  { value: '5+', label: 'Technologies' },
  { value: '100%', label: 'Learning Driven' },
  { value: '∞', label: 'Curiosity' },
];

function StrengthCard({
  strength,
  darkMode,
  index,
}: {
  strength: typeof strengths[0];
  darkMode: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = strength.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        darkMode
          ? `bg-gray-900/60 border-gray-800 hover:border-gray-700 ${strength.border}`
          : `bg-white border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-indigo-100`
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${strength.bg} border ${strength.border} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon size={22} className={strength.iconColor} />
      </div>
      <h3 className={`text-base font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {strength.title}
      </h3>
      <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {strength.desc}
      </p>
      {/* Hover glow */}
      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${strength.color} blur-xl -z-10`} style={{ opacity: 0 }} />
    </motion.div>
  );
}

export default function About({ darkMode }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-24 lg:py-32 transition-colors duration-500 ${
        darkMode ? 'bg-gray-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 ${
            darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
          }`}>
            About Me
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins tracking-tight ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`} style={{ fontFamily: 'Poppins, sans-serif' }}>
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className={`inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-lg text-sm ${
              darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-50 text-gray-600'
            }`}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Based in Nepal · Open to remote opportunities
            </div>

            <div className={`space-y-4 text-base lg:text-lg leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              <p>
                I'm <strong className={darkMode ? 'text-white' : 'text-gray-900'}>Dibas Sanjel</strong> — a
                passionate tech enthusiast deeply fascinated by the worlds of software development and
                artificial intelligence. My journey started with curiosity and grew into a committed
                pursuit of building meaningful things with code.
              </p>
              <p>
                I believe in learning by doing — every project I build teaches me something new and
                pushes me closer to my goal of becoming a well-rounded developer who can create
                impactful, real-world solutions.
              </p>
              <p>
                Currently focusing on{' '}
                <span className="gradient-text font-semibold">full-stack development</span> and exploring
                how <span className="gradient-text font-semibold">AI-driven tools</span> are reshaping the
                way we build and interact with technology. I'm always improving, always building, and
                always ready to take on the next challenge.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Python', 'JavaScript', 'React', 'AI/ML', 'Web Dev', 'Problem Solving'].map((tag) => (
                <span
                  key={tag}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all hover:scale-105 ${
                    darkMode
                      ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-indigo-500 hover:text-indigo-400'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats + Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className={`p-6 rounded-2xl text-center border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-gray-900/80 border-gray-800 hover:border-indigo-500/30'
                      : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100 hover:border-indigo-300'
                  }`}
                >
                  <div className="text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
                  <div className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className={`relative p-6 rounded-2xl border overflow-hidden ${
                darkMode
                  ? 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20'
                  : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200'
              }`}
            >
              <div className="text-5xl font-serif text-indigo-500/30 absolute -top-2 left-4">"</div>
              <p className={`text-sm italic leading-relaxed mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                The best way to predict the future is to create it. I'm here to build mine — one
                project at a time.
              </p>
              <p className={`text-xs font-semibold mt-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                — Dibas Sanjel
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className={`text-xl font-bold text-center mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Core <span className="gradient-text">Strengths</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {strengths.map((strength, index) => (
              <StrengthCard
                key={strength.title}
                strength={strength}
                darkMode={darkMode}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
