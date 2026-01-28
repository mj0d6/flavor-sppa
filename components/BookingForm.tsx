
import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  ShieldCheck, 
  Navigation,
  Star,
  Check,
  Loader2,
  ClipboardList,
  Send,
  ShieldEllipsis,
  ChevronDown,
  CheckSquare,
  Square,
  Sparkles,
  Home,
  Bed,
  PlusCircle,
  FileText,
  Zap,
  Lock,
  VolumeX,
  Volume2,
  Droplet,
  Music,
  Wind,
  Flame
} from 'lucide-react';
import { ServiceType, Specialist, PositionType, AdditionalService, PREFERENCE_QUESTIONS, RatingLevel } from '../types.ts';
import { SPECIALISTS_LIST, SERVICES } from '../constants.tsx';
import { GoogleGenAI } from "@google/genai";

const SAUDI_GEOGRAPHY: Record<string, string[]> = {
  "جدة": [
    "مركز فلافور الرئيسي (حي التيسير)",
    "حي التيسير",
    "حي الصفا",
    "حي المروة",
    "حي الفيصلية",
    "حي الروضة",
    "حي الخالدية",
    "حي الشاطئ",
    "حي الزهراء",
    "حي النهضة",
    "حي النعيم",
    "حي البساتين",
    "حي المحمدية",
    "حي المرجان",
    "حي أبحر الشمالية",
    "حي أبحر الجنوبية",
    "حي السلامة",
    "حي البوادي",
    "حي الربوة",
    "حي العزيزية",
    "حي مشرفة",
    "حي الرحاب",
    "حي الحمراء",
    "حي الأندلس",
    "حي الرويس",
    "حي البلد",
    "حي البغدادية",
    "حي الكندرة",
    "حي الثغر",
    "حي الفيحاء",
    "حي الجامعة",
    "حي النسيم",
    "حي بني مالك",
    "حي السليمانية",
    "حي الروابي",
    "حي النزهة",
    "حي الحرمين",
    "حي السامر",
    "حي المنار",
    "حي الأجواد",
    "حي الريان",
    "حي الحمدانية",
    "حي الفلاح",
    "حي الرحمانية",
    "حي الأصالة",
    "حي طيبة",
    "حي الياقوت",
    "حي الشراع",
    "حي الزمرد",
    "حي اللؤلؤ",
    "حي الفضيلة",
    "حي الخمرة",
    "حي القرينية",
    "حي المحجر",
    "حي غليل"
  ],
  "الرياض": ["العليا", "النخيل", "حطين", "الياسمين", "الصحافة", "المروج", "النهضة", "اليرموك"],
  "مكة المكرمة": ["العزيزية", "الشوقية", "بطحاء قريش", "الشرائع", "النوارية"],
  "المدينة المنورة": ["العزيزية", "الخالدية", "باقدو", "سلطانة", "طريق الهجرة"],
  "الدمام": ["الشاطئ", "الفيصلية", "الريان", "الزهور", "المباركية"],
  "الخبر": ["العقربية", "الثقبة", "الراكة", "القرطبة", "الجسور"],
  "الطائف": ["الحوية", "شهار", "حي السداد", "الوشحاء"],
  "تبوك": ["المروج", "العليا", "حي النهضة", "الورود"],
  "بريدة": ["حي الريان", "حي الفايزية", "حي النزهة", "الصفراء"],
  "خميس مشيط": ["حي الرصراص", "حي الموسى", "حي المعمورة"],
  "الهفوف": ["حي الجامعيين", "حي المحمدية", "حي الروضة"],
  "حائل": ["حي الجامعيين", "حي النقرة", "حي صديان"],
  "حفر الباطن": ["حي الربوة", "حي البلدية", "حي العزيزية"],
  "الجبيل": ["الجبيل البلد", "الجبيل الصناعية"],
  "الخرج": ["حي الخزامى", "حي الاندلس", "حي السلام"],
  "أبها": ["حي المنهل", "حي الضباب", "حي العزيزية"],
  "نجران": ["حي الفهد", "حي الضباط", "حي الامير مشعل"],
  "ينبع": ["ينبع البحر", "ينبع الصناعية"],
  "جازان": ["حي المطار", "حي الشاطئ", "حي الصفا"],
  "الباحة": ["وسط المدينة", "حي الظفير"],
  "سكاكا": ["حي الشلهوب", "حي الربوة"],
  "عرعر": ["حي العزيزية", "حي المساعدية"],
  "عنيزة": ["حي الفاخرية", "حي الأشرفية"],
  "القطيف": ["سيهات", "صفوى", "تاروت"],
  "القنفذة": ["وسط المدينة", "الخالدية"],
  "دوادمي": ["حي السلام", "وسط المدينة"]
};

