import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SkillsProps {
  darkMode: boolean;
}

const skillCategories = [
  {
    category: 'Languages',
    emoji: '🧑‍💻',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    skills: [
      { name: 'Python', level: 70, icon: '🐍' },
      { name: 'JavaScript', level: 65, icon: '⚡' },
      { name: 'HTML / CSS', level: 80, icon: '🎨' },
      { name: 'TypeScript', level: 45, icon: '📘' },
    ],
  },
  {
    category: 'Web Development',
    emoji: '🌐',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    skills: [
      { name: 'React', level: 60, icon: '⚛️' },
      { name: 'Tailwind CSS', level: 70, icon: '💨' },
      { name: 'Node.js Basics', level: 40, icon: '🟢' },
      { name: 'REST APIs', level: 55, icon: '🔌' },
    ],
  },
  {
    category: 'AI & ML Exploration',
    emoji: '🤖',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
    skills: [
      { name: 'ML Concepts', level: 50, icon: '🧠' },
      { name: 'Prompt Engineering', level: 65, icon: '✍️' },
      { name: 'Data Basics', level: 45, icon: '📊' },
      { name: 'AI Tools & APIs', level: 60, icon: '🔧' },
    ],
  },
  {
    category: 'Problem Solving',
    emoji: '🧩',
    color: 'from-green-500 to-teal-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    skills: [
      { name: 'Logical Reasoning', level: 80, icon: '🎯' },
      { name: 'Algorithms Basics', level: 55, icon: '📐' },
      { name: 'Debugging', level: 70, icon: '🐛' },
      { name: 'System Thinking', level: 65, icon: '🔍' },
    ],
  },
];

const techStack = [
  { name: 'Python', emoji: '🐍', bg: 'from-blue-500 to-cyan-400' },
  { name: 'JavaScript', emoji: '⚡', bg: 'from-yellow-400 to-orange-400' },
  { name: 'React', emoji: '⚛️', bg: 'from-cyan-400 to-blue-500' },
  { name: 'Tailwind', emoji: '💨', bg: 'from-teal-400 to-cyan-500' },
  { name: 'HTML5', emoji: '🌐', bg: 'from-orange-500 to-red-500' },
  { name: 'CSS3', emoji: '🎨', bg: 'from-blue-400 to-indigo-500' },
  { name: 'AI/ML', emoji: '🤖', bg: 'from-purple-500 to-pink-500' },
  { name: 'Git', emoji: '🌿', bg: 'from-orange-400 to-red-400' },
  { name: 'VS Code', emoji: '💻', bg: 'from-blue-500 to-indigo-600' },
  { name: 'TypeScript', emoji: '📘', bg: 'from-blue-600 to-blue-400' },
];

function SkillBar({
  skill,
  color,
  darkMode,
  delay,
}: {
  skill: { name: string; level: number; icon: string };
  color: string;
  darkMode: boolean;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{skill.icon}</span>
          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {skill.name}
          </span>
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
          className={`text-xs font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div
        className={`h-2 rounded-full overflow-hidden ${
          darkMode ? 'bg-gray-800' : 'bg-gray-100'
        }`}
      >
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color} relative overflow-hidden`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: delay, ease: 'easeOut' }}
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
              animation: 'shimmer 2s infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

function CategoryCard({
  cat,
  darkMode,
  catIndex,
}: {
  cat: typeof skillCategories[0];
  darkMode: boolean;
  catIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: catIndex * 0.1 }}
      className={`group p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        darkMode
          ? 'bg-gray-900/60 border-gray-800 hover:border-gray-700'
          : 'bg-white border-gray-100 shadow-sm hover:shadow-indigo-100/50 hover:border-indigo-100'
      }`}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${cat.bgColor} border ${cat.borderColor}`}
        >
          {cat.emoji}
        </div>
        <div>
          <h3
            className={`text-base font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {cat.category}
          </h3>
          <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            {cat.skills.length} skills
          </div>
        </div>
      </div>

      {/* Skill bars */}
      <div className="space-y-4">
        {cat.skills.map((skill, skillIndex) => (
          <SkillBar
            key={skill.name}
            skill={skill}
            color={cat.color}
            darkMode={darkMode}
            delay={catIndex * 0.1 + skillIndex * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills({ darkMode }: SkillsProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="skills"
      className={`py-24 lg:py-32 transition-colors duration-500 ${
        darkMode
          ? 'bg-gray-900/50'
          : 'bg-gradient-to-b from-gray-50/80 to-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className={`inline-block text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            Technical Skills
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins tracking-tight mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            My <span className="gradient-text">Skill Set</span>
          </h2>
          <p
            className={`max-w-xl mx-auto text-base ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            A growing collection of skills I'm actively building — from core programming to AI
            exploration.
          </p>
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.category} cat={cat} darkMode={darkMode} catIndex={i} />
          ))}
        </div>

        {/* Tech Stack Pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3
            className={`text-center text-lg font-semibold mb-8 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            Technologies & Tools I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.4, type: 'spring', bounce: 0.4 }}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-medium text-sm cursor-default border transition-all duration-300 ${
                  darkMode
                    ? 'bg-gray-800/80 text-gray-200 border-gray-700/60 hover:border-indigo-500/40 hover:bg-gray-800'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300 shadow-sm hover:shadow-indigo-100'
                }`}
              >
                <span className="text-base">{tech.emoji}</span>
                <span>{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={`mt-12 p-6 rounded-2xl border text-center ${
            darkMode
              ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-indigo-500/20'
              : 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200'
          }`}
        >
          <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            🚀{' '}
            <strong className="gradient-text">Actively Learning</strong> — Skill levels reflect current
            progress, not a ceiling. Every week, these bars grow a little higher.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
