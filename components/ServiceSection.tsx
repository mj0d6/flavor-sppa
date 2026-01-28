
import React, { useState, useEffect, useRef } from 'react';
import { ServiceType, Service } from '../types.ts';
import { 
  Sparkles, Wind, Heart, Star, ChevronLeft, ChevronRight, Zap, 
  Activity, Flame, Target, Footprints, Dumbbell, Flower2, Droplets
} from 'lucide-react';
import { SERVICES, REVIEWS } from '../constants.tsx';

interface ServiceSectionProps {
  onBookNow: (type: ServiceType) => void;
  onViewDetails: (service: Service) => void;
}

const IconMap = {
  Wind: <Wind className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Heart: <Heart className="w-4 h-4" />,
  Star: <Star className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Target: <Target className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  Dumbbell: <Dumbbell className="w-4 h-4" />,
  Flower2: <Flower2 className="w-4 h-4" />,
  Droplets: <Droplets className="w-4 h-4" />
};

const ServiceSection: React.FC<ServiceSectionProps> = ({ onBookNow, onViewDetails }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const maxIndex = SERVICES.length - 1;

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    if (distance > 50) next();
    else if (distance < -50) prev();
  };

  return (
    <section 
      className="py-14 md:py-24 bg-[#fcfbf9] overflow-hidden" 
      id="services"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Navigation Dots Container (Mobile/Desktop) */}
        <div 
          className="relative group mb-8"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Navigation Arrows - Match screenshot circle buttons */}
          <button 
            onClick={prev}
            className="absolute -right-2 md:-right-6 top-[35%] md:top-1/2 -translate-y-1/2 z-40 bg-white p-2.5 md:p-3 rounded-full border border-gray-100 text-gray-400 shadow-md hover:text-gold transition-all active:scale-90"
            aria-label="السابق"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button 
            onClick={next}
            className="absolute -left-2 md:-left-6 top-[35%] md:top-1/2 -translate-y-1/2 z-40 bg-white p-2.5 md:p-3 rounded-full border border-gray-100 text-gray-400 shadow-md hover:text-gold transition-all active:scale-90"
            aria-label="التالي"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Container */}
          <div className="overflow-visible">
            <div 
              className="flex transition-transform duration-700 cubic-bezier(0.65, 0, 0.35, 1)"
              style={{ transform: `translateX(${currentIndex * 100}%)` }}
            >
              {SERVICES.map((service, idx) => (
                <div 
                  key={idx} 
                  className="w-full flex-shrink-0 px-1 md:px-4"
                >
                  <div 
                    className={`relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] bg-white border border-gray-100 transition-all duration-700 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)] ${
                      currentIndex === idx 
                        ? 'scale-100 opacity-100' 
                        : 'scale-95 opacity-5 grayscale'
                    }`}
                  >
                    <div className="flex flex-col min-h-[620px] md:min-h-[480px]">
                      {/* Image Area with the Large Red Seal */}
                      <div className="w-full h-72 md:h-80 overflow-hidden relative">
                        <img src={service.image} alt={service.type} className="w-full h-full object-cover" />
                        
                        {/* THE RED STAMP/SEAL - MATCHED TO SCREENSHOT */}
                        {service.type === ServiceType.FLAVOR_EXCEPTIONAL && (
                          <div className="absolute top-1/2 -translate-y-1/2 -right-8 z-30 pointer-events-none transform -rotate-12 animate-[bounce_5s_infinite]">
                            <div className="w-44 h-44 md:w-56 md:h-56 rounded-full border-[6px] border-white/30 p-1 flex items-center justify-center">
                              <div className="w-full h-full rounded-full bg-red-600 border-[5px] border-white flex flex-col items-center justify-center text-white text-center shadow-2xl relative overflow-hidden px-4">
                                 {/* Grungy Texture Overlay Effect */}
                                 <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '4px 4px'}}></div>
                                 
                                 <div className="relative z-10 flex flex-col items-center">
                                   <span className="text-[14px] md:text-[18px] font-black leading-tight drop-shadow-md">الآن</span>
                                   <span className="text-[20px] md:text-[26px] font-black leading-none my-1 tracking-tighter drop-shadow-md border-y border-white/40 py-1 w-full">احصل على</span>
                                   <span className="text-[18px] md:text-[24px] font-black leading-tight drop-shadow-md">الخدمة مجاناً</span>
                                 </div>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      </div>

                      {/* Content Area - Typography focused as per screenshot */}
                      <div className="p-8 md:p-12 flex flex-col flex-1 text-right">
                        {/* Label */}
                        <div className="flex justify-end mb-2">
                           <span className="text-gold font-bold text-[12px] md:text-sm">خدمة حصرية</span>
                        </div>
                        
                        {/* Main Title */}
                        <h3 className="text-[28px] md:text-[38px] font-black text-[#1f1b18] mb-3 leading-none">
                          {service.type}
                        </h3>

                        {/* Promo Description - Red styled text as in screenshot */}
                        {service.type === ServiceType.FLAVOR_EXCEPTIONAL && (
                          <div className="mb-6 flex flex-col items-end">
                             <p className="text-red-600 font-black text-[15px] md:text-[17px] leading-relaxed mb-1">
                               عند تفعيل خاصية الجلسة الصامتة
                             </p>
                             <div className="flex items-center gap-2 text-red-600 font-black text-[13px] md:text-[15px]">
                               <div className="w-10 h-[1px] bg-red-600/30"></div>
                               مع استخدام كود (M15)
                               <div className="w-10 h-[1px] bg-red-600/30"></div>
                             </div>
                          </div>
                        )}
                        
                        {/* Description */}
                        <p className="text-[#4a443f] text-[13px] md:text-base mb-8 leading-relaxed font-bold opacity-60 max-w-lg">
                          {service.shortDesc} {service.longDesc.split('.')[0]}
                        </p>
                        
                        {/* Footer Section: Price and Button */}
                        <div className="mt-auto flex items-center justify-between pt-6">
                          <div className="flex flex-col items-end">
                            <span className="text-[10px] text-gray-400 font-black uppercase mb-1 tracking-wider">السعر التقريبي</span>
                            <div className="flex items-baseline gap-1">
                               <span className="text-3xl md:text-4xl font-black text-red-600 leading-none">{service.price.split(' ')[0]}</span>
                               <span className="text-[14px] md:text-[16px] font-black text-red-600">ر.س</span>
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => onViewDetails(service)}
                            className="px-6 md:px-10 py-4 rounded-2xl md:rounded-[1.5rem] gold-gradient text-white text-xs md:text-sm font-black shadow-xl shadow-gold/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                          >
                            استعراض التفاصيل
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Custom Indicators */}
        <div className="flex justify-center gap-1.5">
          {SERVICES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentIndex(i)} 
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentIndex ? 'w-8 bg-gold' : 'w-2 bg-gold/10'
              }`} 
              aria-label={`الذهاب للشريحة ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
