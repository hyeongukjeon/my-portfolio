import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import Projects from './components/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Pictures from './pages/Pictures';
import About from './pages/About';
import Contact from './pages/Contact';
import Research from './pages/Research';
import Header from './components/Header';
import Footer from './components/Footer';
import { MotionPreferencesProvider } from './components/MotionPreferences';

function Layout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <MotionPreferencesProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/research" element={<Research />} />
            <Route path="/photos" element={<Pictures />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </MotionPreferencesProvider>
  );
}

export default App;
