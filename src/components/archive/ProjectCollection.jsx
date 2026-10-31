import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categoryLabel, projectNumber } from './archiveData';
import { useMotionPreferences } from '../MotionPreferences';

export default function ProjectCollection({ projects, view }) {
  const { motionOn } = useMotionPreferences();

  return (
    <motion.div layout={motionOn} className={`project-collection project-collection--${view}`} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project, index) => (
          <motion.article key={project.slug} layout={motionOn} initial={motionOn ? { opacity: 0, y: 16 } : false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: motionOn ? 0.32 : 0 }}>
            <Link to={`/projects/${project.slug}`} className="work-card">
              <div className="work-card__media">
                <img src={project.thumbnail} alt={`${project.title} project preview`} loading={index < 2 ? 'eager' : 'lazy'} />
                <span className="work-card__category micro-label">{categoryLabel(project.category)}</span>
                <span className="work-card__image-number micro-label">{projectNumber(project)}</span>
                <span className="work-card__open" aria-hidden="true"><ArrowUpRight size={25} strokeWidth={1.5} /></span>
              </div>
              <div className="work-card__body">
                <span className="work-card__number micro-label">{projectNumber(project)}</span>
                <div className="work-card__name"><h2>{project.title}</h2><p>{project.program}</p></div>
                <span className="work-card__year micro-label">{project.year}</span>
                <ArrowUpRight className="work-card__arrow" size={23} strokeWidth={1.4} aria-hidden="true" />
              </div>
            </Link>
          </motion.article>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
