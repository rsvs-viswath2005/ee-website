import React, { useEffect, useState } from 'react';
import './App.css';
import AppContent from './AppContent';

function App() {
  const [showAssessmentForm, setShowAssessmentForm] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [showAboutMega, setShowAboutMega] = useState(false);
  const [showMega, setShowMega] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const syncWithHash = () => {
      const hash = window.location.hash.replace('#', '');
      setActivePage(hash || 'home');
    };

    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedInDropdown = e.target.closest('.megamenu');
      const clickedDropdownLink =
        e.target.classList.contains('mega-menu-link') ||
        e.target.closest('.mega-menu-link');

      if (!clickedInDropdown || clickedDropdownLink) {
        setShowMega(false);
        setShowAboutMega(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const canUseCustomCursor = () =>
      window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 992;

    let enabled = false;
    const updateEnabled = () => {
      const next = canUseCustomCursor();
      if (next === enabled) return;
      enabled = next;
      document.body.classList.toggle('has-custom-cursor', enabled);
    };

    const handleMove = (e) => {
      if (!enabled) return;
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };

    updateEnabled();
    window.addEventListener('resize', updateEnabled);
    window.addEventListener('mousemove', handleMove, { passive: true });

    return () => {
      window.removeEventListener('resize', updateEnabled);
      window.removeEventListener('mousemove', handleMove);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <>
      <AppContent
        activePage={activePage}
        scrolled={scrolled}
        showAssessmentForm={showAssessmentForm}
        showAboutMega={showAboutMega}
        showMega={showMega}
        setActivePage={setActivePage}
        setShowAssessmentForm={setShowAssessmentForm}
        setShowAboutMega={setShowAboutMega}
        setShowMega={setShowMega}
      />
    
    </>
  );
}

export default App;

