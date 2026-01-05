import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, MessageSquare, LogOut, 
  Gavel, Scale, Clock, ChevronRight, User, Shield, 
  GraduationCap, BookOpen, Trophy, Calculator, Zap, 
  Search, Users, ArrowLeft, ArrowRight, FileSignature, Play,
  RefreshCcw, Landmark, LogIn, Key, Send, Sparkles, 
  BookMarked, History, Star, CreditCard, ShieldCheck, Lock,
  Phone, Video, MoreVertical, Smile, Paperclip, Mic, 
  Check, CheckCheck, Image as ImageIcon, File, X, Printer, Download,
  Calendar, CalendarDays, AlertCircle, Headphones, Briefcase, FileSearch,
  AlertTriangle, Siren
} from 'lucide-react';
import { Language, UserAccount } from '../types';

const Dashboard: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  const navigate = useNavigate();
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // UI State
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ACADEMIC' | 'TRAINING' | 'MESSAGES'>('OVERVIEW');
  const [selectedMentorId, setSelectedMentorId] = useState<string>('m1');
  
  // Advanced Simulation State
  const [activeSimulation, setActiveSimulation] = useState<{ type: 'CONTRACT' | 'COURT' | 'CALC', title: string } | null>(null);
  const [simStep, setSimStep] = useState(1);
  
  // Modals State
  const [showSchedule, setShowSchedule] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [selectedCertCourse, setSelectedCertCourse] = useState<any | null>(null);

  // Chat States
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Simulation Tools Data
  const [contractClauses, setContractClauses] = useState<string[]>([]);
  const [courtLog, setCourtLog] = useState<{speaker: string, text: string}[]>([
      { speaker: 'Judge', text: isAr ? 'تفضل يا متر، قدم دفوعك في القضية رقم 452/2024.' : 'Proceed counselor, present your defense for case 452/2024.' }
  ]);
  const [courtInput, setCourtInput] = useState('');

  // Emojis List
  const commonEmojis = ["👍", "👋", "⚖️", "📄", "🤝", "✅", "🌹", "💼", "😊", "🖊️", "🎓", "🌟", "💡", "📞", "📍", "🕑"];

  const [mockMessages, setMockMessages] = useState<any[]>([
    { id: 1, text: isAr ? 'أهلاً بك يا دكتور أحمد، معك المستشار عبدالحميد. الملفات التي طلبتها بخصوص قضية التحكيم جاهزة للمراجعة.' : 'Welcome Dr. Ahmed, Consultant Abdulhamid here. The arbitration files are ready.', sender: 'mentor', time: '10:30 AM', status: 'read', type: 'text' },
    { id: 2, text: '', sender: 'mentor', time: '10:31 AM', status: 'read', type: 'image', content: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=300&q=80' },
    { id: 3, text: isAr ? 'شكراً سيادة المستشار، سأقوم بمراجعتها الآن.' : 'Thank you, I will review them now.', sender: 'user', time: '10:32 AM', status: 'read', type: 'text' }
  ]);

  // Simulation Tools States
  const [salary, setSalary] = useState<string>('');
  const [years, setYears] = useState<string>('');
  const [indemnityResult, setIndemnityResult] = useState<number | null>(null);
  const [draftContent, setDraftContent] = useState<string>('');

  useEffect(() => {
    const savedSession = localStorage.getItem('al-mansah-session');
    if (savedSession) setCurrentUser(JSON.parse(savedSession));
  }, []);

  useEffect(() => {
    if (activeTab === 'MESSAGES') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [mockMessages, activeTab]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const users: UserAccount[] = JSON.parse(localStorage.getItem('al-mansah-users') || '[]');
    
    // Default Dev Admin for Dr. Ahmed Allam
    if (loginForm.username === 'admin' && loginForm.password === '1234') {
      const admin: UserAccount = { id: 'admin', username: 'admin', password: '1234', name: isAr ? 'د. أحمد علام' : 'Dr. Ahmed Allam', role: 'ADMIN', idNumber: 'AMS-001-HQ' };
      setCurrentUser(admin);
      localStorage.setItem('al-mansah-session', JSON.stringify(admin));
      return;
    }

    const user = users.find(u => u.username === loginForm.username && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('al-mansah-session', JSON.stringify(user));
    } else {
      setLoginError(isAr ? 'بيانات الدخول غير صحيحة' : 'Invalid login credentials');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('al-mansah-session');
  };

  // Quick Actions Logic
  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'CHECK_CONTRACTS':
        setActiveTab('TRAINING');
        setActiveSimulation({ type: 'CONTRACT', title: isAr ? 'مختبر العقود الذكي' : 'Smart Contract Lab' });
        break;
      case 'SCHEDULE':
        setShowSchedule(true);
        break;
      case 'SUPPORT':
        window.open('https://wa.me/96567698581', '_blank');
        break;
      case 'SESSION':
        setActiveTab('MESSAGES');
        break;
    }
  };

  // Academic Actions
  const handleOpenCertificate = (course: any) => {
    setSelectedCertCourse(course);
    setShowCert(true);
  };

  const handleContinueLesson = () => {
    navigate('/academy');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAddEmoji = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
  };

  // WhatsApp Style Send
  const sendMessage = (content: string, type: 'text' | 'image' | 'file' = 'text') => {
    if (!content.trim() && type === 'text') return;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const msg = {
      id: Date.now(),
      text: type === 'text' ? content : '',
      content: type !== 'text' ? content : undefined,
      type: type,
      sender: 'user',
      time: timeString,
      status: 'sent'
    };
    
    setMockMessages(prev => [...prev, msg]);
    setNewMessage('');
    setShowAttachMenu(false);
    setShowEmojiPicker(false);
    
    // Auto Reply Logic
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMockMessages(prev => [...prev.map(m => ({...m, status: 'read'})), {
          id: Date.now() + 1,
          text: isAr 
            ? 'تم الإرسال بنجاح. سوف يقوم المستشار المختص بالتواصل معك في أقرب وقت.' 
            : 'Message sent successfully. The consultant will contact you shortly.',
          sender: 'mentor',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'read',
          type: 'text'
        }]);
      }, 1500);
    }, 500);
  };

  const handleFileUpload = () => {
    sendMessage('Contract_Draft_v1.pdf', 'file');
  };

  const calculateIndemnity = () => {
    const s = parseFloat(salary), y = parseFloat(years);
    if (!s || !y) return;
    setIndemnityResult(y <= 5 ? (s / 30) * 15 * y : ((s / 30) * 15 * 5) + ((s / 30) * 30 * (y - 5)));
  };

  // Simulation Logic
  const handleAddClause = (clause: string) => {
      setDraftContent(prev => prev + "\n\n" + clause);
      setContractClauses(prev => [...prev, clause]);
  };

  const handleCourtSubmit = () => {
      if(!courtInput.trim()) return;
      setCourtLog(prev => [...prev, { speaker: 'Counsel', text: courtInput }]);
      setCourtInput('');
      setTimeout(() => {
          setCourtLog(prev => [...prev, { speaker: 'Judge', text: isAr ? 'تم تسجيل الدفع. هل لديك شهود نفي؟' : 'Objection noted. Do you have defense witnesses?' }]);
      }, 1000);
  };

  const myEnrolledCourses = useMemo(() => {
    const saved = localStorage.getItem('al-mansah-courses');
    const all = saved ? JSON.parse(saved) : [];
    const mocks = [
        { id: 'c1', title: { ar: 'دبلوم التحكيم الدولي', en: 'Intl Arbitration Diploma' }, progress: 75, grade: 'A', nextExam: '2024-05-20' },
        { id: 'c2', title: { ar: 'صياغة العقود المتقدمة', en: 'Advanced Drafting' }, progress: 40, grade: '-', nextExam: '2024-06-15' },
        { id: 'c3', title: { ar: 'قانون العمل الكويتي', en: 'Kuwaiti Labor Law' }, progress: 100, grade: 'A+', certificate: true }
    ];
    return all.length > 0 ? all.slice(0,3).map((c: any) => ({...c, progress: 45, nextExam: '2024-06-01', grade: '-'})) : mocks;
  }, []);

  const mentors = [
    { id: 'm1', name: isAr ? 'المستشار عبدالحميد سالم' : 'Cons. Abdulhamid Salem', specialty: isAr ? 'القانون العمالي' : 'Labor Law', avatarColor: 'bg-amber-600', status: isAr ? 'متصل الآن' : 'Online' },
    { id: 'm2', name: isAr ? 'د. سارة المنصور' : 'Dr. Sarah Al-Mansour', specialty: isAr ? 'القانون التجاري' : 'Commercial Law', avatarColor: 'bg-slate-800', status: isAr ? 'آخر ظهور 10:00 ص' : 'Last seen 10:00 AM' }
  ];

  const activeMentor = mentors.find(m => m.id === selectedMentorId) || mentors[0];

  // Clauses Database
  const clausesDB = [
      { title: 'Force Majeure', text: 'لا يتحمل الطرف الأول المسؤولية في حالات القوة القاهرة.' },
      { title: 'Confidentiality', text: 'يلتزم الطرف الثاني بالحفاظ على سرية المعلومات لمدة 5 سنوات.' },
      { title: 'Jurisdiction', text: 'تخضع أي نزاعات لقوانين دولة الكويت ومحاكمها.' },
      { title: 'Payment Terms', text: 'يتم سداد المبلغ على ثلاث دفعات متساوية.' }
  ];

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-600/20 rounded-full blur-[120px] animate-pulse"></div>
        </div>

        <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-[3rem] shadow-2xl p-12 space-y-10 relative z-10">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-amber-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl rotate-6 mb-6"><Lock className="w-12 h-12 text-slate-950" /></div>
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">{isAr ? 'المنطقة الإدارية العليا' : 'High Admin Zone'}</h2>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">{isAr ? 'بوابة الدخول الآمن للمحترفين' : 'Secure Pro Access Gateway'}</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
                <label className="text-xs font-black text-amber-500 uppercase tracking-widest px-4">{isAr ? 'اسم المستخدم' : 'Username'}</label>
                <input type="text" value={loginForm.username} onChange={(e) => setLoginForm({...loginForm, username: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 text-white rounded-2xl py-5 px-8 font-bold focus:border-amber-600 transition-all outline-none" placeholder="" required />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-black text-amber-500 uppercase tracking-widest px-4">{isAr ? 'كلمة المرور' : 'Password'}</label>
                <input type="password" value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 text-white rounded-2xl py-5 px-8 font-bold focus:border-amber-600 transition-all outline-none" placeholder="" required />
            </div>
            {loginError && <p className="text-red-500 text-sm font-black text-center bg-red-500/10 py-2 rounded-xl">{loginError}</p>}
            <button type="submit" className="w-full py-6 bg-amber-600 text-slate-950 rounded-2xl font-black text-xl hover:bg-white hover:scale-[1.02] transition-all shadow-xl flex items-center justify-center gap-4">{isAr ? 'توثيق الدخول' : 'Authorize Access'}<LogIn className="w-6 h-6" /></button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col lg:flex-row h-screen overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-80 bg-slate-950 text-white flex flex-col shadow-2xl shrink-0 relative z-20">
        <div className="p-8 pb-4">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg transform rotate-3"><Zap className="w-7 h-7 text-white" /></div>
                <div><h1 className="font-black text-xl tracking-tight">AL-MANSAH</h1><p className="text-[9px] text-amber-500 uppercase tracking-[0.3em]">Pro Dashboard</p></div>
            </div>
            
            <div className="bg-white/5 p-5 rounded-3xl border border-white/10 flex items-center gap-4 mb-8 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg border-2 border-slate-950">{currentUser.name[0]}</div>
                <div className="overflow-hidden">
                    <p className="font-bold text-sm truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-green-400 font-black uppercase flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> {isAr ? 'متصل' : 'Online'}</p>
                </div>
            </div>
        </div>

        <nav className="flex-grow px-4 space-y-2 overflow-y-auto no-scrollbar">
          {[
            { id: 'OVERVIEW', label: isAr ? 'لوحة القيادة' : 'Overview', icon: <LayoutDashboard />, count: null },
            { id: 'ACADEMIC', label: isAr ? 'المسار الأكاديمي' : 'Academic Path', icon: <GraduationCap />, count: 3 },
            { id: 'TRAINING', label: isAr ? 'مركز المحاكاة' : 'Simulation Hub', icon: <Zap />, count: null },
            { id: 'MESSAGES', label: isAr ? 'غرفة المداولة' : 'Consultations', icon: <MessageSquare />, count: 5 },
          ].map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id as any); setActiveSimulation(null); }} className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-sm transition-all group ${activeTab === item.id ? 'bg-amber-600 text-slate-950 shadow-lg translate-x-1' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                <div className="flex items-center gap-4"><span className={`transition-colors ${activeTab === item.id ? 'text-slate-950' : 'group-hover:text-amber-500'}`}>{item.icon}</span>{item.label}</div>
                {item.count && <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${activeTab === item.id ? 'bg-slate-950/20 text-slate-950' : 'bg-white/10 text-white'}`}>{item.count}</span>}
            </button>
          ))}
        </nav>
        
        <div className="p-6 mt-auto">
            <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-4 text-red-400 hover:bg-red-500/10 rounded-2xl font-bold transition-all"><LogOut className="w-5 h-5" /> {isAr ? 'تسجيل الخروج' : 'Sign Out'}</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col bg-[#f0f2f5] overflow-hidden relative">
        <div className="flex-grow overflow-y-auto p-6 md:p-10 scroll-smooth">
           
           {activeTab === 'OVERVIEW' && (
             <div className="space-y-10 animate-in fade-in duration-500 max-w-7xl mx-auto">
                {/* Header */}
                <header className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-40 h-40 bg-amber-50 rounded-bl-full -translate-y-10 translate-x-10 opacity-50"></div>
                   <div className="flex items-center gap-6 relative z-10">
                       <div className="w-16 h-16 bg-slate-950 text-amber-500 rounded-2xl flex items-center justify-center shadow-lg"><Sparkles className="w-8 h-8" /></div>
                       <div>
                           <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isAr ? `مرحباً، ${currentUser.name}` : `Welcome, ${currentUser.name}`}</h1>
                           <div className="flex items-center gap-2 mt-2">
                               <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2">
                                   <ShieldCheck className="w-3 h-3" /> {isAr ? 'المنطقة الإدارية العليا' : 'High Admin Zone'}
                               </div>
                               <span className="text-slate-400 text-xs">•</span>
                               <span className="text-slate-400 text-xs font-bold">{new Date().toLocaleDateString(lang === Language.AR ? 'ar-EG' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                           </div>
                       </div>
                   </div>
                   <div className="flex gap-4">
                       <button onClick={handlePrint} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-amber-600 hover:bg-white hover:shadow-md transition-all"><Printer className="w-5 h-5" /></button>
                       <button onClick={() => setShowReport(true)} className="px-6 py-3 bg-slate-950 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all shadow-lg">{isAr ? 'تحميل التقرير الشهري' : 'Download Report'}</button>
                   </div>
                </header>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { id: 'SESSION', label: isAr ? 'جلسة جديدة' : 'New Session', icon: <Video />, color: 'bg-blue-50 text-blue-600' },
                        { id: 'CHECK_CONTRACTS', label: isAr ? 'فحص العقود' : 'Check Contracts', icon: <FileSignature />, color: 'bg-purple-50 text-purple-600' },
                        { id: 'SCHEDULE', label: isAr ? 'الجدول الزمني' : 'Schedule', icon: <Clock />, color: 'bg-orange-50 text-orange-600' },
                        { id: 'SUPPORT', label: isAr ? 'الدعم الفني' : 'Support', icon: <HeadphonesIcon />, color: 'bg-green-50 text-green-600' },
                    ].map((action, i) => (
                        <button key={i} onClick={() => handleQuickAction(action.id)} className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-center gap-3 group">
                            <div className={`p-4 rounded-2xl ${action.color} group-hover:scale-110 transition-transform`}>{action.icon}</div>
                            <span className="font-bold text-slate-700 text-sm">{action.label}</span>
                        </button>
                    ))}
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {[
                     { label: isAr ? 'مؤشر الأداء القانوني' : 'Legal Performance', value: '98.5%', icon: <Scale />, color: 'text-amber-600', trend: '+2.4%' }, 
                     { label: isAr ? 'ساعات التدريب' : 'Training Hours', value: '142h', icon: <Clock />, color: 'text-slate-700', trend: '+12h' }, 
                     { label: isAr ? 'التصنيف المهني' : 'Pro Rank', value: 'Top 1%', icon: <Trophy />, color: 'text-yellow-500', trend: 'Stable' }
                   ].map((s, i) => (
                     <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between h-48 relative overflow-hidden">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-slate-50 rounded-full opacity-50"></div>
                        <div className="flex justify-between items-start relative z-10">
                           <div className="p-3 bg-slate-50 rounded-xl">{s.icon}</div>
                           <span className="text-[10px] font-black bg-green-50 text-green-600 px-2 py-1 rounded-lg">{s.trend}</span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-4xl font-black text-slate-900 mb-1">{s.value}</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{s.label}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {activeTab === 'ACADEMIC' && (
             <div className="space-y-10 animate-in slide-in-from-bottom-4 max-w-7xl mx-auto">
                <header className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                   <div>
                      <h2 className="text-3xl font-black text-slate-950">{isAr ? 'المسار الأكاديمي المتقدم' : 'Advanced Academic Path'}</h2>
                      <p className="text-slate-400 font-bold mt-1 text-sm">{isAr ? 'إدارة البرامج والشهادات المهنية' : 'Manage Professional Certificates'}</p>
                   </div>
                   <div className="bg-slate-950 text-amber-500 px-6 py-3 rounded-xl flex items-center gap-3 shadow-lg font-black text-sm">
                      <BookMarked className="w-4 h-4" />
                      <span>{isAr ? 'المعدل التراكمي: 3.9' : 'GPA: 3.9'}</span>
                   </div>
                </header>

                <div className="grid grid-cols-1 gap-6">
                   {myEnrolledCourses.map((c: any) => (
                     <div key={c.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-amber-500/30 hover:shadow-xl transition-all flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 h-1 bg-slate-100 w-full">
                            <div className="h-full bg-amber-600" style={{ width: `${c.progress}%` }}></div>
                        </div>

                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 font-black text-2xl shadow-inner shrink-0 border border-slate-200">
                           {c.grade === '-' ? <BookOpen className="w-8 h-8 text-slate-400" /> : c.grade}
                        </div>
                        
                        <div className="flex-grow space-y-2 text-center md:text-right">
                           <h4 className="text-xl font-black text-slate-900">{isAr ? c.title.ar : c.title.en}</h4>
                           <div className="flex flex-wrap justify-center md:justify-start gap-6 text-xs font-bold text-slate-500">
                              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-amber-500" /> {isAr ? `الامتحان القادم: ${c.nextExam || 'مكتمل'}` : `Next Exam: ${c.nextExam || 'Completed'}`}</span>
                              <span className="flex items-center gap-2"><ArrowRight className="w-4 h-4 text-amber-500" /> {isAr ? `التقدم: ${c.progress}%` : `Progress: ${c.progress}%`}</span>
                           </div>
                        </div>

                        <div className="flex gap-3 shrink-0">
                           {c.certificate ? (
                               <button onClick={() => handleOpenCertificate(c)} className="px-6 py-3 bg-green-50 text-green-700 rounded-xl font-bold text-sm hover:bg-green-100 transition-all flex items-center gap-2">
                                   <Download className="w-4 h-4" /> {isAr ? 'تحميل الشهادة' : 'Download Cert'}
                               </button>
                           ) : (
                               <button onClick={handleContinueLesson} className="px-6 py-3 bg-slate-950 text-white rounded-xl font-bold text-sm hover:bg-amber-600 hover:text-slate-950 transition-all shadow-lg">
                                   {isAr ? 'متابعة الدرس' : 'Continue Lesson'}
                               </button>
                           )}
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {activeTab === 'TRAINING' && !activeSimulation && (
              <div className="space-y-10 animate-in zoom-in-95 max-w-7xl mx-auto">
                 <header className="text-center md:text-right">
                    <h2 className="text-4xl font-black text-slate-950 tracking-tight">{isAr ? 'مركز المحاكاة الذكي' : 'Smart Simulation Hub'}</h2>
                    <p className="text-slate-500 font-bold mt-2">{isAr ? 'أنظمة تدريبية متقدمة تحاكي بيئة العمل القانوني الواقعية بأدوات الذكاء الاصطناعي.' : 'Advanced AI-powered training systems simulating real legal environments.'}</p>
                 </header>
                 
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Simulator 1: Legal Calc */}
                    <div className="bg-slate-900 p-8 rounded-[3rem] border border-slate-800 shadow-2xl hover:border-amber-600 transition-all group relative overflow-hidden cursor-pointer" onClick={() => setActiveSimulation({ type: 'CALC', title: isAr ? 'حاسبة المستحقات المعتمدة' : 'Certified Indemnity Calc' })}>
                       <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/10 rounded-bl-[100%]"></div>
                       <div className="relative z-10 space-y-6">
                          <div className="w-14 h-14 bg-amber-600 rounded-2xl flex items-center justify-center text-slate-950 shadow-lg"><Calculator className="w-7 h-7" /></div>
                          <div>
                             <h4 className="text-2xl font-black text-white">{isAr ? 'حاسبة المستحقات' : 'Indemnity Calc'}</h4>
                             <p className="text-xs font-bold text-slate-400 mt-2">{isAr ? 'إصدار تقارير مالية معتمدة' : 'Generate certified reports'}</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-black text-amber-500 uppercase tracking-widest group-hover:gap-4 transition-all">
                             {isAr ? 'تشغيل النظام' : 'Launch'} <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                          </div>
                       </div>
                    </div>

                    {/* Simulator 2: Contract Lab */}
                    <div className="bg-slate-900 p-8 rounded-[3rem] border border-slate-800 shadow-2xl hover:border-blue-500 transition-all group relative overflow-hidden cursor-pointer" onClick={() => setActiveSimulation({ type: 'CONTRACT', title: isAr ? 'مختبر العقود الذكي' : 'Smart Contract Lab' })}>
                       <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-bl-[100%]"></div>
                       <div className="relative z-10 space-y-6">
                          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><FileSignature className="w-7 h-7" /></div>
                          <div>
                             <h4 className="text-2xl font-black text-white">{isAr ? 'مختبر صياغة العقود' : 'Contract Lab'}</h4>
                             <p className="text-xs font-bold text-slate-400 mt-2">{isAr ? 'محرر ذكي مع مكتبة بنود' : 'AI Editor with Clause Lib'}</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-black text-blue-500 uppercase tracking-widest group-hover:gap-4 transition-all">
                             {isAr ? 'بدء المحرر' : 'Launch Editor'} <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                          </div>
                       </div>
                    </div>

                    {/* Simulator 3: Virtual Court */}
                    <div className="bg-slate-900 p-8 rounded-[3rem] border border-slate-800 shadow-2xl hover:border-red-500 transition-all group relative overflow-hidden cursor-pointer" onClick={() => setActiveSimulation({ type: 'COURT', title: isAr ? 'المحكمة الافتراضية' : 'Virtual Courtroom' })}>
                       <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-bl-[100%]"></div>
                       <div className="relative z-10 space-y-6">
                          <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><Gavel className="w-7 h-7" /></div>
                          <div>
                             <h4 className="text-2xl font-black text-white">{isAr ? 'المحكمة الافتراضية' : 'Virtual Court'}</h4>
                             <p className="text-xs font-bold text-slate-400 mt-2">{isAr ? 'محاكاة جلسات المرافعة' : 'Pleading Simulation'}</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-black text-red-500 uppercase tracking-widest group-hover:gap-4 transition-all">
                             {isAr ? 'دخول القاعة' : 'Enter Court'} <ArrowLeft className={`w-4 h-4 ${isAr ? '' : 'rotate-180'}`} />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           )}

           {activeTab === 'TRAINING' && activeSimulation && (
              <div className="animate-in fade-in max-w-7xl mx-auto h-full flex flex-col">
                 <div className="flex items-center justify-between mb-8 bg-slate-900 p-4 rounded-2xl text-white">
                     <button onClick={() => { setActiveSimulation(null); setIndemnityResult(null); }} className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-xl shadow-sm text-slate-300 font-bold hover:text-white transition-all">
                        <ArrowLeft className={`w-5 h-5 ${isAr ? '' : 'rotate-180'}`} /> {isAr ? 'إنهاء الجلسة' : 'End Session'}
                     </button>
                     <h3 className="font-black text-xl">{activeSimulation.title}</h3>
                     <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-black text-green-500 uppercase tracking-widest">{isAr ? 'النظام نشط' : 'SYSTEM ONLINE'}</span>
                     </div>
                 </div>
                 
                 {activeSimulation.type === 'CALC' && (
                    <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                       {/* Input Panel */}
                       <div className="w-full md:w-1/2 p-10 bg-slate-50 border-l border-slate-200 flex flex-col justify-center space-y-8">
                          <div className="text-center mb-6">
                             <Calculator className="w-12 h-12 text-slate-950 mx-auto mb-4" />
                             <h3 className="text-2xl font-black text-slate-900">{isAr ? 'إدخال البيانات المالية' : 'Financial Data Entry'}</h3>
                          </div>
                          <div className="space-y-6">
                              <div className="space-y-2">
                                  <label className="text-xs font-black text-slate-500 uppercase px-2">{isAr ? 'الراتب الشهري الشامل (د.ك)' : 'Total Salary (KD)'}</label>
                                  <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl py-4 px-6 font-bold text-xl outline-none focus:border-amber-600 focus:ring-4 focus:ring-amber-500/10 transition-all text-center" placeholder="0.000" />
                              </div>
                              <div className="space-y-2">
                                  <label className="text-xs font-black text-slate-500 uppercase px-2">{isAr ? 'سنوات الخدمة الفعلية' : 'Service Years'}</label>
                                  <input type="number" value={years} onChange={(e) => setYears(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl py-4 px-6 font-bold text-xl outline-none focus:border-amber-600 focus:ring-4 focus:ring-amber-500/10 transition-all text-center" placeholder="0" />
                              </div>
                              <button onClick={calculateIndemnity} className="w-full py-5 bg-slate-950 text-white rounded-xl font-black hover:bg-amber-600 transition-all shadow-lg mt-4">
                                 {isAr ? 'معالجة وإصدار التقرير' : 'Process & Generate Report'}
                              </button>
                          </div>
                       </div>

                       {/* Result Paper */}
                       <div className="w-full md:w-1/2 p-10 bg-white relative flex items-center justify-center">
                          {indemnityResult !== null ? (
                              <div className="w-full h-full border-4 border-double border-slate-200 p-8 flex flex-col justify-between animate-in zoom-in-95 bg-[#fffdf5] shadow-inner relative">
                                  <div className="absolute top-4 right-4 opacity-10"><Landmark className="w-24 h-24" /></div>
                                  <div className="text-center border-b-2 border-slate-900 pb-4">
                                      <h4 className="font-serif text-xl font-bold text-slate-900">{isAr ? 'تقرير مستحقات نهاية الخدمة' : 'End of Service Report'}</h4>
                                      <p className="text-[10px] uppercase tracking-widest mt-1 text-slate-500">Ref: REF-{Date.now().toString().slice(-6)}</p>
                                  </div>
                                  <div className="flex-grow flex flex-col justify-center items-center py-8">
                                      <p className="text-sm text-slate-500 font-bold mb-2">{isAr ? 'صافي المستحقات المقدرة' : 'Net Estimated Amount'}</p>
                                      <p className="text-6xl font-black text-slate-900">{indemnityResult.toFixed(3)}</p>
                                      <p className="text-xl font-serif italic text-amber-600 mt-2">KWD</p>
                                  </div>
                                  <div className="border-t-2 border-slate-900 pt-4 flex justify-between items-center">
                                      <div className="text-left">
                                          <p className="text-[9px] font-bold text-slate-400 uppercase">{isAr ? 'تم التدقيق آلياً' : 'Auto-Audited'}</p>
                                          <p className="text-xs font-black text-slate-900">AL-MANSAH AI</p>
                                      </div>
                                      <Printer onClick={handlePrint} className="w-6 h-6 text-slate-300 cursor-pointer hover:text-slate-900 transition-colors" />
                                  </div>
                              </div>
                          ) : (
                              <div className="text-center opacity-30">
                                  <FileText className="w-24 h-24 mx-auto mb-4" />
                                  <p className="font-black text-xl">{isAr ? 'بانتظار المدخلات...' : 'Awaiting Input...'}</p>
                              </div>
                          )}
                       </div>
                    </div>
                 )}

                 {activeSimulation.type === 'CONTRACT' && (
                    <div className="flex flex-col md:flex-row gap-6 h-[700px]">
                       <div className="w-full md:w-80 bg-slate-900 rounded-[2rem] p-6 text-white flex flex-col overflow-hidden">
                          <h4 className="font-black text-amber-500 mb-6 flex items-center gap-2"><Briefcase className="w-5 h-5" /> {isAr ? 'مكتبة البنود' : 'Clause Lib'}</h4>
                          <div className="flex-grow overflow-y-auto space-y-3 pr-2">
                             {clausesDB.map((clause, idx) => (
                               <div key={idx} onClick={() => handleAddClause(clause.text)} className="bg-white/10 p-4 rounded-xl cursor-pointer hover:bg-amber-600 hover:text-slate-900 transition-all border border-white/5">
                                  <p className="font-bold text-xs uppercase tracking-widest opacity-70 mb-1">{clause.title}</p>
                                  <p className="text-sm font-medium line-clamp-2">{clause.text}</p>
                               </div>
                             ))}
                          </div>
                          <div className="pt-4 border-t border-white/10 mt-2 text-center">
                             <p className="text-[10px] text-slate-500 uppercase font-black">{isAr ? 'اضغط للإضافة للمسودة' : 'Click to add to draft'}</p>
                          </div>
                       </div>
                       <div className="flex-grow bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 flex flex-col relative">
                          <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                             <div className="flex items-center gap-3"><FileSignature className="w-6 h-6 text-blue-600" /><h3 className="font-black text-slate-900">{isAr ? 'محرر العقود الذكي' : 'Smart Editor'}</h3></div>
                             <div className="flex gap-2">
                                 <button className="px-4 py-2 bg-slate-50 rounded-lg text-xs font-bold hover:bg-slate-200 flex items-center gap-2"><Download className="w-4 h-4"/> PDF</button>
                                 <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 flex items-center gap-2"><FileSearch className="w-4 h-4"/> AI Audit</button>
                             </div>
                          </div>
                          <textarea value={draftContent} onChange={(e) => setDraftContent(e.target.value)} className="flex-grow w-full bg-slate-50 border border-slate-200 rounded-[1.5rem] p-8 font-serif text-lg leading-relaxed outline-none focus:border-blue-600 resize-none shadow-inner" placeholder={isAr ? "ابدأ كتابة بنود العقد هنا أو اختر من المكتبة..." : "Start drafting clauses..."} />
                       </div>
                    </div>
                 )}

                 {activeSimulation.type === 'COURT' && (
                    <div className="bg-slate-800 rounded-[2.5rem] h-[700px] flex flex-col relative overflow-hidden border-4 border-slate-900">
                       <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10 pointer-events-none"></div>
                       
                       {/* Judge View */}
                       <div className="h-1/3 bg-slate-900/80 flex flex-col items-center justify-center border-b-4 border-amber-900 relative">
                          <div className="w-24 h-24 bg-slate-200 rounded-full mb-4 flex items-center justify-center border-4 border-amber-600 shadow-xl"><Gavel className="w-12 h-12 text-slate-900" /></div>
                          <div className="bg-amber-900 text-amber-100 px-6 py-2 rounded-lg font-black shadow-lg text-sm border border-amber-700">{isAr ? 'منصة القضاء - الدائرة التجارية' : 'Judicial Bench - Commercial Circuit'}</div>
                       </div>

                       {/* Dialogue Log */}
                       <div className="flex-grow p-8 overflow-y-auto space-y-4 bg-slate-800">
                          {courtLog.map((log, idx) => (
                             <div key={idx} className={`flex ${log.speaker === 'Judge' ? 'justify-center' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-4 rounded-2xl border-2 ${log.speaker === 'Judge' ? 'bg-amber-50 border-amber-600 text-amber-900 text-center font-serif text-lg' : 'bg-white border-slate-300 text-slate-900'}`}>
                                   <p className="text-xs font-black uppercase mb-1 opacity-50">{log.speaker}</p>
                                   <p className="font-bold">{log.text}</p>
                                </div>
                             </div>
                          ))}
                       </div>

                       {/* Interaction Area */}
                       <div className="p-6 bg-slate-900 border-t border-slate-700 flex gap-4">
                          <input 
                            value={courtInput}
                            onChange={(e) => setCourtInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleCourtSubmit()}
                            placeholder={isAr ? "اكتب مرافعتك هنا..." : "Type your plea here..."}
                            className="flex-grow bg-slate-800 text-white rounded-xl px-6 py-4 font-bold outline-none focus:ring-2 focus:ring-amber-600"
                          />
                          <button onClick={handleCourtSubmit} className="bg-amber-600 text-slate-900 px-8 rounded-xl font-black hover:bg-amber-500 transition-all flex items-center gap-2">
                             <Send className="w-5 h-5" /> {isAr ? 'إرسال' : 'Submit'}
                          </button>
                       </div>
                    </div>
                 )}
              </div>
           )}

           {activeTab === 'MESSAGES' && (
              <div className="flex h-[calc(100vh-140px)] bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in max-w-7xl mx-auto">
                 {/* Contacts Sidebar */}
                 <aside className="w-80 border-l border-slate-100 flex flex-col bg-white z-10">
                    <header className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                       <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden"><div className="w-full h-full bg-slate-900 flex items-center justify-center text-white font-bold">{currentUser.name[0]}</div></div>
                       <div className="flex gap-3 text-slate-500">
                          <RefreshCcw className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                          <MessageSquare className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                          <MoreVertical className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                       </div>
                    </header>
                    <div className="p-3">
                        <div className="relative">
                            <input type="text" placeholder={isAr ? "بحث..." : "Search..."} className="w-full bg-slate-100 rounded-lg py-2 px-8 text-sm outline-none focus:bg-white focus:shadow-sm transition-all text-right" />
                            <Search className="w-4 h-4 text-slate-400 absolute right-2 top-2.5" />
                        </div>
                    </div>
                    <div className="flex-grow overflow-y-auto">
                       {mentors.map((m) => (
                         <div key={m.id} onClick={() => setSelectedMentorId(m.id)} className={`w-full p-3 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-all border-b border-slate-50 ${selectedMentorId === m.id ? 'bg-[#f0f2f5]' : ''}`}>
                            <div className={`w-12 h-12 rounded-full ${m.avatarColor} flex items-center justify-center text-white font-bold text-lg shrink-0`}>{m.name[0]}</div>
                            <div className="flex-grow overflow-hidden">
                               <div className="flex justify-between items-baseline">
                                   <p className="font-bold text-slate-900 truncate text-sm">{m.name}</p>
                                   <span className="text-[10px] text-slate-400">10:30 AM</span>
                               </div>
                               <p className="text-xs text-slate-500 truncate mt-1">{isAr ? 'تم استلام الملفات' : 'Files received'}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </aside>

                 {/* Chat Area (WhatsApp Style) */}
                 <div className="flex-grow flex flex-col bg-[#efeae2] relative">
                    {/* Chat Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")` }}></div>
                    
                    {/* Header */}
                    <header className="px-4 py-3 bg-[#f0f2f5] border-b border-slate-200 flex justify-between items-center relative z-10">
                       <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 ${activeMentor.avatarColor} rounded-full flex items-center justify-center text-white font-bold shadow-sm`}>{activeMentor.name[0]}</div>
                          <div>
                              <h4 className="text-sm font-bold text-slate-900">{activeMentor.name}</h4>
                              <p className="text-[10px] text-slate-500">{activeMentor.status}</p>
                          </div>
                       </div>
                       <div className="flex gap-5 text-[#54656f]">
                          <Video className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                          <Phone className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                          <div className="w-px h-5 bg-slate-300"></div>
                          <Search className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                          <MoreVertical className="w-5 h-5 cursor-pointer hover:text-slate-900" />
                       </div>
                    </header>

                    {/* Messages List */}
                    <div className="flex-grow overflow-y-auto p-4 space-y-2 relative z-10" ref={chatContainerRef}>
                       <div className="flex justify-center mb-4"><span className="bg-[#fff5c4] text-[#5b6a73] text-[10px] px-3 py-1 rounded-lg shadow-sm uppercase font-bold">{isAr ? 'اليوم' : 'TODAY'}</span></div>
                       {mockMessages.map((msg) => (
                         <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} group mb-1`}>
                            <div className={`max-w-[70%] rounded-lg p-2 shadow-sm relative text-sm ${msg.sender === 'user' ? 'bg-[#d9fdd3] rounded-tl-lg' : 'bg-white rounded-tr-lg'}`}>
                               {/* Content based on type */}
                               {msg.type === 'text' && <p className="text-[#111b21] leading-relaxed px-1">{msg.text}</p>}
                               
                               {msg.type === 'image' && (
                                   <div className="mb-1 rounded-lg overflow-hidden">
                                       <img src={msg.content} alt="shared" className="w-full h-auto" />
                                   </div>
                               )}
                               
                               {msg.type === 'file' && (
                                   <div className="flex items-center gap-3 bg-black/5 p-3 rounded-lg min-w-[200px]">
                                       <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white"><FileText className="w-6 h-6" /></div>
                                       <div className="overflow-hidden">
                                           <p className="font-bold truncate">{msg.content}</p>
                                           <p className="text-[10px] text-slate-500">PDF • 1.2 MB</p>
                                       </div>
                                   </div>
                               )}

                               {/* Meta (Time & Status) */}
                               <div className="flex justify-end items-center gap-1 mt-1 pl-4">
                                   <span className="text-[9px] text-[#667781]">{msg.time}</span>
                                   {msg.sender === 'user' && (
                                       <span className={msg.status === 'read' ? 'text-[#53bdeb]' : 'text-[#8696a0]'}>
                                           <CheckCheck className="w-3.5 h-3.5" />
                                       </span>
                                   )}
                               </div>
                            </div>
                         </div>
                       ))}
                       {isTyping && <div className="flex justify-start"><div className="bg-white px-4 py-2 rounded-xl rounded-tl-none shadow-sm text-xs text-slate-500 italic flex items-center gap-1">typing<span className="animate-bounce">.</span><span className="animate-bounce delay-100">.</span><span className="animate-bounce delay-200">.</span></div></div>}
                       <div ref={chatEndRef} />
                    </div>

                    {/* Input Area */}
                    <footer className="px-4 py-3 bg-[#f0f2f5] flex items-end gap-3 relative z-20">
                       <div className="relative">
                          <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className={`text-[#54656f] hover:text-slate-800 p-2 mb-1 transition-colors ${showEmojiPicker ? 'text-[#00a884]' : ''}`}><Smile className="w-6 h-6" /></button>
                          {showEmojiPicker && (
                            <div className="absolute bottom-14 left-0 bg-white rounded-xl shadow-2xl p-4 w-72 grid grid-cols-6 gap-2 border border-slate-200 animate-in slide-in-from-bottom-5">
                                {commonEmojis.map(emoji => (
                                    <button key={emoji} onClick={() => handleAddEmoji(emoji)} className="text-2xl hover:bg-slate-100 rounded-lg p-2 transition-colors">{emoji}</button>
                                ))}
                            </div>
                          )}
                       </div>
                       
                       <div className="relative">
                            <button onClick={() => setShowAttachMenu(!showAttachMenu)} className={`text-[#54656f] hover:text-slate-800 p-2 mb-1 transition-transform ${showAttachMenu ? 'rotate-45' : ''}`}><Paperclip className="w-6 h-6" /></button>
                            {/* Attachment Menu */}
                            {showAttachMenu && (
                                <div className="absolute bottom-14 left-0 flex flex-col gap-4 animate-in slide-in-from-bottom-5">
                                    {[
                                        { icon: <ImageIcon />, bg: 'bg-purple-500', label: 'Photos' },
                                        { icon: <File />, bg: 'bg-indigo-500', label: 'Document', action: handleFileUpload },
                                    ].map((item, idx) => (
                                        <button key={idx} onClick={item.action} className="group flex items-center gap-2">
                                           <div className={`w-12 h-12 rounded-full ${item.bg} text-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-all`}>{item.icon}</div>
                                        </button>
                                    ))}
                                </div>
                            )}
                       </div>
                       
                       <div className="flex-grow bg-white rounded-xl shadow-sm flex items-center px-4 py-3">
                          <input 
                            type="text" 
                            value={newMessage} 
                            onChange={(e) => setNewMessage(e.target.value)} 
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage(newMessage)} 
                            placeholder={isAr ? "اكتب رسالة..." : "Type a message"} 
                            className="w-full bg-transparent outline-none text-slate-900 text-sm placeholder:text-slate-400" 
                          />
                       </div>
                       
                       <button 
                        onClick={() => newMessage.trim() ? sendMessage(newMessage) : null} 
                        className={`p-3 rounded-full shadow-sm flex items-center justify-center transition-all ${newMessage.trim() ? 'bg-[#00a884] text-white hover:scale-110' : 'bg-transparent text-[#54656f]'}`}
                       >
                          {newMessage.trim() ? <Send className="w-5 h-5 ml-0.5 mt-0.5" /> : <Mic className="w-6 h-6" />}
                       </button>
                    </footer>
                 </div>
              </div>
           )}

        </div>
      </main>

      {/* --- SCHEDULE MODAL --- */}
      {showSchedule && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
           <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 p-10">
              <button onClick={() => setShowSchedule(false)} className="absolute top-8 right-8 p-3 bg-slate-50 rounded-full hover:bg-red-500 hover:text-white transition-all"><X className="w-5 h-5" /></button>
              <div className="mb-8">
                 <h2 className="text-3xl font-black text-slate-950">{isAr ? 'الجدول الزمني' : 'Schedule Timeline'}</h2>
                 <p className="text-slate-500 font-bold text-sm mt-2 uppercase tracking-widest">{isAr ? 'الجلسات والمواعيد القادمة' : 'Upcoming sessions & deadlines'}</p>
              </div>
              <div className="space-y-6">
                 {[
                   { date: '15 MAY', title: 'جلسة محكمة الاستئناف', time: '10:00 AM', type: 'COURT' },
                   { date: '18 MAY', title: 'اجتماع مجلس الإدارة', time: '02:00 PM', type: 'MEETING' },
                   { date: '22 MAY', title: 'تسليم المسودة النهائية', time: '11:30 PM', type: 'DEADLINE' }
                 ].map((event, i) => (
                   <div key={i} className="flex gap-6 items-center p-6 bg-slate-50 rounded-[2rem] hover:bg-slate-100 transition-all">
                      <div className="bg-slate-950 text-white p-4 rounded-2xl text-center min-w-[80px]">
                         <p className="text-xs font-black uppercase tracking-widest">{event.date.split(' ')[1]}</p>
                         <p className="text-2xl font-black">{event.date.split(' ')[0]}</p>
                      </div>
                      <div className="flex-grow">
                         <h4 className="font-black text-slate-900 text-lg">{event.title}</h4>
                         <div className="flex items-center gap-3 mt-1 text-slate-500 text-xs font-bold uppercase tracking-widest">
                            <Clock className="w-4 h-4" /> {event.time}
                         </div>
                      </div>
                      <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase ${event.type === 'COURT' ? 'bg-red-100 text-red-600' : event.type === 'MEETING' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'}`}>
                         {event.type}
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      )}

      {/* --- REPORT MODAL --- */}
      {showReport && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
           <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 flex flex-col h-[90vh]">
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                 <h2 className="text-2xl font-black text-slate-950">{isAr ? 'التقرير الشهري الشامل' : 'Comprehensive Monthly Report'}</h2>
                 <button onClick={() => setShowReport(false)} className="p-3 bg-slate-50 rounded-full hover:bg-slate-200 transition-all"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-grow overflow-y-auto p-12 bg-slate-50/50">
                 <div className="bg-white p-16 shadow-lg mx-auto max-w-2xl border border-slate-100 min-h-[800px] relative">
                    <div className="flex justify-between items-start mb-12 border-b-4 border-slate-900 pb-8">
                       <div>
                          <h1 className="text-4xl font-black text-slate-900 uppercase">MONTHLY REPORT</h1>
                          <p className="text-slate-500 font-bold mt-2 uppercase tracking-[0.2em]">AL-MANSAH LEGAL HUB</p>
                       </div>
                       <div className="text-right">
                          <p className="font-bold text-slate-900">MAY 2024</p>
                          <p className="text-xs text-slate-400 mt-1 uppercase">Generated by System</p>
                       </div>
                    </div>
                    <div className="space-y-10">
                       <section>
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">Performance Summary</h3>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="bg-slate-50 p-4"><p className="text-xs text-slate-400 font-bold uppercase">Cases Closed</p><p className="text-2xl font-black text-slate-900">12</p></div>
                             <div className="bg-slate-50 p-4"><p className="text-xs text-slate-400 font-bold uppercase">Consultations</p><p className="text-2xl font-black text-slate-900">48</p></div>
                             <div className="bg-slate-50 p-4"><p className="text-xs text-slate-400 font-bold uppercase">Training Hours</p><p className="text-2xl font-black text-slate-900">15h</p></div>
                             <div className="bg-slate-50 p-4"><p className="text-xs text-slate-400 font-bold uppercase">Overall Rating</p><p className="text-2xl font-black text-slate-900">4.9</p></div>
                          </div>
                       </section>
                       <section>
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-2 mb-4">Academic Progress</h3>
                          <p className="text-sm text-slate-600 leading-relaxed">User has shown significant progress in International Arbitration modules. Recommended to proceed to Advanced Contract Drafting certification.</p>
                       </section>
                       <div className="mt-20 pt-8 border-t border-slate-200 text-center">
                          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Confidential Document • Authorized Personnel Only</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-white flex justify-end gap-4">
                 <button onClick={handlePrint} className="px-8 py-4 bg-slate-950 text-white rounded-xl font-black flex items-center gap-2 hover:bg-amber-600 transition-all"><Printer className="w-5 h-5" /> PRINT REPORT</button>
              </div>
           </div>
        </div>
      )}

      {/* --- CERTIFICATE MODAL (Reused logic) --- */}
      {showCert && selectedCertCourse && (
        <div className="fixed inset-0 z-[200] bg-slate-950/90 flex items-center justify-center p-4 overflow-y-auto">
           <div className="bg-white p-20 border-[20px] border-slate-950 w-full max-w-5xl shadow-2xl relative text-center animate-in zoom-in-95">
              <button onClick={() => setShowCert(false)} className="absolute top-10 right-10 text-slate-300 hover:text-slate-900"><X className="w-10 h-10" /></button>
              <Trophy className="w-20 h-20 text-amber-600 mx-auto mb-10" />
              <h1 className="text-7xl font-black border-b-8 border-amber-600 inline-block pb-6 mb-10">CERTIFICATE</h1>
              <p className="text-2xl text-slate-400 font-bold uppercase tracking-widest mb-4">This is to certify that</p>
              <p className="text-6xl font-black text-slate-950 mb-10 uppercase">{currentUser?.name}</p>
              <p className="text-2xl text-slate-400 font-bold uppercase mb-10">Has successfully completed</p>
              <h3 className="text-4xl font-black text-amber-600 uppercase mb-20">{isAr ? selectedCertCourse.title.ar : selectedCertCourse.title.en}</h3>
              <div className="flex justify-between items-end border-t border-slate-100 pt-10">
                 <div className="text-right"><p className="font-black text-xl">Cons. Abdulhamid Salem</p><p className="text-xs text-slate-400">Head of Academy</p></div>
                 <div className="opacity-20"><ShieldCheck className="w-24 h-24" /></div>
              </div>
              <div className="mt-10 flex justify-center">
                  <button onClick={handlePrint} className="flex items-center gap-2 px-8 py-3 bg-slate-100 hover:bg-slate-200 rounded-full font-bold text-slate-900 transition-all"><Printer className="w-5 h-5" /> Print Certificate</button>
              </div>
           </div>
        </div>
      )}

      {/* Helper Icons for Head of file if HeadphonesIcon is missing */}
      <div className="hidden"><HeadphonesIcon /></div>
    </div>
  );
};

// Simple Icon fallback
const HeadphonesIcon = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
);

export default Dashboard;