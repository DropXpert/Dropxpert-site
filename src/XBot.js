import React from 'react';
import { usePageMeta } from './seo';
import Header from './components/Header';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

const XBot = () => {
  usePageMeta({
    title: 'X Bot DropXpert | AI Twitter Automation',
    description:
      'Automate Twitter/X with AI-powered replies, targeted user scraping, and keyword-based outreach. Built by DropXpert.',
    canonical: '/xbot',
    structuredData: {},
  });
  return (
    <>
      <Header />
      <Features />
      <HowItWorks />
      <FAQ />
      <Contact />
    </>
  );
};

export default XBot;