const ADDITIONAL_SERVICE_ICONS: Record<string, React.ReactNode> = {
  [AdditionalService.ARGAN_OIL]: <Droplet className="w-5 h-5" />,
  [AdditionalService.MEDITATION_MUSIC]: <Music className="w-5 h-5" />,
  [AdditionalService.LAVENDER_INCENSE]: <Wind className="w-5 h-5" />,
  [AdditionalService.HOT_TOWELS]: <Flame className="w-5 h-5" />,
};

interface BookingFormProps {
  initialSpecialistCode?: string;
  initialServiceType?: ServiceType;
  onSubmit?: (data: any) => void;
}

const BINARY_QUESTIONS = [
  { id: 'b1', label: 'هل ترغب بقيام الأخصائي بخلع ملابسك بالكامل لبدء الجلسة؟' },
  { id: 'b2', label: 'هل تفضل استخدام كمية وافرة من الزيوت الملكية على كامل الجسد؟' },
  { id: 'b3', label: 'هل ترغب في التركيز المكثف على مناطق الاسترخاء الحسي بعمق؟' },
  { id: 'b4', label: 'هل تفضل أن تكون الجلسة في إضاءة خافتة جداً (شبه منعدمة)؟' },
  { id: 'b5', label: 'هل تؤكد التزامك التام بقواعد الجلسة الصامتة والخصوصية؟' }
];

