import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Clock, Award, CheckCircle, AlertCircle, RefreshCcw, 
  Download, Printer, ShieldCheck, UserCheck, ArrowLeft, PlayCircle, 
  GraduationCap, BookMarked, Scale, Gavel, ChevronRight, Video, 
  MessageSquare, CreditCard, DollarSign, Languages, FileText, X, ChevronDown, HelpCircle,
  Trophy, ClipboardCheck, Timer, ChevronLeft, LayoutList, PenTool, Lock
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Language, Course } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const Academy: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  
  // Data States
  const [coursesData, setCoursesData] = useState<any[]>([]);
  const [purchasedCourses, setPurchasedCourses] = useState<string[]>([]); // Track purchased IDs
  
  // UI Flow States
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<'CATALOG' | 'DETAILS' | 'CURRICULUM' | 'PAYMENT' | 'TEST' | 'RESULT'>('CATALOG');
  const [showPayment, setShowPayment] = useState(false);
  
  // Exam States
  const [testMode, setTestMode] = useState<'PRACTICE' | 'FINAL'>('PRACTICE');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(30).fill(-1));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(2700); // 45 Minutes for 30 Questions
  const [examFinished, setExamFinished] = useState(false);
  
  // Certificate States
  const [showCert, setShowCert] = useState(false);
  const [userName, setUserName] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // 10 Real World Courses Data
  const realCourses = [
    { 
        id: 'c1', 
        title: { ar: 'دبلوم التحكيم التجاري الدولي', en: 'International Commercial Arbitration Diploma' },
        instructor: { ar: 'المستشار عبدالحميد سالم', en: 'Cons. Abdulhamid Salem' },
        price: '3500',
        image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c2', 
        title: { ar: 'صياغة العقود القانونية المتقدمة', en: 'Advanced Legal Contract Drafting' },
        instructor: { ar: 'د. سارة المنصور', en: 'Dr. Sarah Al-Mansour' },
        price: '2800',
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c3', 
        title: { ar: 'قانون العمل الكويتي الجديد 6/2010', en: 'Kuwaiti Labor Law 6/2010' },
        instructor: { ar: 'أ. أحمد الجارحي', en: 'Adv. Ahmed El-Garhy' },
        price: '1500',
        image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c4', 
        title: { ar: 'القانون المدني المصري: النظرية والتطبيق', en: 'Egyptian Civil Law: Theory & Practice' },
        instructor: { ar: 'د. محمد العرابي', en: 'Dr. Mohamed El-Orabi' },
        price: '2200',
        image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c5', 
        title: { ar: 'حوكمة الشركات وقانون الشركات', en: 'Corporate Governance & Company Law' },
        instructor: { ar: 'أ. ليلى الشريف', en: 'Adv. Laila El-Sherif' },
        price: '3000',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c6', 
        title: { ar: 'الملكية الفكرية وحماية العلامات', en: 'Intellectual Property & Trademark' },
        instructor: { ar: 'المستشار طارق حسين', en: 'Cons. Tarek Hussein' },
        price: '2500',
        image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c7', 
        title: { ar: 'استراتيجيات الدفاع الجنائي', en: 'Criminal Defense Strategies' },
        instructor: { ar: 'د. خالد الفهد', en: 'Dr. Khaled Al-Fahad' },
        price: '3200',
        image: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c8', 
        title: { ar: 'الجرائم الإلكترونية والأدلة الرقمية', en: 'Cybercrime & Digital Evidence' },
        instructor: { ar: 'م. عمر يوسف', en: 'Eng. Omar Youssef' },
        price: '2900',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c9', 
        title: { ar: 'قانون الأسرة والأحوال الشخصية', en: 'Family Law & Personal Status' },
        instructor: { ar: 'أ. نورة العلي', en: 'Adv. Noura Al-Ali' },
        price: '1800',
        image: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    },
    { 
        id: 'c10', 
        title: { ar: 'عقود النفط والغاز', en: 'Oil & Gas Contracts' },
        instructor: { ar: 'د. سامي البدر', en: 'Dr. Sami Al-Bader' },
        price: '4000',
        image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=800&q=80',
        questions: Array(30).fill({ q: { ar: 'سؤال تجريبي...', en: 'Test question...' }, options: { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }, correct: 0 })
    }
  ];

  useEffect(() => {
    setCoursesData(realCourses);
  }, []);

  // Timer Logic
  useEffect(() => {
    let timer: any;
    if (viewMode === 'TEST' && testMode === 'FINAL' && !examFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
            if (prev <= 1) {
                handleFinishExam();
                return 0;
            }
            return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [viewMode, testMode, examFinished, timeLeft]);

  const handleEnrollClick = (course: any) => {
      setSelectedCourse(course);
      if (purchasedCourses.includes(course.id)) {
          setViewMode('DETAILS');
      } else {
          setShowPayment(true);
      }
  };

  const handleProcessPayment = (e: React.FormEvent) => {
      e.preventDefault();
      setPaymentProcessing(true);
      // Simulate API call
      setTimeout(() => {
          setPaymentProcessing(false);
          setShowPayment(false);
          setPurchasedCourses([...purchasedCourses, selectedCourse.id]);
          setViewMode('DETAILS');
      }, 1500);
  };

  const startExam = (mode: 'PRACTICE' | 'FINAL') => {
      setTestMode(mode);
      setCurrentQuestion(0);
      setAnswers(new Array(30).fill(-1));
      setExamFinished(false);
      setScore(0);
      setTimeLeft(2700); // Reset timer to 45 mins
      setViewMode('TEST');
  };

  const handleFinishExam = () => {
    let finalScore = 0;
    answers.forEach((ans, idx) => {
      const q = selectedCourse.questions[idx] || selectedCourse.questions[0]; 
      if (ans === q.correct) finalScore += 1;
    });
    setScore(finalScore);
    setExamFinished(true);
    setViewMode('RESULT');
  };

  const formatTime = (seconds: number) => {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const percentage = Math.round((score / 30) * 100);
  const passed = percentage >= 70;

  if (viewMode === 'CATALOG') {
    return (
      <div className="min-h-screen bg-slate-50 py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <header className="text-center space-y-6">
            <div className="w-20 h-20 bg-amber-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl rotate-3"><GraduationCap className="w-12 h-12 text-slate-950" /></div>
            <h1 className="text-6xl font-black text-slate-950 tracking-tighter uppercase">{isAr ? 'أكاديمية المنصة الرقمية' : 'Digital Academy'}</h1>
            <p className="text-xl text-slate-400 font-bold max-w-2xl mx-auto">{isAr ? 'مسارات تدريبية تخصصية للمحترفين في قوانين مصر والكويت.' : 'Specialized legal training for professionals.'}</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {coursesData.map(course => (
              <div key={course.id} className="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all overflow-hidden group flex flex-col">
                 <div className="h-64 overflow-hidden relative shrink-0">
                    <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-duration-700" alt="" />
                    <div className="absolute top-6 left-6 bg-slate-950 text-amber-500 px-6 py-2 rounded-xl font-black">{course.price} EGP</div>
                 </div>
                 <div className="p-10 space-y-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-black text-slate-900 line-clamp-2">{isAr ? course.title.ar : course.title.en}</h3>
                    <p className="text-sm font-bold text-slate-400">{isAr ? course.instructor.ar : course.instructor.en}</p>
                    <div className="mt-auto">
                        <button onClick={() => handleEnrollClick(course)} className={`w-full py-5 rounded-2xl font-black transition-all flex items-center justify-center gap-3 ${purchasedCourses.includes(course.id) ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-slate-950 text-white hover:bg-amber-600'}`}>
                           {purchasedCourses.includes(course.id) 
                             ? (isAr ? 'دخول المسار' : 'Enter Course') 
                             : (isAr ? 'تسجيل أكاديمي' : 'Academic Entry')
                           } 
                           <ChevronRight className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* PAYMENT MODAL */}
        {showPayment && selectedCourse && (
            <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
                <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95">
                    <button onClick={() => setShowPayment(false)} className="absolute top-6 right-6 p-3 bg-slate-50 rounded-full hover:bg-slate-200 transition-all"><X className="w-5 h-5"/></button>
                    <div className="p-10">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4"><CreditCard className="w-8 h-8"/></div>
                            <h2 className="text-2xl font-black text-slate-900">{isAr ? 'تأكيد التسجيل والدفع' : 'Secure Checkout'}</h2>
                            <p className="text-sm text-slate-500 mt-2 font-bold">{isAr ? selectedCourse.title.ar : selectedCourse.title.en}</p>
                            <p className="text-3xl font-black text-slate-900 mt-4">{selectedCourse.price} EGP</p>
                        </div>
                        <form onSubmit={handleProcessPayment} className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase text-slate-400 block px-2">{isAr ? 'رقم البطاقة' : 'Card Number'}</label>
                                <div className="relative">
                                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 pl-12 font-mono text-lg outline-none focus:border-amber-600" required />
                                    <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase text-slate-400 block px-2">{isAr ? 'تاريخ الانتهاء' : 'Expiry'}</label>
                                    <input type="text" placeholder="MM/YY" className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 font-mono text-lg outline-none focus:border-amber-600" required />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase text-slate-400 block px-2">CVC</label>
                                    <input type="text" placeholder="123" className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 font-mono text-lg outline-none focus:border-amber-600" required />
                                </div>
                            </div>
                            <button type="submit" disabled={paymentProcessing} className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-lg hover:bg-amber-600 transition-all flex items-center justify-center gap-2 shadow-xl">
                                {paymentProcessing ? <RefreshCcw className="w-5 h-5 animate-spin" /> : (isAr ? 'إتمام الدفع' : 'Pay Now')}
                            </button>
                        </form>
                        <p className="text-[10px] text-center text-slate-400 mt-6 font-bold uppercase tracking-widest flex items-center justify-center gap-2"><Lock className="w-3 h-3"/> SSL ENCRYPTED TRANSACTION</p>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
  }

  if (viewMode === 'DETAILS') {
    return (
      <div className="min-h-screen bg-slate-50 py-24 px-6">
        <div className="max-w-4xl mx-auto bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl space-y-10 animate-in zoom-in-95">
          <button onClick={() => setViewMode('CATALOG')} className="text-slate-400 font-black flex items-center gap-2 hover:text-amber-600 transition-colors"><ArrowLeft className="w-5 h-5" /> BACK</button>
          <div className="space-y-4">
             <span className="text-amber-600 font-black tracking-widest uppercase text-sm">Professional Course</span>
             <h1 className="text-4xl md:text-6xl font-black text-slate-950 leading-tight">{isAr ? selectedCourse.title.ar : selectedCourse.title.en}</h1>
             <p className="text-slate-500 font-bold text-xl">{isAr ? selectedCourse.instructor.ar : selectedCourse.instructor.en}</p>
          </div>
          <div className="h-64 rounded-3xl overflow-hidden shadow-lg">
             <img src={selectedCourse.image} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
            <button onClick={() => setViewMode('CURRICULUM')} className="py-6 bg-slate-900 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all col-span-1 md:col-span-2"><LayoutList className="w-6 h-6"/> {isAr ? 'عرض المنهج الدراسي' : 'View Curriculum'}</button>
            <button onClick={() => startExam('PRACTICE')} className="py-6 bg-blue-50 text-blue-600 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-100 transition-all"><PenTool className="w-6 h-6"/> {isAr ? 'اختبار تجريبي' : 'Practice Exam'}</button>
            <button onClick={() => startExam('FINAL')} className="py-6 bg-amber-600 text-slate-950 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-amber-500 transition-all"><ClipboardCheck className="w-6 h-6"/> {isAr ? 'الاختبار النهائي' : 'Final Exam'}</button>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'CURRICULUM') {
      return (
        <div className="min-h-screen bg-slate-50 py-24 px-6">
            <div className="max-w-4xl mx-auto bg-white p-12 rounded-[4rem] shadow-2xl space-y-10 animate-in zoom-in-95">
                <div className="flex items-center justify-between">
                    <button onClick={() => setViewMode('DETAILS')} className="text-slate-400 font-black flex items-center gap-2 hover:text-amber-600 transition-colors"><ArrowLeft className="w-5 h-5" /> BACK</button>
                    <h2 className="text-2xl font-black text-slate-950">{isAr ? 'المنهج الدراسي' : 'Curriculum'}</h2>
                </div>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((m) => (
                        <div key={m} className="p-6 border-2 border-slate-50 rounded-2xl flex items-center gap-6 hover:border-amber-600 hover:bg-amber-50 transition-all cursor-pointer group">
                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400 group-hover:bg-amber-600 group-hover:text-white transition-colors">{m}</div>
                            <div>
                                <h4 className="font-black text-slate-900">{isAr ? `الوحدة الدراسية رقم ${m}` : `Learning Module ${m}`}</h4>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'مقدمة ومفاهيم أساسية' : 'Introduction & Basics'}</p>
                            </div>
                            <div className="mr-auto ml-0 rtl:mr-0 rtl:ml-auto"><PlayCircle className="w-6 h-6 text-slate-300 group-hover:text-amber-600" /></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      );
  }

  if (viewMode === 'TEST') {
    const q = selectedCourse.questions[currentQuestion] || selectedCourse.questions[0];
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="w-full max-w-5xl bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-[800px]">
          <aside className="w-full md:w-80 bg-slate-950 p-12 text-white space-y-10 flex flex-col">
            <div>
                <h2 className="text-2xl font-black leading-tight mb-2">{isAr ? selectedCourse.title.ar : selectedCourse.title.en}</h2>
                <div className="flex items-center gap-2 mt-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${testMode === 'FINAL' ? 'bg-red-600' : 'bg-blue-600'}`}>{testMode} EXAM</span>
                    {testMode === 'FINAL' && (
                        <div className="flex items-center gap-2 text-amber-500 font-mono font-bold text-xl bg-slate-800 px-3 py-1 rounded-lg">
                            <Timer className="w-5 h-5" />
                            {formatTime(timeLeft)}
                        </div>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-5 gap-2 flex-grow content-start">
              {answers.map((a, i) => (
                <div key={i} className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs font-black border-2 ${currentQuestion === i ? 'border-amber-600 text-amber-600' : (a !== -1 ? 'bg-white/10 border-white/20' : 'border-white/5 opacity-30')}`}>{i+1}</div>
              ))}
            </div>
            <button onClick={handleFinishExam} className="w-full py-4 bg-amber-600 text-slate-950 rounded-xl font-black uppercase text-xs">{isAr ? 'إنهاء الاختبار' : 'Finish'}</button>
          </aside>
          <main className="flex-grow p-12 md:p-20 flex flex-col justify-between">
            <div className="space-y-12">
               <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Question {currentQuestion + 1} / 30</span>
               <h3 className="text-3xl font-black text-slate-950 leading-tight">{isAr ? q.q.ar : q.q.en}</h3>
               <div className="grid gap-4">
                  {q.options.ar.map((opt: string, i: number) => (
                    <button key={i} onClick={() => { const n = [...answers]; n[currentQuestion] = i; setAnswers(n); }} className={`w-full p-8 rounded-2xl border-2 text-right transition-all font-bold text-xl ${answers[currentQuestion] === i ? 'border-amber-600 bg-amber-50' : 'border-slate-50 bg-slate-50 hover:border-slate-200'}`}>{isAr ? opt : q.options.en[i]}</button>
                  ))}
               </div>
            </div>
            <div className="flex justify-between">
               <button onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))} className="p-6 bg-slate-100 rounded-xl"><ChevronLeft className="w-8 h-8" /></button>
               <button onClick={() => currentQuestion === 29 ? handleFinishExam() : setCurrentQuestion(prev => prev + 1)} className="px-12 py-6 bg-slate-950 text-white rounded-xl font-black">{currentQuestion === 29 ? 'FINISH' : 'NEXT'}</button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (viewMode === 'RESULT') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
         <div className="w-full max-w-2xl bg-white p-16 rounded-[4rem] shadow-2xl text-center space-y-10">
            <div className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center ${passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
               {passed ? <Trophy className="w-16 h-16" /> : <AlertCircle className="w-16 h-16" />}
            </div>
            <h2 className="text-5xl font-black">{passed ? 'CONGRATULATIONS' : 'KEEP TRYING'}</h2>
            <div className="bg-slate-50 p-10 rounded-3xl flex justify-around">
               <div><p className="text-xs font-black text-slate-400">SCORE</p><p className="text-5xl font-black">{percentage}%</p></div>
               <div className="w-px bg-slate-200"></div>
               <div><p className="text-xs font-black text-slate-400">ANSWERS</p><p className="text-5xl font-black">{score}/30</p></div>
            </div>
            {passed && testMode === 'FINAL' && (
               <div className="space-y-6">
                  <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className="w-full p-6 bg-slate-50 border-2 border-slate-100 rounded-2xl text-center font-black text-xl" placeholder={isAr ? "الاسم الثلاثي للشهادة" : "Enter Full Name"} />
                  <button onClick={() => setShowCert(true)} disabled={!userName} className="w-full py-6 bg-slate-950 text-white rounded-3xl font-black text-2xl shadow-xl hover:bg-amber-600 transition-all disabled:opacity-50 flex items-center justify-center gap-3">
                      <Award className="w-6 h-6"/> {isAr ? 'إصدار الشهادة' : 'Issue Certificate'}
                  </button>
               </div>
            )}
            <button onClick={() => setViewMode('CATALOG')} className="text-slate-400 font-black">BACK TO HOME</button>
         </div>
         {showCert && (
            <div className="fixed inset-0 z-[200] bg-slate-950/90 flex items-center justify-center p-4">
               <div className="bg-white p-20 border-[20px] border-slate-950 w-full max-w-5xl shadow-2xl relative text-center">
                  <button onClick={() => setShowCert(false)} className="absolute top-10 right-10 text-slate-300"><X className="w-10 h-10" /></button>
                  <Award className="w-20 h-20 text-amber-600 mx-auto mb-10" />
                  <h1 className="text-7xl font-black border-b-8 border-amber-600 inline-block pb-6 mb-10">CERTIFICATE</h1>
                  <p className="text-2xl text-slate-400 font-bold uppercase tracking-widest mb-4">This is to certify that</p>
                  <p className="text-6xl font-black text-slate-950 mb-10 uppercase">{userName}</p>
                  <p className="text-2xl text-slate-400 font-bold uppercase mb-10">Has successfully completed</p>
                  <h3 className="text-4xl font-black text-amber-600 uppercase mb-20">{selectedCourse.title.ar}</h3>
                  <div className="flex justify-between items-end border-t border-slate-100 pt-10">
                     <div className="text-right"><p className="font-black text-xl">Cons. Abdulhamid Salem</p><p className="text-xs text-slate-400">Head of Academy</p></div>
                     <div className="opacity-20"><ShieldCheck className="w-24 h-24" /></div>
                  </div>
                  <div className="mt-16 flex justify-center gap-6 no-print">
                      <button onClick={() => window.print()} className="px-8 py-4 bg-slate-900 text-white rounded-xl font-black flex items-center gap-2 hover:bg-slate-700 transition-all shadow-lg">
                          <Printer className="w-5 h-5" /> {isAr ? 'طباعة' : 'Print'}
                      </button>
                      <button onClick={() => window.print()} className="px-8 py-4 bg-amber-600 text-slate-950 rounded-xl font-black flex items-center gap-2 hover:bg-amber-500 transition-all shadow-lg">
                          <Download className="w-5 h-5" /> {isAr ? 'تنزيل PDF' : 'Download PDF'}
                      </button>
                  </div>
               </div>
            </div>
         )}
      </div>
    );
  }

  return null;
};

export default Academy;