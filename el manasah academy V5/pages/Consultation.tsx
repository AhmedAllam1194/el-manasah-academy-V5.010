import React, { useState } from 'react';
import { Video, Mic, MessageSquare, Shield, Clock, CreditCard, ChevronRight, CheckCircle, UserCheck, Scale, X, Send, PhoneCall, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

const Consultation: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'video' | 'audio' | 'chat' | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<any>(null);
  const [details, setDetails] = useState('');

  const experts = [
    { id: 1, name: isAr ? 'المستشار عبدالحميد سالم' : 'Cons. Abdulhamid Salem', rate: '50 KD', exp: '25+ Years', specialty: isAr ? 'قانون العمل والاستثمار' : 'Labor & Investment' },
    { id: 2, name: isAr ? 'د. سارة المنصور' : 'Dr. Sarah Al-Mansour', rate: '40 KD', exp: '15+ Years', specialty: isAr ? 'القانون التجاري' : 'Commercial Law' },
    { id: 3, name: isAr ? 'أ. أحمد الجارحي' : 'Adv. Ahmed El-Garhy', rate: '30 KD', exp: '10+ Years', specialty: isAr ? 'قانون الشركات' : 'Corporate Law' }
  ];

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="min-h-screen bg-slate-50 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        <header className="flex flex-col items-center mb-16">
           <div className="relative group inline-block text-center md:text-right">
              <div className="absolute inset-0 bg-slate-900 rounded-[3rem] rotate-1 translate-y-2 translate-x-2 opacity-5"></div>
              <div className="relative bg-white border-2 border-slate-100 rounded-[3rem] p-4 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:pr-12 md:pl-6">
                 <div className="w-20 h-20 bg-slate-950 rounded-[1.5rem] flex items-center justify-center shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <MessageSquare className="w-10 h-10 text-amber-500" />
                 </div>
                 <div>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-950 tracking-tighter uppercase">
                      {isAr ? 'حجز استشارة فورية' : 'Book Instant Consult'}
                    </h1>
                    <div className="flex items-center justify-center md:justify-start gap-3 mt-1">
                       <span className="h-1 w-12 bg-amber-600 rounded-full"></span>
                       <p className="text-slate-400 font-bold text-xs uppercase tracking-widest italic">
                          {isAr ? 'تواصل مباشر وآمن مع الخبراء' : 'Direct & Secure Expert Connection'}
                       </p>
                    </div>
                 </div>
              </div>
           </div>
        </header>

        {/* Progress Stepper */}
        <div className="flex justify-between items-center mb-12 relative px-10">
          <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-slate-200 -z-10"></div>
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`w-12 h-12 rounded-full flex items-center justify-center font-black transition-all shadow-xl ${step >= s ? 'bg-amber-600 text-slate-950' : 'bg-white text-slate-300 border-2 border-slate-100'}`}>
              {step > s ? <CheckCircle className="w-7 h-7" /> : s}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95">
          {step === 1 && (
            <div className="p-12 md:p-16 space-y-10">
              <div className="text-center">
                <h2 className="text-3xl font-black text-slate-900 mb-2">{isAr ? 'اختر وسيلة التواصل' : 'Select Communication Method'}</h2>
                <p className="text-slate-400 font-bold italic">{isAr ? 'كيف تود التحدث مع مستشارك اليوم؟' : 'How would you like to speak?'}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { id: 'video', label: isAr ? 'فيديو' : 'Video', icon: <Video /> },
                  { id: 'audio', label: isAr ? 'صوت' : 'Audio', icon: <Mic /> },
                  { id: 'chat', label: isAr ? 'دردشة' : 'Chat', icon: <MessageSquare /> }
                ].map(m => (
                  <button key={m.id} onClick={() => { setMethod(m.id as any); nextStep(); }} className="flex flex-col items-center p-12 rounded-[3rem] border-4 border-slate-50 hover:border-amber-600 hover:bg-amber-50 transition-all group">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-400 group-hover:text-amber-600 transition-colors">{m.icon}</div>
                    <span className="font-black text-xl text-slate-900 uppercase">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-12 md:p-16 space-y-10">
              <h2 className="text-3xl font-black text-slate-900">{isAr ? 'تفاصيل الاستشارة' : 'Consultation Details'}</h2>
              <textarea value={details} onChange={(e) => setDetails(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-[3rem] p-10 font-bold text-xl outline-none focus:border-amber-600 min-h-[300px]" placeholder={isAr ? 'اشرح ملخص الحالة القانونية هنا...' : 'Provide a summary of your case here...'} />
              <div className="flex gap-6">
                <button onClick={prevStep} className="px-10 py-5 bg-slate-100 text-slate-400 rounded-2xl font-black">{isAr ? 'عودة' : 'Back'}</button>
                <button onClick={nextStep} disabled={!details.trim()} className="flex-grow py-5 bg-slate-950 text-white rounded-2xl font-black text-xl hover:bg-amber-600 disabled:opacity-50">{isAr ? 'الخطوة التالية' : 'Next Step'}</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-12 md:p-16 space-y-10">
              <h2 className="text-3xl font-black text-slate-900">{isAr ? 'اختر الخبير القانوني' : 'Select Legal Expert'}</h2>
              <div className="grid gap-6">
                {experts.map(ex => (
                  <button key={ex.id} onClick={() => { setSelectedExpert(ex); nextStep(); }} className="w-full bg-slate-50 p-8 rounded-[3rem] border-2 border-slate-50 hover:border-amber-600 transition-all flex items-center justify-between group">
                    <div className="flex items-center gap-8">
                       <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl"><UserCheck className="w-8 h-8 text-amber-600" /></div>
                       <div className="text-right">
                          <p className="text-2xl font-black text-slate-950">{ex.name}</p>
                          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">{ex.specialty} • {ex.exp}</p>
                       </div>
                    </div>
                    <div className="text-3xl font-black text-amber-600">{ex.rate}</div>
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="w-full py-5 bg-slate-100 text-slate-400 rounded-2xl font-black">{isAr ? 'عودة' : 'Back'}</button>
            </div>
          )}

          {step === 4 && (
            <div className="p-12 md:p-16 space-y-10 text-center">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"><ShieldCheck className="w-14 h-14" /></div>
              <h2 className="text-4xl font-black text-slate-950">{isAr ? 'تأكيد الحجز والدفع' : 'Payment & Confirmation'}</h2>
              <div className="bg-slate-50 p-10 rounded-[3rem] space-y-4 max-w-md mx-auto">
                 <div className="flex justify-between font-black"><span className="text-slate-400">{isAr ? 'الخبير' : 'Expert'}</span><span>{selectedExpert?.name}</span></div>
                 <div className="flex justify-between font-black"><span className="text-slate-400">{isAr ? 'الوسيلة' : 'Method'}</span><span className="uppercase">{method}</span></div>
                 <div className="flex justify-between font-black border-t border-slate-200 pt-4 text-2xl text-amber-600"><span>{isAr ? 'الإجمالي' : 'Total'}</span><span>{selectedExpert?.rate}</span></div>
              </div>
              <div className="space-y-4 max-w-md mx-auto">
                 <button className="w-full py-6 bg-slate-950 text-white rounded-3xl font-black text-2xl shadow-2xl hover:bg-green-600 transition-all flex items-center justify-center gap-4">
                    <CreditCard className="w-7 h-7" /> {isAr ? 'إتمام الدفع وبدء الاتصال' : 'Pay & Start Now'}
                 </button>
                 <button onClick={() => setStep(1)} className="text-slate-400 font-black text-sm uppercase underline">{isAr ? 'إلغاء الطلب' : 'Cancel Request'}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Consultation;