import { useState, useEffect } from 'react';
import { Menu, X, Github, FileText, ArrowRight, Terminal, Sun, Moon } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenConsole?: () => void;
}

export default function Navbar({ onOpenResume, onOpenConsole }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'journey', 'skills', 'projects', 'architecture', 'problem-solving', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Architecture', href: '#architecture', id: 'architecture' },
    { label: 'Problem Solving', href: '#problem-solving', id: 'problem-solving' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const themeButton = (
    <button
      id="theme-toggle"
      type="button"
      onClick={toggleTheme}
      className="btn-secondary p-2"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
    >
      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${isScrolled ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-xs py-2.5' : 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xs border-b border-zinc-100 dark:border-zinc-900 py-3.5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" id="navbar-brand-link" className="flex items-center gap-3 group rounded-md p-1">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-700 shadow-xs shrink-0 bg-zinc-950">
            <img src="/biruk_photo.jpg" alt={PERSONAL_INFO.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold tracking-tight text-black dark:text-white">{PERSONAL_INFO.name}</span>
            <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 font-semibold tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              ASTU • Full-Stack & AI/ML
            </span>
          </div>
        </a>

        <nav id="desktop-nav-links" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a key={link.id} id={`nav-link-${link.id}`} href={link.href}
                className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${isActive ? 'text-black dark:text-white bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-bold' : 'text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 font-semibold'}`}>
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-2">
          {themeButton}
          {onOpenConsole && (
            <button onClick={onOpenConsole} className="btn-secondary px-2.5 py-1.5 text-xs" title="Open Interactive Developer Terminal">
              <Terminal className="w-3.5 h-3.5" /><span>Terminal</span>
            </button>
          )}
          <a id="nav-github-link" href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="btn-secondary p-2"><Github className="w-4 h-4" /></a>
          <button id="nav-resume-button" onClick={onOpenResume} className="btn-secondary px-3 py-1.5 text-xs"><FileText className="w-3.5 h-3.5" /><span>Resume</span></button>
          <a id="nav-contact-button" href="#contact" className="btn-primary px-3.5 py-1.5 text-xs"><span>Connect</span><ArrowRight className="w-3.5 h-3.5" /></a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">{themeButton}<button id="mobile-menu-trigger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="btn-secondary p-2" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}>{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu class="w-5 h-5" />}</button></div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="lg:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-4 pt-3 pb-6 space-y-2 mt-2 shadow-xl">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a key={link.id} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${activeSection === link.id ? 'text-black dark:text-white bg-zinc-100 dark:bg-zinc-800 font-bold' : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>{link.label}</a>
            ))}
          </div>
          <div class="pt-4 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-3 gap-2">
            {onOpenConsole && <button onClick={() => { setMobileMenuOpen(false); onOpenConsole(); }} className="btn-secondary py-2 text-xs"><Terminal className="w-3.5 h-3.5" /><span>CLI</span></button>}
            <button onClick={() => { setMobileMenuOpen(false); onOpenResume(); }} className="btn-secondary py-2 text-xs"><FileText className="w-3.5 h-3.5" /><span>Resume</span></button>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="btn-primary py-2 text-xs"><span>Connect</span></a>
          </div>
        </div>
      )}
    </header>
  );
}
