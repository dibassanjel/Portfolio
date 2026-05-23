import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TimelineProps {
  darkMode: boolean;
}

const milestones = [
  {
    id: 1,
    date: 'Early Start',
    year: '2022',
    title: 'The Spark — Programming Fundamentals',
    description:
      'Discovered the world of programming for the first time. Started learning fundamental concepts — variables, loops, functions, and basic problem-solving. The curiosity was immediate and unstoppable.',
    tags: ['Python Basics', 'Logic', 'Problem Solving'],
    emoji: '🌱',
    color: 'from-green-500 to-teal-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/25',
    textColor: 'text-green-400',
    highlight: false,
  },
  {
    id: 2,
    date: 'Growing',
    year: '2022–23',
    title: 'Exploring Web Development',
    description:
      'Dived into the world of the web — HTML, CSS, and JavaScript. Built first static pages, understood the browser, and got excited by how code can create visual, interactive experiences.',
    tags: ['HTML', 'CSS', 'JavaScript', 'DOM'],
    emoji: '🌐',
    color: 'from-blue-500 to-cyan-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/25',
    textColor: 'text-blue-400',
    highlight: false,
  },
  {
    id: 3,
    date: 'Building',
    year: '2023',
    title: 'First Real Projects',
    description:
      'Moved from tutorials to actually building things. Created first functional web apps, automation scripts, and tools. Learned that real learning happens when you build, break things, and fix them.',
    tags: ['React', 'Python', 'Projects', 'GitHub'],
    emoji: '🏗️',
    color: 'from-indigo-500 to-purple-400',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/25',
    textColor: 'text-indigo-400',
    highlight: false,
  },
  {
    id: 4,
    date: 'Expanding',
    year: '2023–24',
    title: 'Diving Into AI & Modern Tech',
    description:
      'Became fascinated by AI and machine learning. Started exploring AI APIs, prompt engineering, and how intelligent systems work. Built first AI-powered tools and understood the massive potential of this field.',
    tags: ['AI/ML', 'APIs', 'Prompt Engineering', 'Automation'],
    emoji: '🤖',
    color: 'from-purple-500 to-pink-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/25',
    textColor: 'text-purple-400',
    highlight: false,
  },
  {
    {
    id: 6,
    date: 'Exploring',
    year: '2024',
    title: 'Leveling Up Daily',
    description:
      'Looking forward to learn Artificial Intelligene and Machine Learning and always hungry for more Knowledge',
    tags: ['Career', 'Open Source', 'Innovation', 'Impact'],
    emoji: '🌟',
    color: 'from-yellow-500 to-amber-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/25',
    textColor: 'text-yellow-400',
    highlight: false,
  },
 {
    id: 5,
    date: 'Transition',
    year: '2025',
    title: 'The Vision — Build, Impact, Innovate',
    description:
      'Aiming to work on meaningful products, contribute to open source, and eventually build tools that help people. The journey is just beginning and the ambition is clear — create things that matter.',
    tags: ['Career', 'Open Source', 'Innovation', 'Impact'],
    emoji: '🌟',
    color: 'from-yellow-500 to-amber-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/25',
    textColor: 'text-yellow-400',
    highlight: false,
  },


 {
    id: 4,
    date: 'Grinding',
    year: '2026+',
    title: 'The Era Of Artificial Intelligence',
    description:
      'Actively improving across multiple fronts — deepening React skills, studying AI fundamentals, building a portfolio of real-world projects, and developing a consistent builder\'s mindset. The grind is intentional.',
    tags: ['Web', 'AI Integration', 'Portfolio', 'Growth'],
    emoji: '🚀',
    color: 'from-orange-500 to-yellow-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/25',
    textColor: 'text-orange-400',
    highlight: true,
  },

];

function TimelineItem({
  milestone,
  darkMode,
  index,
  isLast,
}: {
  milestone: typeof milestones[0];
  darkMode: boolean;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isRight = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative flex items-center"
    >
      {/* Vertical line segment */}
      {!isLast && (
        <motion.div
          className={`absolute left-1/2 -translate-x-1/2 top-full w-0.5 bg-gradient-to-b ${milestone.color} opacity-30`}
          style={{ height: '3rem' }}
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
        />
      )}

      {/* Desktop: Left/Right layout */}
      <div className={`hidden md:grid grid-cols-2 gap-8 w-full items-center`}>
        {/* Left side */}
        <div className={`${isRight ? 'flex justify-start' : 'flex justify-end'}`}>
          {!isRight && (
            <TimelineCard milestone={milestone} darkMode={darkMode} />
          )}
          {isRight && (
            <div className="flex items-center gap-3">
              <span className={`text-sm font-bold ${milestone.textColor}`}>{milestone.date}</span>
              <span className={`text-lg font-black ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>{milestone.year}</span>
            </div>
          )}
        </div>

        {/* Center dot */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <motion.div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border-4 ${
              milestone.highlight
                ? `bg-gradient-to-br ${milestone.color} border-white/30 shadow-lg`
                : darkMode
                ? `${milestone.bgColor} border-gray-800`
                : `${milestone.bgColor} border-white`
            } z-10 relative`}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: index * 0.1 + 0.2, type: 'spring', bounce: 0.5 }}
            whileHover={{ scale: 1.2 }}
          >
            {milestone.emoji}
            {milestone.highlight && (
              <motion.div
                className={`absolute inset-0 rounded-full bg-gradient-to-br ${milestone.color} opacity-40 blur-md -z-10`}
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        </div>

        {/* Right side */}
        <div className={`${isRight ? 'flex justify-start' : 'flex justify-end'}`}>
          {isRight && (
            <TimelineCard milestone={milestone} darkMode={darkMode} />
          )}
          {!isRight && (
            <div className="flex items-center gap-3">
              <span className={`text-lg font-black ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>{milestone.year}</span>
              <span className={`text-sm font-bold ${milestone.textColor}`}>{milestone.date}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile: Single column */}
      <div className="flex md:hidden gap-4 w-full">
        {/* Left: Dot + line */}
        <div className="flex flex-col items-center">
          <motion.div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 border-2 ${
              milestone.highlight
                ? `bg-gradient-to-br ${milestone.color} border-transparent`
                : darkMode
                ? `${milestone.bgColor} border-gray-700`
                : `${milestone.bgColor} border-gray-200`
            }`}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: index * 0.1 + 0.2, type: 'spring', bounce: 0.5 }}
          >
            {milestone.emoji}
          </motion.div>
          {!isLast && (
            <div className={`w-0.5 flex-1 mt-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} min-h-[2rem]`} />
          )}
        </div>
        {/* Right: Card */}
        <div className="flex-1 pb-8">
          <TimelineCard milestone={milestone} darkMode={darkMode} mobile />
        </div>
      </div>
    </motion.div>
  );
}

function TimelineCard({
  milestone,
  darkMode,
  mobile = false,
}: {
  milestone: typeof milestones[0];
  darkMode: boolean;
  mobile?: boolean;
}) {
  return (
    <motion.div
      className={`group p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl max-w-sm ${
        milestone.highlight
          ? darkMode
            ? `bg-gradient-to-br from-orange-500/10 to-yellow-500/5 ${milestone.borderColor}`
            : `bg-gradient-to-br from-orange-50 to-yellow-50 ${milestone.borderColor}`
          : darkMode
          ? 'bg-gray-900/60 border-gray-800 hover:border-gray-700'
          : 'bg-white border-gray-100 shadow-sm hover:shadow-indigo-50'
      } ${mobile ? 'max-w-full' : ''}`}
      whileHover={{ scale: 1.02 }}
    >
      {/* Year tag */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${milestone.bgColor} ${milestone.borderColor} ${milestone.textColor}`}
        >
          {milestone.year}
        </span>
        {milestone.highlight && (
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            Current
          </span>
        )}
      </div>

      <h3
        className={`text-sm font-bold mb-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}
      >
        {milestone.title}
      </h3>
      <p
        className={`text-xs leading-relaxed mb-3 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        {milestone.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {milestone.tags.map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-0.5 rounded-md ${milestone.bgColor} ${milestone.textColor} border ${milestone.borderColor}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Timeline({ darkMode }: TimelineProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="timeline"
      className={`py-24 lg:py-32 transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/50' : 'bg-gradient-to-b from-gray-50/80 to-white'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Journey
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins tracking-tight mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            My Learning <span className="gradient-text">Timeline</span>
          </h2>
          <p
            className={`max-w-xl mx-auto text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Every milestone on this path represents hours of learning, failing, and growing. This is
            my story — still being written.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line (desktop) */}
          <div
            className={`hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 ${
              darkMode
                ? 'bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent'
                : 'bg-gradient-to-b from-indigo-300/50 via-purple-300/30 to-transparent'
            }`}
          />

          {/* Items */}
          <div className="space-y-12 md:space-y-16">
            {milestones.map((milestone, index) => (
              <TimelineItem
                key={milestone.id}
                milestone={milestone}
                darkMode={darkMode}
                index={index}
                isLast={index === milestones.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={`mt-16 text-center p-6 rounded-2xl border ${
            darkMode
              ? 'bg-gradient-to-r from-indigo-500/5 to-purple-500/5 border-indigo-500/15'
              : 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100'
          }`}
        >
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            📚 This journey is ongoing. New chapters are written every day — with every line of code,
            every solved problem, and every project shipped.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
