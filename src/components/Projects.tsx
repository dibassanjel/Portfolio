import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, X } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const projects = [
 {
  id: 1,
  title: 'Weather Dashboard',
  category: 'Web Development',
  categoryColor: 'from-blue-500 to-cyan-500',
  categoryBg: 'bg-blue-500/10',
  categoryBorder: 'border-blue-500/20',
  categoryText: 'text-blue-400',
  emoji: '🌦️',
  description:
    'A responsive weather application that shows real-time weather data and location-based forecasts.',
  longDescription:
    'Built as a web-based weather app with clean UI, live weather updates, and location search functionality.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  image: '/weatherapp.jpg',
  features: ['Real-time weather', 'Location search', 'Responsive UI'],
  status: 'Completed',
  year: '2025',
  link: 'https://weather-app-six-ashen-30.vercel.app/',
},
  {
    id: 2,
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    categoryColor: 'from-blue-500 to-indigo-500',
    categoryBg: 'bg-blue-500/10',
    categoryBorder: 'border-blue-500/20',
    categoryText: 'text-blue-400',
    emoji: '🌐',
    description:
      'A responsive, modern portfolio website built with React and Tailwind CSS featuring dark mode, smooth animations, and a clean minimalist design.',
    longDescription:
      'This very portfolio you\'re viewing was built from scratch using React, TypeScript, and Tailwind CSS. It features a dark/light mode toggle, smooth Framer Motion animations, responsive design across all devices, and an SEO-optimized structure. Every section was carefully designed for clarity and visual impact.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: '/portfolio.jpg',
    features: ['Dark/Light mode', 'Fully responsive', 'Smooth animations', 'SEO optimized'],
    status: 'Live',
    year: '2024',
    link: '',
  },
  {
    id: 3,
    title: 'Creative Code Experiments',
    category: 'Creative Coding',
    categoryColor: 'from-green-500 to-teal-500',
    categoryBg: 'bg-green-500/10',
    categoryBorder: 'border-green-500/20',
    categoryText: 'text-green-400',
    emoji: '🎨',
    description:
      'A collection of visual experiments and generative art pieces created through creative coding — exploring the intersection of code, math, and aesthetics.',
    longDescription:
      'A creative playground where algorithms meet art. This project collection explores particle systems, generative patterns, and interactive visualizations built using JavaScript canvas and Python. Each experiment explores a different mathematical concept or visual phenomenon, resulting in beautiful, dynamic outputs.',
    tags: ['JavaScript', 'Canvas API', 'Python', 'Generative Art'],
    image: '/project-creative.jpg',
    features: ['Particle systems', 'Interactive visuals', 'Math-based art', 'Real-time rendering'],
    status: 'Ongoing',
    year: '2024',
    link: '',
  },
  {
  id: 4,
  title: 'Geosphere',
  category: 'Web Development',
  categoryColor: 'from-green-500 to-emerald-500',
  categoryBg: 'bg-green-500/10',
  categoryBorder: 'border-green-500/20',
  categoryText: 'text-green-400',
  emoji: '🌍',
  description:
    'An interactive geography-based web project focused on exploration and user interaction.',
  longDescription:
    'A dynamic project built to create an engaging geography experience with clean design and responsive behavior.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  image: '/geosphere.jpg',
  features: ['Interactive UI', 'Responsive design', 'User-friendly layout'],
  status: 'Completed',
  year: '2025',
  link: 'https://geosphere-delta.vercel.app/', // ✅ Geosphere link set
},
  {
    id: 5,
    title: 'Interactive Quiz App',
    category: 'Web Development',
    categoryColor: 'from-blue-500 to-indigo-500',
    categoryBg: 'bg-blue-500/10',
    categoryBorder: 'border-blue-500/20',
    categoryText: 'text-blue-400',
    emoji: '📝',
    description:
      'A dynamic, interactive quiz application with real-time scoring, category filtering, and a leaderboard — designed for learning and fun.',
    longDescription:
      'Built with React and JavaScript, this quiz application features timed questions, multiple categories, difficulty levels, and a live leaderboard. Data is managed with local storage and features smooth transitions between questions. Great for educational use or casual knowledge testing.',
    tags: ['React', 'JavaScript', 'CSS3', 'LocalStorage'],
    image: '/project-web.jpg',
    features: ['Timed questions', 'Multiple categories', 'Live scoring', 'Leaderboard'],
    status: 'Completed',
    year: '2024',
    link: '',
  },
];

const filterCategories = ['All', 'AI / Automation', 'Web Development', 'Creative Coding'];

const statusColors: Record<string, string> = {
  Live: 'bg-green-500/15 text-green-400 border-green-500/25',
  Completed: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  'In Progress': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25',
  Ongoing: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
};

function ProjectModal({
  project,
  onClose,
  darkMode,
}: {
  project: typeof projects[0];
  onClose: () => void;
  darkMode: boolean;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <motion.div
        className={`relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl ${
          darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-100'
        } shadow-2xl`}
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 40, opacity: 0 }}
        transition={{ type: 'spring', bounce: 0.3 }}
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden rounded-t-3xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
          >
            <X size={16} />
          </button>
          <div className="absolute bottom-4 left-4">
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${statusColors[project.status]}`}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{project.emoji}</span>
              <div>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {project.category} · {project.year}
                </span>
              </div>
            </div>
          </div>

          <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {project.longDescription}
          </p>

          {/* Features */}
          <div className="mb-6">
            <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
              Key Features
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {project.features.map((f) => (
                <div
                  key={f}
                  className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                  darkMode
                    ? 'bg-gray-800 text-gray-300 border-gray-700'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Live Link Button — only shown when link exists */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={15} />
              View Live Project
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  darkMode,
  index,
  onOpen,
}: {
  project: typeof projects[0];
  darkMode: boolean;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl ${
        darkMode
          ? 'bg-gray-900/70 border-gray-800 hover:border-gray-700 hover:shadow-indigo-900/20'
          : 'bg-white border-gray-100 shadow-sm hover:shadow-indigo-100/60 hover:border-indigo-100'
      }`}
      onClick={onOpen}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${project.categoryBg} ${project.categoryBorder} ${project.categoryText}`}
          >
            {project.emoji} {project.category}
          </span>
        </div>

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusColors[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <ExternalLink size={20} className="text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className={`text-base font-bold mb-2 group-hover:text-indigo-500 transition-colors ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`text-xs leading-relaxed mb-4 line-clamp-2 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2.5 py-1 rounded-lg border ${
                darkMode
                  ? 'bg-gray-800 text-gray-400 border-gray-700'
                  : 'bg-gray-50 text-gray-500 border-gray-200'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border ${
            darkMode
              ? 'border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-indigo-400 hover:bg-indigo-500/5'
              : 'border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50'
          } group-hover:border-indigo-500 group-hover:text-indigo-500`}
        >
          View Details
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export default function Projects({ darkMode }: ProjectsProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className={`py-24 lg:py-32 transition-colors duration-500 ${
        darkMode ? 'bg-gray-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span
            className={`inline-block text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            Portfolio
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins tracking-tight mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Real projects I've built while learning — each one a stepping stone toward mastery.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filterCategories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-transparent shadow-lg shadow-indigo-500/25'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-indigo-500/50'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                darkMode={darkMode}
                index={index}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More coming */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className={`mt-12 text-center p-6 rounded-2xl border border-dashed ${
            darkMode
              ? 'border-gray-700 text-gray-500'
              : 'border-gray-300 text-gray-400'
          }`}
        >
          <p className="text-sm font-medium">
            🚧 More projects coming soon — always building, always shipping.
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            darkMode={darkMode}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
