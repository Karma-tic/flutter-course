import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, ArrowUpRight } from 'lucide-react';
import { siFlutter } from 'simple-icons';
import { BrandIcon } from './BrandIcon';
import { siteConfig, ROADMAP_URL } from '../config/site';
import { useProgress } from '../context/ProgressContext';
import { coreLessons } from '../data/curriculum';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenPlanner: () => void;
}


// Keep the header to the four things people use most. Everything else is in the footer.
const primary = [
  { to: '/', label: 'Course' },
  { to: '/crud-lab', label: 'CRUD lab' },
  { to: '/exam-prep', label: 'Mock tests' },
  { to: '/cheat-sheets', label: 'Cheat sheets' },
];
const secondary = [
  { to: '/practice', label: 'Practice lab' },
  { to: '/glossary', label: 'Glossary' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { progress } = useProgress();
  const done = coreLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const TOTAL = coreLessons.length;

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); onOpenSearch(); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onOpenSearch]);

  const pct = Math.round((done / (TOTAL || 1)) * 100);
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors ${isActive ? 'bg-neutral-900 text-neutral-100' : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100'}`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-neutral-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/" className="group inline-flex min-h-11 items-center gap-2 rounded-md" aria-label={`${siteConfig.shortName}, home`}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-star transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
              <g stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 3v18" /><path d="M4.2 7.5l15.6 9" /><path d="M4.2 16.5l15.6-9" /></g>
            </svg>
            <span className="font-mono text-[15px] font-medium tracking-tight text-neutral-100">karmatix</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[15px] text-neutral-500">/<BrandIcon icon={siFlutter} className="h-3.5 w-3.5" color="#13b9fd" />flutter</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {primary.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>)}
          <a href={ROADMAP_URL} className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-neutral-100">
            Roadmap <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button onClick={onOpenSearch} className="inline-flex h-10 items-center gap-2 rounded-full border border-neutral-800 px-3 text-sm text-neutral-400 transition-colors hover:border-neutral-700 hover:text-neutral-100" aria-label="Search">
            <Search className="h-4 w-4" /><span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 lg:inline-block">⌘K</kbd>
          </button>
          <Link to="/" className="hidden h-10 items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 text-sm font-medium text-neutral-100 transition-colors hover:border-ember/70 md:inline-flex" title={`${done} of ${TOTAL} lessons done`}>
            <span className="relative h-1.5 w-12 overflow-hidden rounded-full bg-neutral-800"><span className="absolute inset-y-0 left-0 rounded-full bg-ember" style={{ width: `${pct}%` }} /></span>
            {pct}%
          </Link>
          <button onClick={() => setOpen((o) => !o)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-colors hover:border-neutral-700 hover:text-neutral-100 lg:hidden" aria-expanded={open} aria-controls="kx-mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="kx-mobile-nav" className="border-t border-neutral-800 bg-neutral-900 px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {[...primary, ...secondary].map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `flex min-h-12 items-center border-b border-neutral-800 text-base font-medium ${isActive ? 'text-ember' : 'text-neutral-100'}`}>{l.label}</NavLink>
              </li>
            ))}
            <li><a href={ROADMAP_URL} className="flex min-h-12 items-center justify-between border-b border-neutral-800 text-base text-neutral-100">Flutter roadmap <ArrowUpRight className="h-4 w-4" /></a></li>
            <li><a href="https://learn.karmatix.in/roadmaps/" className="flex min-h-12 items-center justify-between text-base text-neutral-400">All stack roadmaps <ArrowUpRight className="h-4 w-4" /></a></li>
          </ul>
        </nav>
      )}
    </header>
  );
};
