import React from 'react';
import Hero from './Hero';
import PopularCourses from './PopularCourses';
import Categories from './Categories';
import Instructors from './Instructors';
import Testimonials from './Testimonials';
import Stats from './Stats';
import APropos from './APropos';

const accueil = () => {
  return (
    <>
      <Hero />
      <Stats />
      <PopularCourses />
      <Categories />
      <Instructors />
      < APropos/>
      <Testimonials />
    
    </>
  );
};

export default accueil;