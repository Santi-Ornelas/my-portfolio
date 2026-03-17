import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Hero from '../Hero';
import SummaryCards from '../Home/SummaryCards';
import About from '../About';
import ProfessionalJourney from '../ProfessionalJourney';
import Projects from '../Projects';
import LifeAndInterests from '../BehindResume';
import ContactSection from '../../Components/ContactSection';

import { personalData } from '../../data/profilePersonalData';
import { experiences } from '../../data/profileExperience';
import { educations } from '../../data/profileEdu';

import html from '../../Assets/html.svg';
import css from '../../Assets/css.svg';
import js from '../../Assets/javascript.svg';
import react from '../../Assets/react.svg';
import microsoft from '../../Assets/microsoftoffice.svg';
import tailwind from '../../Assets/tailwind.svg';
import python from '../../Assets/python.svg';
import fastapi from '../../Assets/fastapi.svg';
import figma from '../../Assets/figma.svg';
import matlab from '../../Assets/matlab.svg';
import numpy from '../../Assets/numpy.svg';
import pandas from '../../Assets/pandas.svg';
import postgresql from '../../Assets/postgresql.svg';

const Home = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  const skillsData = [
    { name: 'HTML', icon: html },
    { name: 'CSS', icon: css },
    { name: 'JavaScript', icon: js },
    { name: 'React', icon: react },
    { name: 'Tailwind', icon: tailwind },
    { name: 'Microsoft Office', icon: microsoft },
    { name: 'Python', icon: python },
    { name: 'FastAPI', icon: fastapi },
    { name: 'Numpy', icon: numpy },
    { name: 'Pandas', icon: pandas },
    { name: 'Matlab', icon: matlab },
    { name: 'PostgreSQL', icon: postgresql },
    { name: 'Figma', icon: figma },
  ];

  const lifeStories = [
    {
      title: 'Core Beliefs: Built on Discipline, Not Just Talent',
      description: 'I believe talent fades without grit. What drives me is hard work, curiosity, and the pride of owning what I build. Growth starts with steep challenges and showing up, even when it\'s hard.',
      image: null,
    },
    {
      title: 'Physical Test: 26.2 Miles of Pure Will',
      description: 'I ran the San Francisco Marathon with no proper training — just to prove to myself I could. The aftermath? Brutal. The lesson? You\'re capable of far more than comfort allows.',
      image: null,
    },
    {
      title: 'Mental Expansion: 150 Books in 3 Years',
      description: 'During my Bachelor\'s, I pushed my cognitive limits by devouring books across finance, psychology, philosophy, and politics. Neuroplasticity is real — your brain becomes what you feed it.',
      image: null,
    },
    {
      title: 'Curiosity Frontier: Genetic Engineering at Stanford',
      description: 'While at Oliver Wyman, I dove deep into genetic tech through an advanced Stanford course. To understand how innovation reshapes life, food, medicine, and the societies we build.',
      image: null,
    },
    {
      title: 'Early Grit: Cadet of the Year',
      description: 'As the first Hispanic to earn \'Cadet of the Year\' in a 200+ cohort, I learned discipline young. National Junior Honor Society and 100+ hours of community service.',
      image: null,
    },
  ];

  return (
    <div className="dark:bg-[#0d1224] bg-slate-50 dark:text-gray-100 text-slate-900 min-h-screen w-full relative overflow-x-hidden transition-colors duration-300">
      <main className="flex flex-col items-center px-4 md:px-10 lg:px-16 w-full max-w-screen-xl mx-auto space-y-32 pb-20">
        <Hero personalData={personalData} />
        <SummaryCards />
        <About personalData={personalData} skillsData={skillsData} />
        <ProfessionalJourney experiences={experiences} educations={educations} />
        <Projects />
        <LifeAndInterests lifeStories={lifeStories} />
        <ContactSection />
      </main>
    </div>
  );
};

export default Home;
