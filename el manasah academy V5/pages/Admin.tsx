import React, { useState, useEffect } from 'react';
import { 
  Settings, Database, BookOpen, Library as LibraryIcon, 
  Plus, Save, Trash2, Edit3, ChevronRight, Layout, 
  Cpu, Zap, ShieldAlert, Check, X, RefreshCcw, FileText, Gavel, 
  Globe, Search, Users, ShieldCheck, ArrowLeft, BarChart3, Activity, 
  Server, Shield, Clock, DownloadCloud, RotateCcw, AlertCircle,
  Smartphone, Mail, MessageSquare, Lock, Eye, EyeOff, UserPlus, 
  ShieldQuestion, UserCheck, UserX, UserCog, Filter, MoreHorizontal,
  KeyRound, ShieldEllipsis, UserCircle2, Award, SaveAll, ToggleLeft, ToggleRight,
  TrendingUp, TrendingDown, Terminal, Power, Siren, ImageIcon, DollarSign, Type,
  LogOut, Fingerprint
} from 'lucide-react';
import { Language, UserAccount, LibraryItem } from '../types';

const Admin: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  
  // --- SECURITY STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  // ----------------------

  const [activeTab, setActiveTab] = useState<'ACADEMY' | 'LIBRARY' | 'USERS' | 'SYSTEM'>('ACADEMY');
  const [systemTab, setSystemTab] = useState<'OVERVIEW' | 'SETTINGS' | 'LOGS'>('OVERVIEW');
  
  // Data States
  const [courses, setCourses] = useState<any[]>([]);
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [siteInfo, setSiteInfo] = useState({
    title: { ar: 'المنصــة للاحترافية القانونية', en: 'Al-Mansah Legal Hub' },
    hotline: '00965 67698581',
    whatsapp: '96567698581',
    email: 'info@al-mansah.com',
    maintenanceMode: false,
    aiModelActive: true,
    registrationOpen: true
  });

  // UI States
  const [isSaving, setIsSaving] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Content Management State (Academy & Library)
  const [contentModalOpen, setContentModalOpen] = useState(false);
  const [contentMode, setContentMode] = useState<'ADD' | 'EDIT'>('ADD');
  const [currentContent, setCurrentContent] = useState<any>({
      id: '',
      title: { ar: '', en: '' },
      description: { ar: '', en: '' }, 
      instructor: { ar: '', en: '' },
      price: '',
      image: '',
      category: ''
  });

  // Mock Logs
  const [systemLogs, setSystemLogs] = useState<string[]>([
      "[SYSTEM_INIT] Core services started successfully.",
      "[AUTH_SERVICE] Security protocol initiated.",
      "[DB_SYNC] Database backup completed at 04:00 UTC",
      "[TRAFFIC] High volume detected on Academy module."
  ]);

  useEffect(() => {
    // 1. Load Data
    const savedCourses = localStorage.getItem('al-mansah-courses');
    const savedLibrary = localStorage.getItem('al-mansah-library');
    const savedUsers = localStorage.getItem('al-mansah-users');
    const savedSite = localStorage.getItem('al-mansah-site-info');

    if (savedCourses) setCourses(JSON.parse(savedCourses));
    if (savedLibrary) setLibrary(JSON.parse(savedLibrary));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedSite) setSiteInfo(JSON.parse(savedSite));

    // 2. Check Session for Admin Access
    const session = localStorage.getItem('al-mansah-admin-session');
    if (session) {
        setIsAuthenticated(true);
    }
  }, []);

  // --- SECURITY HANDLERS ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Master Key (Manager)
    if (loginForm.username === 'manager' && loginForm.password === '123456') {
        setIsAuthenticated(true);
        localStorage.setItem('al-mansah-admin-session', 'active');
        setSystemLogs(prev => [`[LOGIN_SUCCESS] Master Manager accessed the system at ${new Date().toLocaleTimeString()}`, ...prev]);
        return;
    }

    // Check existing admins in user database
    const adminUser = users.find(u => 
        u.username === loginForm.username && 
        u.password === loginForm.password && 
        u.role === 'ADMIN'
    );

    if (adminUser) {
        setIsAuthenticated(true);
        localStorage.setItem('al-mansah-admin-session', 'active');
        setSystemLogs(prev => [`[LOGIN_SUCCESS] Admin ${adminUser.name} accessed the system.`, ...prev]);
    } else {
        setLoginError(isAr ? 'بيانات خاطئة أو ليس لديك صلاحية المدير' : 'Invalid credentials or restricted access');
        setSystemLogs(prev => [`[LOGIN_FAILED] Failed access attempt from IP 192.168.x.x`, ...prev]);
    }
  };

  const handleLogout = () => {
      setIsAuthenticated(false);
      localStorage.removeItem('al-mansah-admin-session');
      setLoginForm({ username: '', password: '' });
  };
  // -------------------------

  const saveToStorage = (updatedUsers?: UserAccount[], updatedCourses?: any[], updatedLibrary?: any[]) => {
    setIsSaving(true);
    if (updatedCourses) localStorage.setItem('al-mansah-courses', JSON.stringify(updatedCourses));
    if (updatedLibrary) localStorage.setItem('al-mansah-library', JSON.stringify(updatedLibrary));
    if (updatedUsers) localStorage.setItem('al-mansah-users', JSON.stringify(updatedUsers));
    
    // Always save current state if not passed
    if (!updatedCourses) localStorage.setItem('al-mansah-courses', JSON.stringify(courses));
    if (!updatedLibrary) localStorage.setItem('al-mansah-library', JSON.stringify(library));
    if (!updatedUsers) localStorage.setItem('al-mansah-users', JSON.stringify(users));

    localStorage.setItem('al-mansah-site-info', JSON.stringify(siteInfo));
    setTimeout(() => setIsSaving(false), 800);
  };

  // --- USER MANAGEMENT ---
  const deleteUser = (id: string) => {
    if (!confirm(isAr ? 'تأكيد الحذف النهائي لهذا المحترف؟' : 'Confirm permanent deletion of this professional?')) return;
    const updated = users.filter(u => u.id !== id);
    setUsers(updated);
    saveToStorage(updated, undefined, undefined);
  };

  const handleAddUser = () => {
    const newUser: UserAccount = { 
      id: Date.now().toString(), 
      username: `user_${Math.floor(1000 + Math.random() * 9000)}`, 
      password: '123', 
      name: isAr ? 'محترف جديد' : 'New Professional Member', 
      role: 'PRO', 
      idNumber: `AMS-${Math.floor(10000 + Math.random() * 90000)}` 
    };
    const updated = [newUser, ...users];
    setUsers(updated);
    saveToStorage(updated, undefined, undefined);
    setEditingUser(newUser);
  };

  const handleUpdateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    const updated = users.map(u => u.id === editingUser.id ? editingUser : u);
    setUsers(updated);
    saveToStorage(updated, undefined, undefined);
    setEditingUser(null);
  };

  // --- CONTENT MANAGEMENT (Academy & Library) ---
  const openAddContentModal = () => {
      setContentMode('ADD');
      setCurrentContent({
          id: Date.now().toString(),
          title: { ar: '', en: '' },
          description: { ar: '', en: '' },
          instructor: { ar: '', en: '' },
          price: '',
          image: '',
          category: 'General'
      });
      setContentModalOpen(true);
  };

  const openEditContentModal = (item: any) => {
      setContentMode('EDIT');
      const isCourse = activeTab === 'ACADEMY';
      setCurrentContent({
          id: item.id,
          title: item.title,
          description: isCourse ? (item.description || {ar:'', en:''}) : (item.summary || {ar:'', en:''}),
          instructor: isCourse ? item.instructor : item.author,
          price: item.price || '',
          image: item.image || '',
          category: item.category || '',
          fullContent: item.content 
      });
      setContentModalOpen(true);
  };

  const handleSaveContent = (e: React.FormEvent) => {
      e.preventDefault();
      
      const isCourse = activeTab === 'ACADEMY';
      let newItem: any;

      if (isCourse) {
          newItem = {
              id: currentContent.id,
              title: currentContent.title,
              instructor: currentContent.instructor,
              description: currentContent.description,
              price: currentContent.price,
              image: currentContent.image,
              duration: '10 Weeks',
              category: 'EG',
              hasDirectTraining: true,
              questions: [] 
          };
      } else {
          newItem = {
              id: currentContent.id,
              title: currentContent.title,
              summary: currentContent.description, 
              content: currentContent.fullContent || currentContent.description,
              author: currentContent.instructor, 
              date: new Date().toISOString().split('T')[0],
              category: 'Legislation',
              country: 'EG',
              image: currentContent.image
          };
      }

      if (contentMode === 'ADD') {
          if (isCourse) {
              const updated = [newItem, ...courses];
              setCourses(updated);
              saveToStorage(undefined, updated, undefined);
          } else {
              const updated = [newItem, ...library];
              setLibrary(updated);
              saveToStorage(undefined, undefined, updated);
          }
      } else {
          if (isCourse) {
              const updated = courses.map(c => c.id === newItem.id ? { ...c, ...newItem } : c);
              setCourses(updated);
              saveToStorage(undefined, updated, undefined);
          } else {
              const updated = library.map(l => l.id === newItem.id ? { ...l, ...newItem } : l);
              setLibrary(updated);
              saveToStorage(undefined, undefined, updated);
          }
      }
      setContentModalOpen(false);
  };

  const handleDeleteContent = (id: string) => {
      if (!confirm(isAr ? 'هل أنت متأكد من الحذف؟' : 'Are you sure you want to delete?')) return;
      
      if (activeTab === 'ACADEMY') {
          const updated = courses.filter(c => c.id !== id);
          setCourses(updated);
          saveToStorage(undefined, updated, undefined);
      } else {
          const updated = library.filter(l => l.id !== id);
          setLibrary(updated);
          saveToStorage(undefined, undefined, updated);
      }
  };


  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.idNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- RENDER LOGIN GATE IF NOT AUTHENTICATED ---
  if (!isAuthenticated) {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative z-10 animate-in zoom-in-95">
                <div className="text-center space-y-6 mb-10">
                    <div className="w-24 h-24 bg-slate-950 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-slate-800">
                        <Fingerprint className="w-12 h-12 text-red-500 animate-pulse" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white uppercase tracking-tighter">{isAr ? 'نظام التحكم المقيد' : 'RESTRICTED SYSTEM'}</h1>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mt-2">{isAr ? 'خاص بالمديرين فقط' : 'AUTHORIZED MANAGERS ONLY'}</p>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-6" autoComplete="off">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase px-4">{isAr ? 'معرف المدير' : 'MANAGER ID'}</label>
                        <div className="relative">
                            <input 
                                type="text" 
                                value={loginForm.username} 
                                onChange={e => setLoginForm({...loginForm, username: e.target.value})} 
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 pl-12 text-white font-bold outline-none focus:border-red-600 transition-all"
                                placeholder=""
                                autoComplete="off"
                            />
                            <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase px-4">{isAr ? 'رمز المرور' : 'ACCESS KEY'}</label>
                        <div className="relative">
                            <input 
                                type="password" 
                                value={loginForm.password} 
                                onChange={e => setLoginForm({...loginForm, password: e.target.value})} 
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 pl-12 text-white font-bold outline-none focus:border-red-600 transition-all"
                                placeholder=""
                                autoComplete="new-password"
                            />
                            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                        </div>
                    </div>

                    {loginError && (
                        <div className="flex items-center gap-2 bg-red-950/30 text-red-500 p-4 rounded-xl text-xs font-black">
                            <ShieldAlert className="w-4 h-4 shrink-0" />
                            {loginError}
                        </div>
                    )}

                    <button type="submit" className="w-full py-5 bg-white text-slate-950 rounded-2xl font-black text-lg hover:bg-red-600 hover:text-white transition-all shadow-xl flex items-center justify-center gap-3 mt-4 group">
                        {isAr ? 'فك التشفير والدخول' : 'DECRYPT & ACCESS'}
                        <ArrowLeft className={`w-5 h-5 transition-transform group-hover:-translate-x-1 ${isAr ? '' : 'rotate-180 group-hover:translate-x-1'}`} />
                    </button>
                </form>
                
                <div className="mt-8 text-center">
                    <p className="text-[9px] text-slate-600 font-mono uppercase">System ID: AMS-SYS-CORE-V2.1</p>
                </div>
            </div>
        </div>
    );
  }

  // --- MAIN ADMIN DASHBOARD ---
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Main Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div className="flex items-center gap-6">
            <div className="p-5 bg-amber-600 rounded-[2rem] shadow-2xl rotate-3 flex items-center justify-center">
              <Cpu className="w-8 h-8 text-slate-950" />
            </div>
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter">{isAr ? 'منظومة التحكم المتكاملة' : 'Integrated System Hub'}</h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.4em]">Administrative Level 10 Active</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={handleLogout} className="group flex items-center gap-3 px-6 py-5 rounded-3xl font-bold text-sm bg-slate-900 text-red-500 hover:bg-red-600 hover:text-white transition-all border border-slate-800">
                 <LogOut className="w-5 h-5" /> {isAr ? 'خروج آمن' : 'SECURE LOGOUT'}
            </button>
            <button onClick={() => saveToStorage()} className={`group flex items-center gap-4 px-10 py-5 rounded-3xl font-black text-lg transition-all shadow-2xl ${isSaving ? 'bg-green-600 scale-95' : 'bg-white text-slate-950 hover:bg-amber-600 hover:text-white'}`}>
                 {isSaving ? <RefreshCcw className="w-6 h-6 animate-spin" /> : <SaveAll className="w-6 h-6" />}
                 {isSaving ? 'SYNCING...' : 'APPLY SYSTEM SYNC'}
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-3">
            {[
              { id: 'ACADEMY', label: isAr ? 'الأكاديمية' : 'Academy', icon: <BookOpen /> },
              { id: 'LIBRARY', label: isAr ? 'المكتبة' : 'Library', icon: <LibraryIcon /> },
              { id: 'USERS', label: isAr ? 'شؤون المحترفين' : 'Pros Affairs', icon: <Users /> },
              { id: 'SYSTEM', label: isAr ? 'محرك النظام' : 'System Engine', icon: <Settings /> },
            ].map(tab => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id as any); setEditingUser(null); }} className={`w-full flex items-center gap-5 px-8 py-6 rounded-[2rem] font-black text-sm transition-all border-2 ${activeTab === tab.id ? 'bg-slate-900 border-amber-600 text-amber-500 shadow-2xl translate-x-2' : 'bg-transparent border-slate-900 text-slate-500 hover:border-slate-800'}`}>
                <span className="w-6 h-6">{tab.icon}</span> {tab.label}
              </button>
            ))}
          </aside>

          {/* Main Workspace */}
          <main className="lg:col-span-3">
            
            {activeTab === 'USERS' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5">
                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                     { label: isAr ? 'إجمالي الأعضاء' : 'Total Members', value: users.length, icon: <Users />, color: 'text-amber-500', sub: 'Verified across system' },
                     { label: isAr ? 'إدارة النظام' : 'Admins', value: users.filter(u => u.role === 'ADMIN').length, icon: <ShieldCheck />, color: 'text-red-500', sub: 'High Privileges' },
                     { label: isAr ? 'تراخيص نشطة' : 'Active Pros', value: users.filter(u => u.role === 'PRO').length, icon: <Award className="w-5 h-5"/>, color: 'text-green-500', sub: 'Verified Experts' }
                   ].map((stat, i) => (
                     <div key={i} className="bg-slate-900/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800 flex flex-col justify-between h-40">
                        <div className="flex justify-between items-center text-slate-500">
                          <p className="text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                          <span className={stat.color}>{stat.icon}</span>
                        </div>
                        <div><p className="text-3xl font-black">{stat.value}</p><p className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-widest">{stat.sub}</p></div>
                     </div>
                   ))}
                </div>

                {/* Practical Controls */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-900 p-8 rounded-[3rem] border border-slate-800 shadow-xl">
                   <div className="relative w-full md:w-96">
                      <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={isAr ? 'بحث عن محترف بالاسم أو الرقم...' : 'Search by name or ID...'} 
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pr-14 pl-6 text-sm outline-none focus:border-amber-600 transition-all font-bold" 
                      />
                   </div>
                   <button onClick={handleAddUser} className="w-full md:w-auto bg-amber-600 text-slate-950 px-10 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-amber-50 shadow-lg active:scale-95 transition-all">
                      <UserPlus className="w-5 h-5" /> {isAr ? 'إدراج محترف جديد' : 'ENROLL NEW PRO'}
                   </button>
                </div>

                {/* Data Grid */}
                <div className="space-y-4">
                   {filteredUsers.map((user) => (
                     <div key={user.id} className="bg-slate-900/60 border-2 border-slate-900 rounded-[2.5rem] p-6 flex flex-col lg:flex-row items-center justify-between gap-8 group hover:border-amber-600/30 hover:bg-slate-900 transition-all">
                        {/* Member Info */}
                        <div className="flex items-center gap-6 w-full lg:w-1/3">
                           <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-amber-500 font-black text-xl shadow-inner border border-slate-700 shrink-0 uppercase">
                              {user.name[0]}
                           </div>
                           <div className="truncate">
                              <h4 className="text-lg font-black text-white truncate">{user.name}</h4>
                              <div className="flex items-center gap-3 mt-1">
                                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{user.idNumber}</span>
                                 <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                 <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${user.role === 'ADMIN' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>{user.role}</span>
                              </div>
                           </div>
                        </div>

                        {/* Practical Data Columns */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full lg:w-1/2 border-y lg:border-y-0 lg:border-x border-slate-800 py-6 lg:py-0 lg:px-8">
                           <div>
                              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{isAr ? 'اسم الدخول' : 'Username'}</p>
                              <p className="text-sm font-bold text-slate-300">{user.username}</p>
                           </div>
                           <div className="hidden md:block">
                              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{isAr ? 'كلمة المرور' : 'Password'}</p>
                              <p className="text-sm font-bold text-slate-600 tracking-[0.2em]">••••••••</p>
                           </div>
                           <div>
                              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{isAr ? 'حالة الأمن' : 'Security'}</p>
                              <div className="flex items-center gap-2">
                                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                 <span className="text-[10px] font-bold text-green-500 uppercase">{isAr ? 'مؤمن' : 'Secured'}</span>
                              </div>
                           </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
                           <button onClick={() => setEditingUser(user)} title={isAr ? "تعديل البيانات" : "Edit Details"} className="p-4 bg-slate-800 text-slate-400 rounded-xl hover:bg-amber-600 hover:text-slate-950 transition-all shadow-md"><UserCog className="w-5 h-5" /></button>
                           <button onClick={() => deleteUser(user.id)} title={isAr ? "حذف الحساب" : "Purge Member"} className="p-4 bg-red-600/10 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-md"><Trash2 className="w-5 h-5" /></button>
                        </div>
                     </div>
                   ))}
                   
                   {filteredUsers.length === 0 && (
                     <div className="bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-[3rem] p-20 text-center space-y-4">
                        <Users className="w-12 h-12 text-slate-700 mx-auto" />
                        <p className="text-slate-500 font-bold">{isAr ? 'لم يتم العثور على نتائج للبحث' : 'No search results found'}</p>
                        <button onClick={() => setSearchQuery('')} className="text-amber-500 font-black text-xs uppercase underline tracking-widest">{isAr ? 'إعادة تعيين البحث' : 'Clear Search'}</button>
                     </div>
                   )}
                </div>
              </div>
            )}

            {/* SYSTEM TAB - ENHANCED */}
            {activeTab === 'SYSTEM' && (
                <div className="space-y-8 animate-in fade-in">
                    <div className="flex gap-4 border-b border-slate-800 pb-4 overflow-x-auto">
                        {['OVERVIEW', 'SETTINGS', 'LOGS'].map(sub => (
                            <button key={sub} onClick={() => setSystemTab(sub as any)} className={`px-6 py-2 rounded-full font-black text-xs transition-all ${systemTab === sub ? 'bg-amber-600 text-slate-950' : 'bg-slate-900 text-slate-500'}`}>{sub}</button>
                        ))}
                    </div>

                    {systemTab === 'OVERVIEW' && (
                        <div className="grid grid-cols-1 gap-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800">
                                    <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-amber-500" /> {isAr ? 'حركة المرور' : 'Traffic Stats'}</h3>
                                    <div className="flex items-end gap-2 h-40">
                                        {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                                            <div key={i} className="flex-grow bg-slate-800 rounded-t-lg hover:bg-amber-600 transition-colors relative group" style={{height: `${h}%`}}>
                                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-slate-950 text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{h*10}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold text-slate-500 mt-4 uppercase tracking-widest">
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                                    </div>
                                </div>
                                <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800">
                                    <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2"><Activity className="w-5 h-5 text-green-500" /> {isAr ? 'إيرادات الاشتراكات' : 'Revenue'}</h3>
                                    <div className="flex items-center justify-between mb-8">
                                        <div><p className="text-4xl font-black text-white">24.5K</p><p className="text-xs text-slate-500 font-bold">KWD / Month</p></div>
                                        <div className="bg-green-500/10 text-green-500 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2"><TrendingUp className="w-4 h-4" /> +12.5%</div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden"><div className="h-full w-[70%] bg-green-500"></div></div>
                                        <div className="flex justify-between text-xs font-bold text-slate-500"><span>Target</span><span>70% Achieved</span></div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { label: isAr ? 'كفاءة السيرفر' : 'Server Efficiency', value: '99.8%', icon: <Server />, color: 'text-green-500', sub: 'Status: Healthy' },
                                    { label: isAr ? 'استهلاك البيانات' : 'DB I/O', value: '2.4 GB', icon: <Database />, color: 'text-amber-500', sub: 'Quota: 10GB' },
                                    { label: isAr ? 'تشفير الجلسات' : 'SSL sessions', value: 'AES-256', icon: <ShieldCheck />, color: 'text-blue-500', sub: 'End-to-End' }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                                        <div className="flex justify-between items-center text-slate-500 mb-4">
                                            <p className="text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                                            <span className={stat.color}>{stat.icon}</span>
                                        </div>
                                        <div><p className="text-3xl font-black">{stat.value}</p><p className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-widest">{stat.sub}</p></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {systemTab === 'SETTINGS' && (
                        <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-xl space-y-10">
                            <h3 className="text-2xl font-black text-white flex items-center gap-3"><Settings className="w-6 h-6 text-slate-500" /> {isAr ? 'التحكم الإداري' : 'Admin Control'}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-xs font-black text-slate-500 uppercase block">{isAr ? 'اسم الموقع' : 'Site Name'}</label>
                                    <input value={isAr ? siteInfo.title.ar : siteInfo.title.en} onChange={(e) => setSiteInfo({...siteInfo, title: {...siteInfo.title, [isAr ? 'ar' : 'en']: e.target.value}})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-bold" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-xs font-black text-slate-500 uppercase block">{isAr ? 'رقم الطوارئ' : 'Hotline'}</label>
                                    <input value={siteInfo.hotline} onChange={(e) => setSiteInfo({...siteInfo, hotline: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-bold" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-800">
                                {[
                                    { id: 'maintenance', label: isAr ? 'وضع الصيانة الطارئ' : 'Emergency Maintenance', val: siteInfo.maintenanceMode, alert: true },
                                    { id: 'ai', label: isAr ? 'نموذج الذكاء الاصطناعي' : 'AI Model (Gemini)', val: siteInfo.aiModelActive },
                                    { id: 'reg', label: isAr ? 'تسجيل الأعضاء الجدد' : 'New Registration', val: siteInfo.registrationOpen },
                                ].map((ctrl) => (
                                    <div key={ctrl.id} className={`bg-slate-950 border ${ctrl.alert && ctrl.val ? 'border-red-600' : 'border-slate-800'} p-6 rounded-3xl flex items-center justify-between`}>
                                        <div className="flex items-center gap-3">
                                            {ctrl.alert && <Siren className={`w-5 h-5 ${ctrl.val ? 'text-red-500 animate-pulse' : 'text-slate-600'}`} />}
                                            <span className={`font-bold ${ctrl.alert && ctrl.val ? 'text-red-500' : 'text-slate-300'}`}>{ctrl.label}</span>
                                        </div>
                                        <button 
                                            onClick={() => setSiteInfo(prev => ({...prev, [ctrl.id === 'maintenance' ? 'maintenanceMode' : ctrl.id === 'ai' ? 'aiModelActive' : 'registrationOpen']: !ctrl.val}))}
                                            className={`w-14 h-8 rounded-full p-1 transition-all ${ctrl.val ? (ctrl.alert ? 'bg-red-600' : 'bg-amber-600') : 'bg-slate-800'}`}
                                        >
                                            <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${ctrl.val ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {systemTab === 'LOGS' && (
                        <div className="bg-black rounded-[2rem] p-8 font-mono text-xs text-green-500 border border-slate-800 h-[500px] overflow-y-auto relative">
                            <div className="absolute top-4 right-4 flex gap-2">
                                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                            </div>
                            <div className="space-y-2">
                                {systemLogs.map((log, i) => (
                                    <div key={i} className="flex gap-4">
                                        <span className="text-slate-600">{new Date().toLocaleTimeString()}</span>
                                        <span>{log}</span>
                                    </div>
                                ))}
                                <div className="animate-pulse">_</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* CMS TAB (ACADEMY & LIBRARY) */}
            {activeTab !== 'USERS' && activeTab !== 'SYSTEM' && (
                  <div className="space-y-10 animate-in fade-in">
                    <div className="flex justify-between items-center bg-slate-900 p-10 rounded-[3.5rem] border border-slate-800 shadow-xl">
                       <div><h2 className="text-2xl font-black text-amber-500 uppercase">{activeTab} CMS</h2><p className="text-slate-500 text-[10px] font-bold mt-1 uppercase tracking-widest">Active Resource Management</p></div>
                       <button onClick={openAddContentModal} className="bg-amber-600 text-slate-950 px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-amber-500 shadow-xl transition-all"><Plus className="w-5 h-5" /> {isAr ? 'إضافة جديد' : 'NEW ENTRY'}</button>
                    </div>
                    <div className="grid gap-6">
                       {(activeTab === 'ACADEMY' ? courses : library).map((item: any) => (
                         <div key={item.id} className="bg-slate-900/50 border-2 border-slate-900 rounded-[3rem] p-8 flex flex-col md:flex-row justify-between items-center gap-8 group hover:border-amber-600/30 transition-all">
                            <div className="flex items-center gap-6">
                               <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center font-black text-amber-500 shadow-xl border border-slate-700 overflow-hidden shrink-0">
                                   {item.image ? <img src={item.image} className="w-full h-full object-cover" alt=""/> : (item.title?.ar?.[0] || 'T')}
                               </div>
                               <div><h3 className="text-xl font-black text-white">{isAr ? item.title?.ar : item.title?.en}</h3><p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">ID: {item.id}</p></div>
                            </div>
                            <div className="flex gap-4">
                               <button onClick={() => handleDeleteContent(item.id)} className="p-4 bg-red-600/10 text-red-500 rounded-2xl hover:bg-red-600 hover:text-white transition-all"><Trash2 className="w-5 h-5" /></button>
                               <button onClick={() => openEditContentModal(item)} className="px-8 py-4 bg-slate-800 text-slate-400 rounded-2xl font-black text-xs hover:bg-amber-600 hover:text-slate-950 transition-all">EDIT</button>
                            </div>
                         </div>
                       ))}
                       {(activeTab === 'ACADEMY' ? courses : library).length === 0 && (
                          <div className="text-center py-20 text-slate-600 font-bold">No Items Found.</div>
                       )}
                    </div>
                  </div>
            )}
          </main>
        </div>
      </div>

      {/* --- CONTENT ADD/EDIT MODAL (Academy & Library) --- */}
      {contentModalOpen && (
          <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
             <div className="bg-slate-900 w-full max-w-3xl rounded-[3.5rem] border-2 border-amber-600/30 shadow-2xl relative overflow-hidden animate-in zoom-in-95">
                <button onClick={() => setContentModalOpen(false)} className="absolute top-8 right-8 p-4 bg-slate-950 rounded-2xl hover:bg-red-600 hover:text-white transition-all"><X className="w-6 h-6" /></button>
                <form onSubmit={handleSaveContent} className="p-12 space-y-8">
                   <div className="flex items-center gap-4 mb-4">
                        <div className="p-4 bg-amber-600 rounded-2xl text-slate-950"><Edit3 className="w-6 h-6"/></div>
                        <div>
                            <h2 className="text-3xl font-black text-white">{contentMode === 'ADD' ? (isAr ? 'إضافة محتوى جديد' : 'Add New Content') : (isAr ? 'تعديل المحتوى' : 'Edit Content')}</h2>
                            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">{activeTab === 'ACADEMY' ? 'Course Details' : 'Library Article'}</p>
                        </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {/* Arabic Fields */}
                       <div className="space-y-4 p-6 bg-slate-950/50 rounded-3xl border border-slate-800/50">
                           <h4 className="text-amber-600 font-black text-xs uppercase tracking-widest mb-2">Arabic Content</h4>
                           <input value={currentContent.title.ar} onChange={e => setCurrentContent({...currentContent, title: {...currentContent.title, ar: e.target.value}})} placeholder="العنوان (Arabic Title)" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold text-right" required />
                           <textarea value={currentContent.description.ar} onChange={e => setCurrentContent({...currentContent, description: {...currentContent.description, ar: e.target.value}})} placeholder={activeTab === 'ACADEMY' ? "وصف الدورة (Arabic Desc)" : "ملخص المقال (Arabic Summary)"} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold h-32 text-right resize-none" />
                           <input value={currentContent.instructor.ar} onChange={e => setCurrentContent({...currentContent, instructor: {...currentContent.instructor, ar: e.target.value}})} placeholder={activeTab === 'ACADEMY' ? "اسم المدرب (Instructor Name)" : "اسم المؤلف (Author Name)"} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold text-right" required />
                       </div>

                       {/* English Fields */}
                       <div className="space-y-4 p-6 bg-slate-950/50 rounded-3xl border border-slate-800/50">
                           <h4 className="text-amber-600 font-black text-xs uppercase tracking-widest mb-2">English Content</h4>
                           <input value={currentContent.title.en} onChange={e => setCurrentContent({...currentContent, title: {...currentContent.title, en: e.target.value}})} placeholder="English Title" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold" required />
                           <textarea value={currentContent.description.en} onChange={e => setCurrentContent({...currentContent, description: {...currentContent.description, en: e.target.value}})} placeholder={activeTab === 'ACADEMY' ? "English Description" : "English Summary"} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold h-32 resize-none" />
                           <input value={currentContent.instructor.en} onChange={e => setCurrentContent({...currentContent, instructor: {...currentContent.instructor, en: e.target.value}})} placeholder={activeTab === 'ACADEMY' ? "Instructor Name" : "Author Name"} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold" required />
                       </div>
                   </div>

                   {/* Common Meta Fields */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                           <label className="text-xs font-black text-slate-500 uppercase px-2">Image URL</label>
                           <div className="relative">
                               <input value={currentContent.image} onChange={e => setCurrentContent({...currentContent, image: e.target.value})} placeholder="https://..." className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 pl-12 outline-none focus:border-amber-600 font-bold" />
                               <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                           </div>
                       </div>
                       
                       {activeTab === 'ACADEMY' && (
                           <div className="space-y-2">
                               <label className="text-xs font-black text-slate-500 uppercase px-2">Price (EGP)</label>
                               <div className="relative">
                                   <input type="number" value={currentContent.price} onChange={e => setCurrentContent({...currentContent, price: e.target.value})} placeholder="3500" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 pl-12 outline-none focus:border-amber-600 font-bold" />
                                   <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                               </div>
                           </div>
                       )}

                       {activeTab === 'LIBRARY' && (
                           <div className="space-y-2">
                               <label className="text-xs font-black text-slate-500 uppercase px-2">Category</label>
                               <select value={currentContent.category} onChange={e => setCurrentContent({...currentContent, category: e.target.value})} className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 outline-none focus:border-amber-600 font-bold appearance-none">
                                   <option value="Legislation">Legislation</option>
                                   <option value="Labor">Labor Law</option>
                                   <option value="Corporate">Corporate</option>
                                   <option value="Criminal">Criminal</option>
                                   <option value="Investment">Investment</option>
                               </select>
                           </div>
                       )}
                   </div>

                   <button type="submit" className="w-full py-6 bg-amber-600 text-slate-950 rounded-3xl font-black text-xl hover:bg-white transition-all shadow-xl">
                       {contentMode === 'ADD' ? (isAr ? 'إضافة للنظام' : 'Add to System') : (isAr ? 'حفظ التعديلات' : 'Save Changes')}
                   </button>
                </form>
             </div>
          </div>
      )}

      {/* --- User Edit Modal (Overlay) --- */}
      {editingUser && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
           <div className="bg-slate-900 w-full max-w-2xl rounded-[3.5rem] border-2 border-amber-600/30 shadow-2xl relative overflow-hidden animate-in zoom-in-95">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-600 to-transparent"></div>
              <button onClick={() => setEditingUser(null)} className="absolute top-8 right-8 p-4 bg-slate-950 rounded-2xl hover:bg-red-600 hover:text-white transition-all">
                 <X className="w-6 h-6" />
              </button>
              
              <form onSubmit={handleUpdateUser} className="p-12 md:p-16 space-y-10">
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-amber-600 rounded-[1.5rem] flex items-center justify-center text-slate-950 shadow-2xl">
                       <UserCog className="w-10 h-10" />
                    </div>
                    <div>
                       <h2 className="text-3xl font-black tracking-tighter uppercase">{isAr ? 'تعديل بيانات المحترف' : 'Modifying Pro Record'}</h2>
                       <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-1">ID: {editingUser.idNumber}</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-500 px-4">{isAr ? 'الاسم الكامل' : 'Full Professional Name'}</label>
                       <input type="text" value={editingUser.name} onChange={(e) => setEditingUser({...editingUser, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 outline-none focus:border-amber-600 font-bold transition-all" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-500 px-4">{isAr ? 'رتبة العضوية' : 'Membership Role'}</label>
                       <select value={editingUser.role} onChange={(e) => setEditingUser({...editingUser, role: e.target.value as any})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 outline-none focus:border-amber-600 font-black uppercase text-xs appearance-none cursor-pointer">
                          <option value="PRO">PRO MEMBER</option>
                          <option value="STUDENT">STUDENT</option>
                          <option value="ADMIN">ADMINISTRATOR</option>
                       </select>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-500 px-4">{isAr ? 'اسم المستخدم' : 'Username'}</label>
                       <input type="text" value={editingUser.username} onChange={(e) => setEditingUser({...editingUser, username: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 outline-none focus:border-amber-600 font-bold transition-all" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black uppercase text-slate-500 px-4">{isAr ? 'كلمة المرور' : 'Secure Password'}</label>
                       <div className="relative">
                          <input type="text" value={editingUser.password} onChange={(e) => setEditingUser({...editingUser, password: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 outline-none focus:border-amber-600 font-bold transition-all" />
                          <KeyRound className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                       </div>
                    </div>
                 </div>

                 <div className="pt-10 flex gap-4">
                    <button type="submit" className="flex-grow py-6 bg-white text-slate-950 rounded-3xl font-black text-xl hover:bg-amber-600 transition-all shadow-2xl flex items-center justify-center gap-4">
                       <Save className="w-6 h-6" /> {isAr ? 'حفظ التغييرات' : 'COMMIT UPDATE'}
                    </button>
                    <button type="button" onClick={() => setEditingUser(null)} className="px-10 py-6 bg-slate-800 text-slate-400 rounded-3xl font-black text-lg hover:bg-slate-700 transition-all">
                       {isAr ? 'إلغاء' : 'CANCEL'}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

    </div>
  );
};

export default Admin;