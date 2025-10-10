import React from 'react';
import HomeHeader from './components/HomeHeader';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';

const Home = () => {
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
