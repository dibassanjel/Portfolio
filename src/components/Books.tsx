import { motion } from 'framer-motion';

interface BooksProps {
  darkMode: boolean;
}

const books = [
  'Ikigai',
  'Rich Dad Poor Dad',
  'The Psychology of Money',
  'Eat That Frog!',
  'The 48 Laws of Power',
  'Steve Jobs in Exile',
  'The Subtle Art of Not Giving a F*ck',
];

export default function Books({ darkMode }: BooksProps) {
  return (
    <section
      id="books"
      className={`py-20 sm:py-24 transition-colors duration-300 ${
        darkMode ? 'bg-gray-950' : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <span className={`block text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${
              darkMode ? 'text-indigo-400' : 'text-indigo-600'
            }`}>
              Reading
            </span>
            <h2 className={`text-3xl sm:text-4xl font-semibold tracking-tight ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Books I’ve Read
            </h2>
          </div>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {books.length} titles
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {books.map((book, index) => (
            <motion.li
              key={book}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className={`min-h-24 flex items-center gap-4 rounded-xl border p-5 ${
                darkMode
                  ? 'bg-gray-900 border-gray-800 text-gray-100'
                  : 'bg-gray-50 border-gray-200 text-gray-800'
              }`}
            >
              <span className={`font-mono text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-medium leading-snug">{book}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
