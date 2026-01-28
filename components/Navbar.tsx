
import React, { useState } from 'react';
import { Menu, X, Briefcase, Sparkles, Users, MapPin } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
  currentView: string;
  onNavigateHome: () => void;
  onNavigateBooking: () => void;
  onNavigateSpecialists: () => void;
  onNavigateAbout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, currentView, onNavigateHome, onNavigateBooking, onNavigateSpecialists, onNavigateAbout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  const isHome = currentView === 'home';

  return (
    <nav className={`fixed top-[41px] md:top-[44px] left-0 right-0 z-50 transition-all duration-500 ${isScrolled || !isHome ? 'bg-white/95 backdrop-blur-md py-3 md:py-4 shadow-sm' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <button onClick={onNavigateHome} className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-10 md:h-10 gold-gradient rounded-full flex items-center justify-center shadow-lg">
             <Sparkles className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className={`text-xl md:text-2xl font-black tracking-tighter ${isScrolled || !isHome ? 'text-[#1f1b18]' : 'text-white'}`}>FLAVOR <span className="text-gold">SPA</span></span>
        </button>

        {/* Desktop Links */}
        <div className={`hidden lg:flex items-center gap-8 ${isScrolled || !isHome ? 'text-[#1f1b18]' : 'text-white'}`}>
          <button onClick={onNavigateHome} className={`hover:text-gold transition-colors font-medium ${currentView === 'home' ? 'text-gold' : ''}`}>الرئيسية</button>
          <button onClick={onNavigateAbout} className={`hover:text-gold transition-colors font-medium ${currentView === 'about' ? 'text-gold' : ''}`}>عن المركز</button>
          <button onClick={onNavigateSpecialists} className={`hover:text-gold transition-colors font-medium ${currentView === 'specialists' ? 'text-gold' : ''}`}>أخصائيونا</button>
          {isHome && (
            <>
              <a href="#services" className="hover:text-gold transition-colors font-medium">خدماتنا</a>
              <a href="#how-it-works" className="hover:text-gold transition-colors font-medium">كيف نعمل</a>
            </>
          )}
          <div className="flex items-center gap-4 mr-8">
             <button className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-sm ${isScrolled || !isHome ? 'border-gold/30 hover:bg-gold/5' : 'border-white/30 hover:bg-white/10'}`}>
                <Briefcase className="w-4 h-4" />
                انضم كأخصائي
             </button>
             <button 
              onClick={onNavigateBooking}
              className="gold-gradient px-6 py-2 rounded-full text-white font-bold shadow-lg shadow-gold/20 hover:scale-105 active:scale-95 transition-all text-sm"
             >
                احجز الآن
             </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-xl transition-all ${isScrolled || !isHome ? 'bg-gold/10 text-gold' : 'bg-white/20 text-white backdrop-blur-md'}`} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="القائمة"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Enhanced */}
      {isOpen && (
        <div className="lg:hidden bg-white fixed inset-0 z-[100] p-8 animate-fade-in flex flex-col overflow-y-auto">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-black">القائمة</span>
            <button onClick={() => setIsOpen(false)} className="p-3 bg-gray-100 rounded-2xl">
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          <div className="flex flex-col gap-6 text-right">
            <button onClick={() => handleLinkClick(onNavigateHome)} className="text-xl font-black py-2 border-b border-gray-50">الرئيسية</button>
            <button onClick={() => handleLinkClick(onNavigateAbout)} className="text-xl font-black py-2 border-b border-gray-50">عن المركز</button>
            <button onClick={() => handleLinkClick(onNavigateSpecialists)} className="text-xl font-black py-2 border-b border-gray-50">أخصائيونا</button>
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button onClick={() => handleLinkClick(() => onNavigateAbout)} className="p-4 bg-gray-50 rounded-2xl text-sm font-bold text-gray-500">سياسة الخصوصية</button>
              <button onClick={() => handleLinkClick(() => onNavigateAbout)} className="p-4 bg-gray-50 rounded-2xl text-sm font-bold text-gray-500">تعليمات الجلسة</button>
            </div>

            <div className="mt-8 space-y-4">
              <button 
                onClick={() => handleLinkClick(onNavigateBooking)}
                className="w-full gold-gradient py-5 rounded-2xl text-white font-black text-lg shadow-xl shadow-gold/20"
              >
                احجز الآن
              </button>
              <button className="w-full py-4 rounded-2xl border-2 border-gold/20 text-gold font-bold flex items-center justify-center gap-2">
                <Briefcase className="w-5 h-5" />
                انضم كأخصائي
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
