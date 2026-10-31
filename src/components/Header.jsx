import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import projects from '../data/projectsData';
import { useMotionPreferences } from './MotionPreferences';
import DigitalClock from './DigitalClock';

const researchSlugs = new Set(projects.filter((project) => project.category === 'Research').map((project) => project.slug));
const navItems = [
  { label: 'Works', href: '/projects' },
  { label: 'Research', href: '/research' },
  { label: 'Photos', href: '/photos' },
  { label: 'About', href: '/about' },
];

function seoulTime() {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' }).format(new Date());
}

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState(seoulTime);
  const { motionOn, reducedMotion, toggleMotion } = useMotionPreferences();
  const detailSlug = location.pathname.match(/^\/projects\/([^/]+)/)?.[1];
  const sectionPath = detailSlug && researchSlugs.has(detailSlug) ? '/research' : location.pathname;

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    const timer = window.setInterval(() => setTime(seoulTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (href) => href === '/projects'
    ? sectionPath === '/' || sectionPath === '/home' || sectionPath.startsWith('/projects')
    : sectionPath === href;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-wordmark" aria-label="Hyeonguk Jeon home"><span className="site-wordmark__symbol" aria-hidden="true">hj.</span><span className="site-wordmark__name">HYEONGUK JEON<span>Architecture &amp; Urbanism</span></span></Link>
        <nav id="primary-navigation" className={`site-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => <Link key={item.href} to={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link>)}
          <Link to="/contact" className="site-navigation__mobile-contact">Contact</Link>
        </nav>
        <div className="site-header__tools">
          <DigitalClock time={time} />
          <button type="button" className="icon-control" aria-label={motionOn ? 'Pause motion' : 'Play motion'} title={reducedMotion ? 'System reduced motion is enabled' : motionOn ? 'Pause motion' : 'Play motion'} onClick={toggleMotion} disabled={reducedMotion}>{motionOn ? <Pause size={15} /> : <Play size={15} />}</button>
          <Link to="/contact" className="site-contact">Let&apos;s talk <ArrowUpRight size={16} /></Link>
          <button type="button" className="icon-control site-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} title={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>
  );
}
