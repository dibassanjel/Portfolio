import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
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

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.slice(1);
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 110) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const section = document.getElementById(href.slice(1));
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    section?.scrollIntoView({ behavior });
  };

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-sm transition-colors ${
      activeSection === href.slice(1)
        ? darkMode
          ? 'text-emerald-300'
          : 'text-emerald-800'
        : darkMode
        ? 'text-gray-300 hover:text-white'
        : 'text-gray-600 hover:text-gray-950'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled
          ? darkMode
            ? 'border-gray-800 bg-gray-950/95'
            : 'border-gray-200 bg-white/95'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('#home');
          }}
          className={`text-base font-semibold tracking-tight ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Dibas<span className="text-indigo-500">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(link.href);
              }}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 md:inline-flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            onClick={toggleDarkMode}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              darkMode
                ? 'border-gray-700 text-gray-200 hover:bg-gray-800'
                : 'border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
              darkMode ? 'border-gray-700 text-gray-200' : 'border-gray-200 text-gray-700'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className={`border-t px-4 pb-4 pt-2 md:hidden ${
            darkMode ? 'border-gray-800 bg-gray-950' : 'border-gray-200 bg-white'
          }`}
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(link.href);
                }}
                aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                className={linkClass(link.href)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                handleNavClick('#contact');
              }}
              className="mt-2 rounded-lg bg-indigo-600 px-3 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-700"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
