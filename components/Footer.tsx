
import React from 'react';
import { Sparkles, Mail, Ghost, ShieldCheck, Info, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const socialIcons = {
    telegram: "https://a.top4top.io/p_3680nrozb1.jpg",
    snapchat: "https://l.top4top.io/p_3680vxc4z1.jpg",
    instagram: "https://b.top4top.io/p_36808ioea1.jpg",
    extra: "https://c.top4top.io/p_3680u1j3i1.jpg"
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-8 md:pt-20 md:pb-10 overflow-hidden font-['Cairo']" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        {/* Logo & Intro Section */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-[#1f1b18]">FLAVOR <span className="text-gold">SPA</span></span>
          </div>
          <p className="text-xs md:text-sm text-gray-400 font-bold max-w-sm leading-relaxed px-4">
            نحن نؤمن بأن جسدك يستحق الأفضل، نوفر لك أرقى خدمات السبأ بخصوصية تامة.
          </p>
        </div>

        {/* Quick Links Grid - 2 Columns Centered */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 mb-16 max-w-2xl mx-auto">
          {/* Column 1 */}
          <div className="flex flex-col items-center text-center space-y-5">
            <h4 className="text-[11px] font-black text-gold uppercase tracking-widest mb-2 flex items-center gap-2">
              <Info className="w-3.5 h-3.5" />
              المركز
            </h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('about')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">عن المركز</button></li>
              <li><button onClick={() => onNavigate('how-it-works')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">كيف نعمل</button></li>
              <li><button onClick={() => onNavigate('specialists')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">أخصائيونا</button></li>
              <li><button onClick={() => onNavigate('faqs')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">الأسئلة الشائعة</button></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center text-center space-y-5">
            <h4 className="text-[11px] font-black text-gold uppercase tracking-widest mb-2 flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              الخصوصية
            </h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('privacy')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">سياسة الخصوصية</button></li>
              <li><button onClick={() => onNavigate('terms')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">الشروط والأحكام</button></li>
              <li><button onClick={() => onNavigate('instructions')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">تعليمات الجلسة</button></li>
              <li><button onClick={() => onNavigate('about')} className="text-sm font-bold text-gray-600 hover:text-gold transition-colors">الدعم الفني</button></li>
            </ul>
          </div>
        </div>

        {/* Social Icons & Contact - Centered */}
        <div className="flex flex-col items-center space-y-8 pb-10 border-b border-gray-50">
          <div className="flex gap-4">
            {[
              { src: socialIcons.telegram, url: "https://t.me/Flavorspa" },
              { src: socialIcons.snapchat, url: "https://www.snapchat.com/add/flavorspa" },
              { src: socialIcons.instagram, url: "#" },
              { src: socialIcons.extra, url: "#" }
            ].map((icon, idx) => (
              <a key={idx} href={icon.url} target="_blank" rel="noopener noreferrer" 
                 className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm hover:shadow-gold/20 hover:border-gold/30 transition-all duration-300 group overflow-hidden">
                <img src={icon.src} alt="Social" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold" />
              <a href="mailto:Flavor.spa@hotmail.com" className="text-xs font-bold hover:text-gold">Flavor.spa@hotmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Ghost className="w-4 h-4 text-gold" />
              <span className="text-xs font-bold uppercase">Snapchat: flavorspa</span>
            </div>
          </div>
        </div>

        {/* Final Copyright */}
        <div className="pt-8 flex flex-col items-center gap-4 text-gray-400 text-[10px] font-black uppercase tracking-tighter">
          <p>جميع الحقوق محفوظة لمركز فلافور سبأ © {new Date().getFullYear()}</p>
          <div className="flex items-center gap-1.5 text-gold/60 bg-gold/5 px-3 py-1 rounded-full border border-gold/10">
            <ShieldCheck className="w-3 h-3" />
            <span>اتصال محمي بتشفير SSL 256-bit</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
