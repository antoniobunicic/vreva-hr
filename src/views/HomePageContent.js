'use client';
import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';
import Services from '../components/Services';
import Contact from '../components/Contact';

// Background tone for each section; the shared canvas eases between them.
// Contact keeps its own background, so it isn't listed.
const SECTION_TONES = { hero: 'base', services: 'light', projects: 'base' };

function HomePageContent() {
  const [tone, setTone] = useState('base');

  // The section crossing the middle of the screen sets the background tone
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setTone(SECTION_TONES[entry.target.id]);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    Object.keys(SECTION_TONES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.slice(1);
        const el = document.getElementById(id);
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
        }
      }
    };

    // Handle hash on initial load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <>
      <div className="home-canvas" data-tone={tone}>
        <Hero />
        <Services />
        <FeaturedProjects />
      </div>
      <Contact />
    </>
  );
}

export default HomePageContent;
