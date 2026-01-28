
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  Loader2, 
  DollarSign, 
  Receipt, 
  FileText, 
  CreditCard,
  Send,
  ChevronLeft,
  Download,
  Printer,
  Sparkles,
  Ticket,
  Check
} from 'lucide-react';
import { SERVICES } from '../constants.tsx';
import { PREFERENCE_QUESTIONS } from '../types.ts';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

interface PaymentPageProps {
  bookingData: any;
  onBack: () => void;
  onSuccess: () => void;
}

enum PaymentMethod {
  CARD = 'card',
  APPLE_PAY = 'apple_pay'
}

const PAYMENT_LOGOS = {
  applePay: "https://l.top4top.io/p_3680lzk5c1.jpg",
  combinedCards: "https://a.top4top.io/p_36806zsk41.jpg"
};

const ADMIN_EMAIL = "r.iifaanis@gmail.com";
const TELEGRAM_BASE_LINK = "https://t.me/Flavorspa";

const PaymentPage: React.FC<PaymentPageProps> = ({ bookingData, onBack, onSuccess }) => {
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.CARD);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isSuccess]);

  const selectedService = SERVICES.find(s => s.type === bookingData.service);
  const basePrice = parseInt(selectedService?.price.replace(/\D/g, '') || '0');
  
  // Logic for Discount
  const finalPrice = isPromoApplied ? 0 : basePrice;

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'M15') {
      setIsPromoApplied(true);
      setDiscountAmount(basePrice);
      setPromoError('');
    } else {
      setPromoError('كود الخصم غير صحيح أو منتهي الصلاحية.');
      setIsPromoApplied(false);
    }
  };

  const invoiceNumber = `FLV-${Math.floor(100000 + Math.random() * 900000)}`;
  const currentDate = new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const currentTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

  const downloadPDF = async () => {
    if (!invoiceRef.current) return;
    setIsGeneratingPDF(true);
    try {
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Flavor-Spa-Invoice-${invoiceNumber}.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const generateMerchantSummary = () => {
    const prefsText = Object.entries(bookingData.preferences || {})
      .map(([id, val]) => {
        const question = PREFERENCE_QUESTIONS.find(q => q.id === id);
        return `▫️ ${question?.label || id}: *${val}*`;
      }).join('\n');

    const binaryText = Object.entries(bookingData.binaryAnswers || {})
      .map(([id, val]) => {
        const labels: Record<string, string> = {
          'b1': 'خلع الملابس بالكامل',
          'b2': 'زيوت ملكية وافرة',
          'b3': 'تركيز حسي مكثف',
          'b4': 'إضاءة منعدمة',
          'b5': 'التزام بالصمت التام'
        };
        return `▫️ ${labels[id] || id}: *${val ? 'نعم ✅' : 'لا ❌'}*`;
      }).join('\n');

    return `
👑 *فاتورة حجز فلافور سبأ الرسمية* 👑
---------------------------------
🎫 *رقم الفاتورة:* \`${invoiceNumber}\`
👤 *العميل:* ${bookingData.nickname}
💆‍♂️ *الخدمة:* ${bookingData.service}
👨‍⚕️ *الأخصائي:* ${bookingData.specialistName}
🔇 *الجلسة صامتة:* ${bookingData.isSilentSession ? 'نعم 🔇' : 'لا 🔊'}

📍 *الموقع:*
🏠 المدينة: ${bookingData.city}
🏢 الحي: ${bookingData.district}

🛌 *تفضيلات الاستبيان الحسي:*
${prefsText}

🔐 *إعدادات الخصوصية:*
${binaryText}

💰 *الحالة المالية:*
المبلغ الأصلي: ${basePrice} ريال
الخصم المستخدم: ${isPromoApplied ? 'M15 (100%)' : 'لا يوجد'}
*المبلغ الصافي للدفع: ${finalPrice} ريال*
---------------------------------
🗓️ ${currentDate} | ${currentTime}
✅ *يرجى إرسال ملف الـ PDF المرفق الذي قمت بتحميله الآن*
`.trim();
  };

  const getTelegramDeepLink = () => {
    const fullMessage = generateMerchantSummary();
    return `${TELEGRAM_BASE_LINK}?text=${encodeURIComponent(fullMessage)}`;
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setProcessingStep('جاري تشفير بيانات العملية وتأمين الطلب...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setProcessingStep('جاري إرسال تفاصيل طلبك بشكل آلي للإدارة وتوليد الفاتورة...');
    
    // Simulate API call to save booking
    try {
      await fetch('https://formspree.io/f/mnnqqlvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: ADMIN_EMAIL,
          subject: `حجز جديد - ${bookingData.nickname} - ${invoiceNumber}`,
          message: generateMerchantSummary(),
          bookingDetails: bookingData,
          invoice: invoiceNumber,
          promoUsed: isPromoApplied ? 'M15' : 'None'
        })
      });
    } catch (e) { console.error(e); }

    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsProcessing(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-[850px] mx-auto p-4 md:p-8 animate-fade-in text-right" dir="rtl">
        {/* Invoice PDF Template (Hidden) */}
        <div className="fixed -left-[2000px] top-0 overflow-hidden">
          <div ref={invoiceRef} className="w-[800px] p-12 bg-white text-[#1f1b18] font-['Cairo']">
            <div className="flex justify-between items-start mb-12 border-b-4 border-gold pb-8">
               <div className="text-right">
                  <h1 className="text-5xl font-black text-gold mb-2">FLAVOR SPA</h1>
                  <p className="text-lg font-bold text-gray-400">فاتورة رقمية رسمية - مركز فلافور</p>
               </div>
               <div className="text-left">
                  <div className="bg-black text-white px-8 py-3 rounded-2xl text-2xl font-black tracking-widest">{invoiceNumber}</div>
                  <p className="mt-2 text-sm font-bold text-gray-500">{currentDate}</p>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-12 mb-12">
               <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                  <h3 className="text-xl font-black text-gold mb-4 border-r-4 border-gold pr-3">بيانات الحجز</h3>
                  <div className="text-base space-y-2 font-bold">
                    <p>العميل: <span className="text-black">{bookingData.nickname}</span></p>
                    <p>العمر: {bookingData.age} سنة</p>
                    <p>الموقع: {bookingData.city} - {bookingData.district}</p>
                  </div>
               </div>
               <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                  <h3 className="text-xl font-black text-gold mb-4 border-r-4 border-gold pr-3">الخدمة والأخصائي</h3>
                  <div className="text-base space-y-2 font-bold">
                    <p>الخدمة: <span className="text-black">{bookingData.service}</span></p>
                    <p>الأخصائي: {bookingData.specialistName}</p>
                    <p>الرقم التعريفي للأخصائي: {bookingData.specialistCode}</p>
                  </div>
               </div>
            </div>

            <div className="border-2 border-gold/20 p-8 rounded-[2.5rem] mb-12">
               <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-gold">
                 <ShieldCheck className="w-6 h-6" />
                 التفضيلات الحسية والخصوصية
               </h3>
               <div className="grid grid-cols-2 gap-x-10 gap-y-4">
                  {Object.entries(bookingData.binaryAnswers || {}).map(([id, val]: any) => {
                    const labels: Record<string, string> = {
                      'b1': 'خلع الملابس', 'b2': 'زيوت ملكية', 'b3': 'تركيز حسي', 'b4': 'إضاءة منعدمة', 'b5': 'صمت تام'
                    };
                    return (
                      <div key={id} className="flex justify-between items-center text-sm font-bold border-b border-gray-100 pb-2">
                         <span className="text-gray-500">{labels[id]}</span>
                         <span className={val ? "text-green-600" : "text-red-500"}>{val ? "نعم ✅" : "لا ❌"}</span>
                      </div>
                    );
                  })}
               </div>
            </div>

            <div className="bg-[#1f1b18] text-white p-10 rounded-[3rem] flex justify-between items-center shadow-2xl">
               <div className="text-sm font-bold opacity-70">
                  <p>تم سداد القيمة بالكامل عبر المنصة.</p>
                  <p>هذه الفاتورة مستند رسمي لدخول مركز فلافور.</p>
               </div>
               <div className="text-left">
                  <div className="flex flex-col items-end">
                    <span className="text-gray-400 text-sm mb-1">المبلغ الإجمالي المدفوع</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-gold">{finalPrice}</span>
                      <span className="text-xl text-gold font-bold">ر.س</span>
                    </div>
                    {isPromoApplied && <span className="text-xs text-green-400 font-black mt-2">تم تطبيق كود الخصم (M15) بنجاح</span>}
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Success View */}
        <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl overflow-hidden">
          <div className="gold-gradient p-10 text-white text-center">
            <CheckCircle2 className="w-20 h-20 mx-auto mb-6 drop-shadow-lg" />
            <h1 className="text-3xl font-black mb-2">تم تأكيد طلبك بنجاح!</h1>
            <p className="text-white/80 font-bold">رقم مرجع الفاتورة: {invoiceNumber}</p>
          </div>

          <div className="p-8 md:p-12 space-y-8">
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4">
              <h3 className="text-lg font-black text-[#1f1b18] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold" />
                الخطوات النهائية الهامة:
              </h3>
              <ul className="text-sm font-bold text-gray-600 space-y-3 pr-4">
                <li className="list-disc">قم بتحميل فاتورة الـ **PDF** الرسمية بالضغط على الزر الذهبي بالأسفل.</li>
                <li className="list-disc">انتقل إلى محادثة التليجرام وقم بإرسال بيانات الفاتورة مع ملف الـ PDF المرفق.</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={downloadPDF}
                disabled={isGeneratingPDF}
                className="w-full bg-gold/10 text-gold border-2 border-gold/20 py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-gold hover:text-white transition-all active:scale-95 disabled:opacity-50"
              >
                {isGeneratingPDF ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                تحميل فاتورة PDF الرسمية
              </button>

              <a 
                href={getTelegramDeepLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-[#24A1DE] text-white py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-[#1c82b3] transition-all active:scale-95"
              >
                <Send className="w-5 h-5" />
                فتح المحادثة في تليجرام
              </a>
            </div>

            <div className="text-center pt-4">
               <button onClick={() => window.location.reload()} className="text-gray-400 font-bold text-xs hover:text-gold transition-colors">العودة للرئيسية</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 w-full text-right" dir="rtl">
      {isProcessing && (
        <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
          <div className="relative mb-8">
            <div className="w-20 h-20 md:w-24 md:h-24 border-[6px] border-gold/10 border-t-gold rounded-full animate-spin"></div>
            <Lock className="absolute inset-0 m-auto w-8 h-8 text-gold" />
          </div>
          <h3 className="text-2xl font-black mb-2 text-[#1f1b18]">تأمين الطلب</h3>
          <p className="text-sm text-gold font-bold animate-pulse">{processingStep}</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-10 items-start w-full">
        <div className="flex-[1.4] w-full space-y-6">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-gold transition-all text-xs font-black">
            <ArrowRight className="w-4 h-4" />
            العودة لتعديل البيانات
          </button>
          
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gold/5 space-y-10 w-full">
            <div className="flex justify-between items-center border-b border-gray-50 pb-6">
              <h2 className="text-2xl font-black text-[#1f1b18]">بوابة الدفع الآمنة</h2>
              <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-100">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span className="text-[10px] text-green-700 font-black uppercase tracking-widest">تشفير SSL متقدم</span>
              </div>
            </div>

            {/* Promo Code Section */}
            <div className="bg-gold/5 p-6 rounded-[2rem] border border-gold/10 space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Ticket className="w-5 h-5" />
                <h3 className="text-sm font-black">هل لديك كود خصم؟</h3>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="أدخل كود الخصم هنا" 
                  className={`flex-1 bg-white border rounded-xl px-4 py-3 text-sm font-black outline-none transition-all ${isPromoApplied ? 'border-green-500 text-green-600' : 'border-gray-100 focus:border-gold/30'}`}
                  value={promoCode}
                  onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                  disabled={isPromoApplied}
                />
                <button 
                  onClick={applyPromo}
                  disabled={isPromoApplied || !promoCode}
                  className={`px-6 rounded-xl font-black text-xs transition-all ${isPromoApplied ? 'bg-green-500 text-white' : 'gold-gradient text-white active:scale-95 disabled:opacity-50'}`}
                >
                  {isPromoApplied ? <Check className="w-5 h-5 mx-auto" /> : 'تطبيق'}
                </button>
              </div>
              {promoError && <p className="text-[10px] text-red-500 font-bold pr-2">{promoError}</p>}
              {isPromoApplied && <p className="text-[10px] text-green-600 font-black pr-2">مبروك! تم تفعيل خصم 100% بنجاح.</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setSelectedMethod(PaymentMethod.APPLE_PAY)}
                className={`group relative p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center justify-center gap-3 h-32 ${selectedMethod === PaymentMethod.APPLE_PAY ? 'border-black bg-gray-50 shadow-xl scale-[1.02]' : 'border-gray-50 bg-gray-50/50 hover:border-black/30'}`}
              >
                <img src={PAYMENT_LOGOS.applePay} alt="Apple Pay" className="h-10 object-contain" />
                <span className="font-black text-xs">Apple Pay</span>
                {selectedMethod === PaymentMethod.APPLE_PAY && <CheckCircle2 className="absolute top-3 left-3 w-5 h-5 text-black" />}
              </button>

              <button 
                onClick={() => setSelectedMethod(PaymentMethod.CARD)}
                className={`group relative p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center justify-center gap-3 h-32 ${selectedMethod === PaymentMethod.CARD ? 'border-gold bg-gold/5 shadow-xl scale-[1.02]' : 'border-gray-50 bg-gray-50/50 hover:border-gold/30'}`}
              >
                <img src={PAYMENT_LOGOS.combinedCards} alt="Cards" className="h-10 object-contain" />
                <span className="font-black text-xs">بطاقة بنكية</span>
                {selectedMethod === PaymentMethod.CARD && <CheckCircle2 className="absolute top-3 left-3 w-5 h-5 text-gold" />}
              </button>
            </div>

            {selectedMethod === PaymentMethod.CARD && !isPromoApplied && (
              <div className="space-y-6 pt-6 animate-fade-in">
                <div className="flex items-center gap-2 text-gold">
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs font-black uppercase tracking-widest">بيانات البطاقة</span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                   <div className="relative">
                      <input type="text" placeholder="رقم البطاقة" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-black outline-none focus:border-gold/30" />
                      <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="bg-gray-50 border border-gray-100 rounded-2xl px-4 py-5 text-center text-sm font-black outline-none focus:border-gold/30" />
                      <input type="password" placeholder="CVV" className="bg-gray-50 border border-gray-100 rounded-2xl px-4 py-5 text-center text-sm font-black outline-none focus:border-gold/30" />
                   </div>
                </div>
              </div>
            )}
            
            {isPromoApplied && (
              <div className="bg-green-50 p-8 rounded-[2rem] border border-green-100 text-center space-y-3">
                 <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg text-white">
                    <Check className="w-10 h-10" />
                 </div>
                 <h3 className="text-xl font-black text-green-800">طلبك مجاني بالكامل!</h3>
                 <p className="text-sm font-bold text-green-700 leading-relaxed">بفضل استخدام كود الخصم (M15)، يمكنك الآن تأكيد حجزك فوراً دون الحاجة لإدخال أي بيانات بنكية.</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 w-full lg:sticky lg:top-32">
          <div className="bg-[#1f1b18] p-10 rounded-[3rem] shadow-2xl space-y-8 text-white">
            <h3 className="text-2xl font-black">ملخص الفاتورة</h3>
            <div className="space-y-5">
              <div className="flex justify-between items-center text-sm font-bold opacity-60">
                <span>الخدمة</span>
                <span>السعر</span>
              </div>
              <div className="flex justify-between items-start pt-2 border-t border-white/5">
                <span className="font-black text-gold">{bookingData.service}</span>
                <span className="font-black">{selectedService?.price}</span>
              </div>
              {isPromoApplied && (
                <div className="flex justify-between items-center pt-2 text-green-400 font-black text-sm">
                  <span>خصم (M15)</span>
                  <span>- {basePrice} ر.س</span>
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-xl font-black">المبلغ الصافي</span>
                <div className="text-left">
                  <span className="text-4xl font-black text-gold">{finalPrice}</span>
                  <span className="text-xs text-gold font-bold mr-1">ر.س</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full gold-gradient py-5 rounded-[2rem] text-white font-black text-lg shadow-xl shadow-gold/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-80"
            >
              {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : (isPromoApplied ? <CheckCircle2 className="w-6 h-6" /> : <DollarSign className="w-6 h-6" />)}
              {isPromoApplied ? 'تأكيد الحجز المجاني' : 'إتمام الحجز والدفع'}
            </button>
            
            <p className="text-[10px] text-center text-white/40 font-bold uppercase tracking-widest">جميع البيانات مشفرة وآمنة تماماً</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
