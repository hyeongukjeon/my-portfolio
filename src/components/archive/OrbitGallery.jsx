import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useAnimationFrame } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useMotionPreferences } from '../MotionPreferences';
import { projectNumber } from './archiveData';

export default function OrbitGallery({ projects, selected, onSelect }) {
  const stageRef = useRef(null);
  const tilesRef = useRef([]);
  const geometryRef = useRef({ width: 1000, height: 510 });
  const rotation = useRef(0);
  const visible = useRef(true);
  const [compact, setCompact] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { motionOn, reducedMotion, toggleMotion } = useMotionPreferences();
  const orbitProjects = compact ? projects.slice(0, 8) : projects;

  // Animate transforms directly so the gallery does not re-render every frame.
  const positionTiles = () => {
    const { width, height } = geometryRef.current;
    const small = width < 600;
    const radiusX = small ? width * 0.355 : Math.min(width * 0.36, 465);
    const radiusY = small ? Math.min(height * 0.34, 145) : Math.min(height * 0.36, 194);
    tilesRef.current.slice(0, orbitProjects.length).forEach((tile, index) => {
      if (!tile) return;
      const angle = (index / orbitProjects.length) * Math.PI * 2 + rotation.current - Math.PI / 2;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      tile.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${Math.cos(angle) * -12}deg)`;
      tile.style.zIndex = String(Math.round(20 + Math.sin(angle) * 10));
      tile.style.top = `${height / 2}px`;
    });
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const resize = new ResizeObserver(([entry]) => {
      geometryRef.current = { width: entry.contentRect.width, height: entry.contentRect.height };
      setCompact(entry.contentRect.width < 600);
    });
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; });
    resize.observe(stage);
    observer.observe(stage);
    return () => { resize.disconnect(); observer.disconnect(); };
  }, []);

  useAnimationFrame((_, delta) => {
    if (motionOn && !hovered && visible.current && !document.hidden) {
      rotation.current += Math.min(delta, 40) * 0.00007;
    }
    if (visible.current) positionTiles();
  });

  return (
    <section
      ref={stageRef}
      className="orbit-stage"
      aria-label="Project orbit"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
      }}
    >
      <div className="orbit-stage__top micro-label"><span>Selected perspectives</span><span>01 &mdash; {String(projects.length).padStart(2, '0')}</span></div>
      <div className="orbit-axis orbit-axis--horizontal" aria-hidden="true" />
      <div className="orbit-axis orbit-axis--vertical" aria-hidden="true" />
      <div className="orbit-center">
        <span className="orbit-center__eyebrow micro-label">In the archive / {projectNumber(selected)}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={selected.slug} initial={motionOn ? { opacity: 0, y: 7 } : false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
            <h2>{selected.title}</h2>
            <p>{selected.year} <span aria-hidden="true">/</span> {selected.location}</p>
          </motion.div>
        </AnimatePresence>
        <Link to={`/projects/${selected.slug}`} className="orbit-open" aria-label={`View ${selected.title}`} title={`View ${selected.title}`}><ArrowUpRight size={21} strokeWidth={1.5} /></Link>
      </div>
      {orbitProjects.map((project, index) => (
        <Link
          key={project.slug}
          ref={(node) => { tilesRef.current[index] = node; }}
          to={`/projects/${project.slug}`}
          className={`orbit-tile${selected.slug === project.slug ? ' is-selected' : ''}`}
          aria-label={`Open ${project.title}`}
          onPointerEnter={() => onSelect(project)}
          onFocus={() => onSelect(project)}
        >
          <img src={project.thumbnail} alt="" draggable="false" />
          <span>{projectNumber(project)}</span>
        </Link>
      ))}
      <div className="orbit-stage__bottom">
        <span className="micro-label">Architecture / Urban systems / Spatial research</span>
        <button type="button" className="icon-control" onClick={toggleMotion} disabled={reducedMotion} aria-label={motionOn ? 'Pause motion' : 'Play motion'} title={reducedMotion ? 'System reduced motion is enabled' : motionOn ? 'Pause motion' : 'Play motion'}>{motionOn ? <Pause size={15} /> : <Play size={15} />}</button>
      </div>
    </section>
  );
}