const BookingForm: React.FC<BookingFormProps> = ({ initialSpecialistCode = '', initialServiceType, onSubmit }) => {
  const [formData, setFormData] = useState({
    nickname: '',
    age: '',
    city: '', // Changed from 'جدة' to empty string
    district: '',
    service: initialServiceType || ServiceType.RELAXING,
    preferences: {} as Record<string, RatingLevel>,
    binaryAnswers: {} as Record<string, boolean>,
    position: PositionType.FACE_DOWN,
    additionalServices: [] as AdditionalService[],
    isSilentSession: false,
    notes: '',
    specialistCode: initialSpecialistCode,
    locationLink: '',
    agreedToTerms: false,
    agreedToPrivacy: false
  });

  const [specialist, setSpecialist] = useState<Specialist | null>(null);
  const [specialistError, setSpecialistError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [locationSuccessMessage, setLocationSuccessMessage] = useState<string | null>(null);

  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (formData.specialistCode.length === 6) {
      const found = SPECIALISTS_LIST.find(s => s.id === formData.specialistCode);
      if (found) {
        setSpecialist(found);
        setSpecialistError(null);
      } else {
        setSpecialist(null);
        setSpecialistError("كود غير صحيح.");
      }
    } else {
      setSpecialist(null);
      setSpecialistError(null);
    }
  }, [formData.specialistCode]);

  const detectLocation = async () => {
    setIsLocating(true);
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError("المتصفح لا يدعم تحديد الموقع.");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const link = `https://www.google.com/maps?q=${latitude},${longitude}`;
        setFormData(prev => ({ ...prev, locationLink: link }));
        
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `إحداثيات: ${latitude}, ${longitude}. حدد المدينة والحي في السعودية. الرد بـ "المدينة: [اسم]، الحي: [اسم]"`,
          });
          const text = response.text || "";
          const cityMatch = text.match(/المدينة:\s*([^،\n]+)/);
          if (cityMatch) {
            const cityName = cityMatch[1].trim();
            const city = Object.keys(SAUDI_GEOGRAPHY).find(c => cityName.includes(c)) || "";
            setFormData(prev => ({ ...prev, city }));
          }
          setLocationSuccessMessage("تم التقاط موقعك الحالي بنجاح.");
        } catch (e) {
          setLocationSuccessMessage("تم التقاط الإحداثيات، يرجى اختيار مدينتك يدوياً.");
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        setLocationError("يرجى تفعيل GPS.");
        setIsLocating(false);
      }
    );
  };

  const handleToggleAdditional = (service: AdditionalService) => {
    setFormData(prev => {
      const exists = prev.additionalServices.includes(service);
      if (exists) {
        return { ...prev, additionalServices: prev.additionalServices.filter(s => s !== service) };
      }
      return { ...prev, additionalServices: [...prev.additionalServices, service] };
    });
  };

  const handleNumericInput = (field: string, value: string, maxLength?: number) => {
    const numericValue = value.replace(/\D/g, '');
    if (maxLength && numericValue.length > maxLength) return;
    setFormData(prev => ({ ...prev, [field]: numericValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.city) {
      alert("يرجى اختيار المدينة للمتابعة.");
      return;
    }

    if (!formData.agreedToTerms) {
      alert("يجب الموافقة على الشروط للمتابعة.");
      return;
    }

    if (Object.keys(formData.preferences).length < PREFERENCE_QUESTIONS.length) {
      alert("يرجى الإجابة على جميع أسئلة الاستبيان لضمان جودة الجلسة.");
      return;
    }

    if (!specialist) {
      setSpecialistError("يجب اختيار أخصائي متاح عبر الكود.");
      return;
    }

    setLoading(true);
    const steps = [
      "جاري تشفير تفاصيل الاستبيان الخاص بك...",
      "تأمين البيانات الشخصية وتحديد موعد الجلسة...",
      "تأكيد توافر الأخصائي والتحقق من جناحك الخاص...",
      "إصدار الفاتورة المبدئية والتوجه لبوابة الدفع..."
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < steps.length) {
        setLoadingStep(steps[current]);
        current++;
      } else {
        clearInterval(interval);
        setLoading(false);
        if (onSubmit) {
          onSubmit({
            ...formData,
            specialistName: specialist.name
          });
        }
      }
    }, 600);
  };

  return (
    <div className="max-w-[550px] mx-auto px-4 pb-24 w-full" dir="rtl">
      {loading && (
        <div className="fixed inset-0 z-[150] bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative mb-8">
            <div className="w-20 h-20 border-[5px] border-gold/10 border-t-gold rounded-full animate-spin"></div>
            <ShieldEllipsis className="absolute inset-0 m-auto w-8 h-8 text-gold" />
          </div>
          <h3 className="text-xl font-black mb-2 text-[#1f1b18]">معالجة آمنة</h3>
          <p className="text-sm text-gold font-bold px-8 leading-relaxed">{loadingStep}</p>
        </div>
      )}

      {activeModal === 'terms' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setActiveModal(null)}>
           <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl space-y-4" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-black text-gold">الشروط والأحكام</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-bold">
                يلتزم العميل بجميع قواعد الخصوصية والجلسة الصامتة داخل المركز. الخدمة تُقدم حصرياً في مركزنا المعتمد.
                يُمنع التحدث أو الإضاءة طوال مدة الجلسة لضمان أقصى درجات الاسترخاء.
              </p>
              <button onClick={() => { setFormData(p => ({...p, agreedToTerms: true})); setActiveModal(null); }} className="w-full gold-gradient py-3 rounded-xl text-white font-black">فهمت وأوافق</button>
           </div>
        </div>
      )}

      <div className="text-center mb-10">
        <h2 className="text-3xl font-black mb-2 text-[#1f1b18]">{formData.service}</h2>
        <p className="text-[10px] text-gold font-black tracking-widest uppercase">مركز فلافور سبأ</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-gold/10 shadow-2xl shadow-gold/5 space-y-12">
        
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <User className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">البيانات الشخصية</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input required type="text" placeholder="الاسم المستعار" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm font-bold outline-none focus:border-gold/30 transition-all" value={formData.nickname} onChange={e => setFormData({...formData, nickname: e.target.value})} />
            <input required type="text" inputMode="numeric" pattern="[0-9]*" placeholder="العمر" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm font-bold outline-none focus:border-gold/30 transition-all" value={formData.age} onChange={e => handleNumericInput('age', e.target.value, 2)} />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <Zap className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">نوع الخدمة والخبير</h3>
          </div>
          <div className="relative">
             <select required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm font-bold appearance-none outline-none focus:border-gold/30" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value as ServiceType})}>
                {SERVICES.map(s => <option key={s.type} value={s.type}>{s.type} - {s.price}</option>)}
             </select>
             <ChevronDown className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
          </div>
          <div className="relative">
            <input required maxLength={6} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="الرجاء ادخال الرقم التعريفي للأخصائي المطلوب" className="w-full bg-[#1f1b18] text-white border-none rounded-2xl px-4 py-4 text-center text-[10px] md:text-sm font-black tracking-normal focus:ring-2 ring-gold/50 outline-none placeholder:text-gray-500" value={formData.specialistCode} onChange={e => handleNumericInput('specialistCode', e.target.value, 6)} />
          </div>
          {specialist && (
            <div className="bg-gold/5 p-4 rounded-2xl border border-gold/20 flex items-center gap-4 animate-fade-in">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-black text-[#1f1b18]">{specialist.name}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                  <Star className="w-3 h-3 fill-gold text-gold" /> {specialist.rating} | <span className="text-green-600 font-black">متوفر بالمركز</span>
                </div>
              </div>
            </div>
          )}
          {specialistError && <p className="text-[10px] text-red-500 font-bold text-center">{specialistError}</p>}
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <MapPin className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">موقعك (لتسهيل وصولك للمركز)</h3>
          </div>
          <button type="button" onClick={detectLocation} className="w-full h-14 gold-gradient rounded-xl text-white font-black flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all">
            {isLocating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Navigation className="w-5 h-5" />}
            تحديد موقعي الحالي (GPS)
          </button>
          
          <div className="grid grid-cols-2 gap-3">
             <div className="relative">
                <select required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-xs font-bold appearance-none outline-none focus:border-gold/30" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value, district: ''})}>
                  <option value="" disabled>المدينة</option>
                  {Object.keys(SAUDI_GEOGRAPHY).sort().map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gold" />
             </div>
             <div className="relative">
                <select required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-xs font-bold appearance-none outline-none focus:border-gold/30" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})}>
                  <option value="" disabled>الحي</option>
                  {formData.city && SAUDI_GEOGRAPHY[formData.city]?.map(d => <option key={d} value={d}>{d}</option>)}
                  {!formData.city && <option value="" disabled>اختر المدينة أولاً</option>}
                </select>
                <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gold" />
             </div>
          </div>

          <div className="bg-gold/5 p-4 rounded-xl border border-dashed border-gold/30">
            <p className="text-[10px] font-black text-gold text-center">سيتم حجز جناحك الخاص في مركز فلافور</p>
          </div>
          {locationSuccessMessage && <p className="text-[10px] text-green-600 font-bold bg-green-50 p-2 rounded-lg text-center">{locationSuccessMessage}</p>}
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <ClipboardList className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">الاستبيان الحسي</h3>
          </div>
          
          <div className="space-y-8">
            {PREFERENCE_QUESTIONS.map((q, i) => (
              <div key={q.id} className="space-y-3">
                <h4 className="text-[11px] font-black text-gray-600 leading-relaxed"><span className="text-gold ml-1">#{i+1}</span> {q.label}</h4>
                <div className="grid grid-cols-5 gap-1.5">
                  {Object.values(RatingLevel).map(level => {
                    const active = formData.preferences[q.id] === level;
                    return (
                      <button key={level} type="button" onClick={() => setFormData(p => ({...p, preferences: {...p.preferences, [q.id]: level}}))} className={`py-2 rounded-xl border text-[7px] font-black transition-all flex flex-col items-center gap-1 ${active ? 'gold-gradient text-white border-transparent' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>
                         {active ? <Check className="w-3 h-3" /> : <div className="w-3 h-3" />}
                         {level}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <Sparkles className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">إعدادات الجلسة</h3>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">وضعية الاستلقاء المفضلة:</label>
             <div className="grid grid-cols-2 gap-3">
                {Object.values(PositionType).map(pos => (
                  <button key={pos} type="button" onClick={() => setFormData({...formData, position: pos})} className={`py-3 rounded-xl border text-[10px] font-black transition-all ${formData.position === pos ? 'gold-gradient text-white border-transparent shadow-md' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>
                    {pos}
                  </button>
                ))}
             </div>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">خدمات إضافية فاخرة:</label>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(AdditionalService).map(item => {
                  const active = formData.additionalServices.includes(item);
                  return (
                    <button 
                      key={item} 
                      type="button" 
                      onClick={() => handleToggleAdditional(item)} 
                      className={`group p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        active 
                        ? 'bg-gold/5 border-gold shadow-md' 
                        : 'bg-white border-gray-100 text-gray-400 hover:border-gold/30 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active ? 'bg-gold text-white' : 'bg-gray-100 text-gray-400 group-hover:text-gold'
                      }`}>
                        {ADDITIONAL_SERVICE_ICONS[item] || <PlusCircle className="w-5 h-5" />}
                      </div>
                      <div className="text-right flex-1">
                        <span className={`text-[10px] font-black block leading-tight ${active ? 'text-gold' : 'text-[#1f1b18]'}`}>
                          {item}
                        </span>
                        <span className="text-[8px] font-bold opacity-60">إضافة فاخرة</span>
                      </div>
                      {active ? (
                        <CheckSquare className="w-4 h-4 text-gold" />
                      ) : (
                        <PlusCircle className="w-4 h-4 opacity-30" />
                      )}
                    </button>
                  );
                })}
             </div>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">تفضيلات إضافية:</label>
             <button 
               type="button" 
               onClick={() => setFormData(p => ({...p, isSilentSession: !p.isSilentSession}))}
               className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ${formData.isSilentSession ? 'bg-[#1f1b18] border-[#1f1b18] text-white shadow-xl shadow-black/20' : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gold/30'}`}
             >
               <div className="flex items-center gap-3">
                 <div className={`p-2 rounded-lg transition-colors ${formData.isSilentSession ? 'bg-gold text-white' : 'bg-white text-gray-300'}`}>
                    {formData.isSilentSession ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black block">الجلسة الصامتة (Silent Session)</span>
                    <span className="text-[9px] font-bold opacity-60 leading-relaxed">بدون مقاطعة أو حديث طوال مدة الخدمة لأقصى درجات الاسترخاء</span>
                 </div>
               </div>
               <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.isSilentSession ? 'border-gold bg-gold text-white' : 'border-gray-200'}`}>
                 {formData.isSilentSession && <Check className="w-4 h-4" />}
               </div>
             </button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <Lock className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">خصوصية الجلسة العميقة</h3>
          </div>
          <div className="space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
            {BINARY_QUESTIONS.map(q => (
              <div key={q.id} className="flex items-center justify-between gap-4 py-2 border-b border-gray-100 last:border-0">
                <span className="text-[10px] font-bold text-gray-600 flex-1">{q.label}</span>
                <button type="button" onClick={() => setFormData(p => ({...p, binaryAnswers: {...p.binaryAnswers, [q.id]: !p.binaryAnswers[q.id]}}))} className={`w-12 h-6 rounded-full transition-all relative ${formData.binaryAnswers[q.id] ? 'bg-green-500' : 'bg-gray-300'}`}>
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.binaryAnswers[q.id] ? 'left-1' : 'left-7'}`}></div>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
           <div className="flex items-center gap-2 text-gold">
             <FileText className="w-5 h-5" />
             <h3 className="text-sm font-black uppercase">ملاحظات للأخصائي</h3>
           </div>
           <textarea placeholder="أي تفاصيل أخرى ترغب في ذكرها لضمان راحتك بالمركز..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 text-xs font-bold outline-none focus:border-gold/30 h-24 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
        </section>

        <section className="space-y-6 pt-6 border-t border-gray-50">
          <div className="flex items-start gap-3">
            <button type="button" onClick={() => setFormData(p => ({...p, agreedToTerms: !p.agreedToTerms}))} className={`shrink-0 mt-0.5 ${formData.agreedToTerms ? 'text-gold' : 'text-gray-300'}`}>
               {formData.agreedToTerms ? <CheckSquare className="w-6 h-6" /> : <Square className="w-6 h-6" />}
            </button>
            <p className="text-[10px] font-bold text-gray-400 leading-relaxed">أوافق على <button type="button" onClick={() => setActiveModal('terms')} className="text-gold underline font-black">الشروط والأحكام</button> وقواعد الجلسة الصامتة الصارمة والالتزام التام بخصوصية المركز.</p>
          </div>

          <button type="submit" disabled={loading || !formData.agreedToTerms} className="w-full gold-gradient py-5 rounded-[2rem] text-white font-black text-xl shadow-2xl shadow-gold/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale">
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            تأكيد حجز جناحك الخاص
          </button>
        </section>
      </form>
    </div>
  );
};

export default BookingForm;
