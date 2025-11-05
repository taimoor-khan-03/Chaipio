import React from 'react';
import HeroSection from '../ui/HeroSection';
import About from '@/app/ui/About';
import TeaCard from '../ui/TeaCard';
import Info from '../ui/Info'
import ProductCard  from '../ui/ProductCard';
import GetCard from '../ui/GetCard';
import Section from '../ui/Section';

const LandingPage = () => {
  return (
    <>
    <HeroSection />
    <About/>
    <TeaCard/>
    <Info/>
    <ProductCard />
    <GetCard/>
    <Section/>
    </>
  )
}

export default  LandingPage