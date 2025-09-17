import React from 'react';
import Hero from "../components/Hero";
import CoursesList from "../components/CourseList";
import CategoriesList from "../components/CategoriesList";
import Navbar from '../components/Navbar';

const HomePage = () => {
  return (
    <div className='holder'>
      <Navbar/>
      <Hero />
      <CoursesList />
      <CategoriesList />
    </div>
  )
}

export default HomePage