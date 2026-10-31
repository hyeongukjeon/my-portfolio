import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Asterisk, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { categories, categoryLabel, designProjects } from './archiveData';
import OrbitGallery from './OrbitGallery';
import ProjectCollection from './ProjectCollection';

function ViewSwitch({ view, onChange }) {
  return (
    <div className="view-switch" role="group" aria-label="Project view">
      <button type="button" className="icon-control" aria-label="Grid view" title="Grid view" aria-pressed={view === 'grid'} onClick={() => onChange('grid')}><LayoutGrid size={17} /></button>
      <button type="button" className="icon-control" aria-label="List view" title="List view" aria-pressed={view === 'list'} onClick={() => onChange('list')}><List size={19} /></button>
    </div>
  );
}

export default function WorksArchive({ home = false }) {
  const [category, setCategory] = useState('All');
  const [view, setView] = useState('grid');
  const [selectedSlug, setSelectedSlug] = useState(null);
  const filtered = category === 'All' ? designProjects : designProjects.filter((project) => project.category === category);
  const selected = filtered.find((project) => project.slug === selectedSlug) || filtered[0];
  const years = designProjects.map((project) => Number(project.year));

  return (
    <main className={`archive-page${home ? ' archive-page--home' : ''}`}>
      <div className="archive-shell">
        <section className="archive-masthead">
          <div>
            <p className="micro-label archive-eyebrow">Hyeonguk Jeon <span>/</span> Selected archive</p>
            <h1>WORKS<span className="archive-title__count">({String(designProjects.length).padStart(2, '0')})</span><span className="archive-asterisk" aria-hidden="true"><Asterisk strokeWidth={1.7} /></span></h1>
          </div>
          <div className="archive-intro"><p>Architecture, urban systems,<br />and the spaces in between.</p><span className="micro-label">An ongoing collection / {Math.min(...years)}&ndash;{Math.max(...years)}</span></div>
        </section>

        <div className="archive-toolbar">
          <div className="archive-filters" role="group" aria-label="Project category">
            {categories.map((item) => (
              <button type="button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setSelectedSlug(null); }}>
                {categoryLabel(item)}<span>{item === 'All' ? designProjects.length : designProjects.filter((project) => project.category === item).length}</span>
              </button>
            ))}
          </div>
          <span className="micro-label archive-toolbar__note">Independent practice &amp; exploration</span>
        </div>
      </div>

      {home && selected && <OrbitGallery projects={filtered} selected={selected} onSelect={(project) => setSelectedSlug(project.slug)} />}

      <section className="archive-shell archive-collection-section" aria-label="Projects">
        <div className="collection-heading">
          <p className="micro-label">{category === 'All' ? 'Selected projects' : categoryLabel(category)} <span>/ {String(filtered.length).padStart(2, '0')}</span></p>
          <ViewSwitch view={view} onChange={setView} />
        </div>
        <ProjectCollection projects={filtered} view={view} />
      </section>

      {home && <>
        <div className="archive-marquee" aria-hidden="true"><div>{[0, 1].map((copy) => <span key={copy}>SPACE. <Asterisk /> SYSTEMS. <Asterisk /> PEOPLE. <Asterisk /> </span>)}</div></div>
        <section className="archive-about archive-shell"><div><p className="micro-label">A little context / About</p><h2>From the scale of a room<br />to the life of a city.</h2></div><div className="archive-about__copy"><p>I explore how architecture, landscape, and infrastructure shape everyday life. My work brings spatial research and design together, across buildings, cities, and the connections between them.</p><Link to="/about" className="text-link">More about me <ArrowUpRight size={19} /></Link></div></section>
      </>}
    </main>
  );
}
