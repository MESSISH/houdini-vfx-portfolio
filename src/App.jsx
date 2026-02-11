import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';

import Navbar from './components/Navbar';
import ShowreelModal from './components/ShowreelModal';
import CustomCursor from './components/CustomCursor';
import FilmGrain from './components/FilmGrain';
import Loader from './components/Loader';
import { playSound } from './utils/sounds';

// Lazy Load Pages for Performance
const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const HDALab = lazy(() => import('./pages/HDALab'));
const Breakdowns = lazy(() => import('./pages/Breakdowns'));
const Contact = lazy(() => import('./pages/Contact'));

// Cinematic Page Transitions
const pageVariants = {
  initial: {
    opacity: 0,
    filter: 'blur(10px)',
    scale: 0.98
  },
  in: {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] // Custom bezier for "luxurious" feel
    }
  },
  out: {
    opacity: 0,
    filter: 'blur(10px)',
    scale: 1.02,
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  }
};

const PageWrapper = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    className="w-full h-full"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = ({ onPlayReel, isXray, setIsXray }) => {
  const location = useLocation();

  useEffect(() => {
    // Play shutter sound on route change
    try { playSound('shutter'); } catch (e) { }

    // Reset X-Ray mode when leaving the home page
    if (location.pathname !== '/') {
      setIsXray(false);
    }

    window.scrollTo(0, 0);
  }, [location, setIsXray]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home onPlayReel={onPlayReel} isXray={isXray} setIsXray={setIsXray} /></PageWrapper>} />
        <Route path="/work" element={<PageWrapper><Work /></PageWrapper>} />
        <Route path="/hda-lab" element={<PageWrapper><HDALab /></PageWrapper>} />
        <Route path="/breakdowns" element={<PageWrapper><Breakdowns /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isXray, setIsXray] = useState(false);

  useEffect(() => {
    // Attempt to play ambience after interaction or immediately if allowed
    const startAmbience = () => {
      playSound('ambience');
      window.removeEventListener('click', startAmbience);
    };
    window.addEventListener('click', startAmbience);
    return () => window.removeEventListener('click', startAmbience);
  }, []);

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onLoadingComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-weta-black text-white selection:bg-white selection:text-black font-sans cursor-none">
          <CustomCursor isXray={isXray} />
          {/* <FilmGrain /> */}
          <Navbar />

          <main className="relative min-h-screen">
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center text-weta-accent font-mono text-xs">LOADING SIMULATION...</div>}>
              <AnimatedRoutes
                onPlayReel={() => setShowreelOpen(true)}
                isXray={isXray}
                setIsXray={setIsXray}
              />
            </Suspense>
          </main>

          <ShowreelModal
            isOpen={showreelOpen}
            onClose={() => setShowreelOpen(false)}
          />
          <Analytics />
        </div>
      )}
    </Router>
  );
}

export default App;
