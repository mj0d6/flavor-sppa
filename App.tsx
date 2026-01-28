
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import HeroSlider from './components/HeroSlider.tsx';
import ServiceSection from './components/ServiceSection.tsx';
import BookingForm from './components/BookingForm.tsx';
import SpecialistProfiles from './components/SpecialistProfiles.tsx';
import ServiceDetailsPage from './components/ServiceDetailsPage.tsx';
import PaymentPage from './components/PaymentPage.tsx';
import StaticInfo from './components/StaticInfo.tsx';
import Footer from './components/Footer.tsx';
import ChatWidget from './components/ChatWidget.tsx';
import { HOW_IT_WORKS, SAFETY_RULES, SERVICES } from './constants.tsx';
import { Lock, CheckCircle, Info, ArrowRight, ChevronLeft, MapPin, Sparkles } from 'lucide-react';
import { Service, ServiceType } from './types.ts';

type View = 'home' | 'booking' | 'specialists' | 'service-details' | 'payment' | 'about' | 'privacy' | 'terms' | 'instructions' | 'faqs' | 'how-it-works';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [preSelectedSpecialist, setPreSelectedSpecialist] = useState<string>('');
  const [preSelectedService, setPreSelectedService] = useState<ServiceType | undefined>(undefined);
  const [selectedServiceForDetails, setSelectedServiceForDetails] = useState<Service | null>(null);
  
  const [tempBookingData, setTempBookingData] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToBooking = (specialistCode?: string, serviceType?: ServiceType) => {
    if (specialistCode) {
      setPreSelectedSpecialist(specialistCode);
    } else {
      setPreSelectedSpecialist('');
    }

    if (serviceType) {
      setPreSelectedService(serviceType);
    } else {
      setPreSelectedService(undefined);
    }

    setCurrentView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSpecialists = () => {
    setCurrentView('specialists');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToServiceDetails = (service: Service) => {
    setSelectedServiceForDetails(service);
    setCurrentView('service-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToInfo = (view: View) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingSubmit = (data: any) => {
    setTempBookingData(data);
    setCurrentView('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSuccess = () => {
    // Payment Success logic
  };

  const announcementText = "الان ولمدة 24 ساعة فقط ، آحصل على خصم ( 100 ٪ ) من قيمة الجلسة واستمتع بمساج فلافور الإستثنائي ، عندك تفعيل خيار ( الجلسة الصامتة ) في صفحة الطلب لخدمة فلافور استثنائي ، انتقل لصفحة الدفع واستخدم كود ( M15 )";

  return (
    <div className="min-h-screen bg-[#fdfcfb] selection:bg-yellow-600 selection:text-white transition-colors duration-500 overflow-x-hidden w-full max-w-full relative flex flex-col">
      
      {/* Moving Announcement Bar */}
      <div className="bg-black text-red-600 py-2.5 overflow-hidden sticky top-0 z-[60] shadow-md border-b border-white/10">
        <div className="animate-marquee-ltr px-4 flex items-center gap-4">
          <Sparkles className="w-4 h-4 text-red-500/80 shrink-0" />
          <span className="text-xs md:text-sm font-black tracking-tight">
            {announcementText}
          </span>
          <Sparkles className="w-4 h-4 text-red-500/80 shrink-0" />
          <span className="mx-8 text-white/10">|</span>
          <Sparkles className="w-4 h-4 text-red-500/80 shrink-0" />
          <span className="text-xs md:text-sm font-black tracking-tight">
            {announcementText}
          </span>
        </div>
      </div>

      <Navbar 
        isScrolled={isScrolled} 
        currentView={currentView} 
        onNavigateHome={navigateToHome}
        onNavigateBooking={() => navigateToBooking()}
        onNavigateSpecialists={navigateToSpecialists}
        onNavigateAbout={() => navigateToInfo('about')}
      />
      
      <main className="transition-all duration-500 overflow-x-hidden w-full max-w-full flex-grow relative">
        {currentView === 'home' && (
          <div className="animate-fade-in w-full overflow-x-hidden">
            <HeroSlider onBookNow={() => navigateToBooking()} />

            <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-center w-full overflow-hidden">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6 md:mb-8 text-gold">
                مركز فلافور سبأ
              </h2>
              <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2 mb-6">
                نحن في مركز فلافور سبأ نؤمن بأن جسدك يستحق الأفضل. نوفر لك تجربة استرخاء متكاملة في مركزنا الفاخر، تعتمد على الخصوصية، الهدوء، والاحترافية العالية.
              </p>
              <div className="inline-flex items-center gap-2 bg-gold/5 px-6 py-3 rounded-2xl border border-gold/10 text-gold font-black shadow-sm">
                <MapPin className="w-5 h-5" />
                مركز فلافور
              </div>
            </section>

            <ServiceSection 
              onBookNow={(type) => navigateToBooking(undefined, type)} 
              onViewDetails={navigateToServiceDetails}
            />

            <section className="py-16 md:py-24 bg-soft-cream relative overflow-hidden w-full" id="how-it-works">
              <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-gold/5 blur-[80px] md:blur-[120px] rounded-full -mr-32 md:-mr-48 -mt-32 md:-mt-48 pointer-events-none"></div>
              <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div className="text-right">
                    <h2 className="text-2xl md:text-4xl font-bold text-[#1f1b18] mb-4">آلية الحصول على الخدمة</h2>
                    <div className="w-16 md:w-24 h-1 bg-gold"></div>
                  </div>
                  <button 
                    onClick={() => navigateToInfo('how-it-works')}
                    className="flex items-center gap-2 text-gold font-black text-sm hover:underline group"
                  >
                    عرض التفاصيل الكاملة
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full">
                  {HOW_IT_WORKS.map((item, idx) => (
                    <div key={idx} className="glass p-6 md:p-8 rounded-2xl hover:border-gold/40 transition-all duration-300 group">
                      <div className="bg-gold text-white w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg shadow-gold/20 group-hover:scale-110 transition-transform">
                        {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-6 h-6 md:w-8 md:h-8" })}
                      </div>
                      <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-[#1f1b18]">{item.title}</h3>
                      <p className="text-sm md:text-base text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-12 md:mt-20 bg-white p-6 md:p-12 rounded-3xl shadow-xl shadow-gold/5 border border-gold/5 w-full">
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 md:gap-12 w-full">
                    <div className="flex-1 w-full">
                      <h3 className="text-xl md:text-2xl font-bold text-red-600 mb-6 flex items-center gap-3">
                        <Lock className="w-5 h-5 md:w-6 md:h-6" />
                        شروط وقواعد الجلسة الصارية
                      </h3>
                      <ul className="space-y-4 text-sm md:text-base text-[#4a443f]">
                        <li className="flex items-start gap-3">
                          <span className="bg-red-100 text-red-600 p-1 rounded-full mt-1 shrink-0 text-[8px]">●</span>
                          يجب الالتزام بالهدوء التام وعدم المقاطعة طوال مدة الجلسة في أجنحة المركز الخاصة.
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-red-100 text-red-600 p-1 rounded-full mt-1 shrink-0 text-[8px]">●</span>
                          ضمان توفر بيئة هادئة جداً مع إضاءة منعدمة لضمان أقصى درجات الاسترخاء العقلي.
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="bg-red-100 text-red-600 p-1 rounded-full mt-1 shrink-0 text-[8px]">●</span>
                          الحفاظ على الخصوصية والسرية التامة داخل أروقة المركز هي الركيزة الأساسية لتعاملنا.
                        </li>
                      </ul>
                    </div>
                    <div className="flex-1 w-full glass p-6 md:p-8 rounded-2xl">
                       <h4 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2 text-gold">
                         <Info className="w-5 h-5" />
                         تعليمات السلامة والنظافة
                       </h4>
                       <div className="space-y-3">
                         {SAFETY_RULES.map((rule, idx) => (
                           <div key={idx} className="flex items-start gap-3 text-xs md:text-sm text-[#4a443f]">
                             <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                             <span>{rule}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === 'specialists' && (
          <div className="animate-fade-in pt-32 pb-24 w-full overflow-x-hidden">
            <SpecialistProfiles onBookNow={navigateToBooking} />
          </div>
        )}

        {currentView === 'service-details' && selectedServiceForDetails && (
          <div className="animate-fade-in pt-32 pb-24 w-full overflow-x-hidden">
            <ServiceDetailsPage 
              service={selectedServiceForDetails} 
              onBack={navigateToHome} 
              onBookNow={() => navigateToBooking(undefined, selectedServiceForDetails.type)}
            />
          </div>
        )}

        {currentView === 'booking' && (
          <div className="animate-fade-in pt-24 pb-12 w-full overflow-x-hidden">
            <div className="max-w-4xl mx-auto px-4 mb-8">
               <button 
                onClick={navigateToHome}
                className="flex items-center gap-2 text-gray-500 hover:text-gold transition-colors font-bold"
               >
                 <ArrowRight className="w-5 h-5" />
                 العودة للرئيسية
               </button>
            </div>
            <BookingForm 
              initialSpecialistCode={preSelectedSpecialist} 
              initialServiceType={preSelectedService}
              onSubmit={handleBookingSubmit}
            />
          </div>
        )}

        {currentView === 'payment' && tempBookingData && (
          <div className="animate-fade-in pt-32 pb-24 w-full overflow-x-hidden">
            <PaymentPage 
              bookingData={tempBookingData}
              onBack={() => setCurrentView('booking')}
              onSuccess={handlePaymentSuccess}
            />
          </div>
        )}

        {['about', 'privacy', 'terms', 'instructions', 'faqs', 'how-it-works'].includes(currentView) && (
          <div className="animate-fade-in pt-32 pb-24 w-full overflow-x-hidden">
             <StaticInfo 
                page={currentView as any} 
                onBack={navigateToHome} 
                onNavigateBooking={() => navigateToBooking()} 
             />
          </div>
        )}
      </main>

      <Footer onNavigate={navigateToInfo} />
      
      {/* Chat Widget Component */}
      <ChatWidget />
    </div>
  );
};

export default App;
