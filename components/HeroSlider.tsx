
import React, { useState, useEffect, useCallback } from 'react';
import { HERO_SLIDES } from '../constants.tsx';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface HeroSliderProps {
  onBookNow: () => void;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ onBookNow }) => {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative h-[85vh] md:h-screen w-full overflow-hidden max-w-full">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover scale-105 animate-slow-zoom pointer-events-none" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 pointer-events-none"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-6 z-10">
            <div className={`transition-all duration-1000 transform ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-6 text-white drop-shadow-2xl leading-tight">
                {slide.title}
              </h1>
              <p className="text-base sm:text-lg md:text-2xl text-gray-200 mb-8 md:mb-10 max-w-2xl mx-auto drop-shadow-lg px-2">
                {slide.desc}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prevSlide}
        className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold/40 p-3 md:p-4 rounded-full backdrop-blur-md border border-white/20 transition-all z-20"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>
      <button 
        onClick={nextSlide}
        className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold/40 p-3 md:p-4 rounded-full backdrop-blur-md border border-white/20 transition-all z-20"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-20">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 md:w-10 bg-gold' : 'w-1.5 md:w-2 bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
