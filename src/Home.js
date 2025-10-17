import React from 'react';
import { usePageMeta } from './seo';
import HomeHeader from './components/HomeHeader';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';

const Home = () => {
  usePageMeta({
    title: 'FaiziDX | Web3 Automation & Frontend Portfolio',
    description:
      'Portfolio of Faizi (DropXpert): Web3 automation, AI growth tools, and production-ready frontend dashboards.',
    canonical: '/',
    structuredData: {},
  });
  return (
    <>
      <HomeHeader />
      <About />
      <Services />
      <Projects />
      <Contact />
    </>
  );
}

export default Home;
