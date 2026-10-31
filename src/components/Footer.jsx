import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="archive-shell site-footer__main"><div><p className="micro-label">Ideas, questions, collaborations</p><h2>Good things start<br />with a conversation.</h2></div><Link to="/contact" className="site-footer__cta" aria-label="Get in touch" title="Get in touch"><ArrowUpRight size={48} strokeWidth={1.3} /></Link></div>
      <div className="archive-shell site-footer__meta"><p className="micro-label">&copy; {new Date().getFullYear()} Hyeonguk Jeon</p><p className="micro-label">Architecture / Urban design / Research</p><Link className="micro-label" to="/contact">Get in touch</Link></div>
    </footer>
  );
}
