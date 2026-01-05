
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, User, Scale, Award, Cpu } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: lang === Language.AR ? 'الرئيسية' : 'Home', path: '/' },
    { name: lang === Language.AR ? 'الخدمات القانونية' : 'Legal Services', path: '/services' },
    { name: lang === Language.AR ? 'الأكاديمية' : 'Academy', path: '/academy' },
    { name: lang === Language.AR ? 'المكتبة الرقمية' : 'Library', path: '/library' },
    { name: lang === Language.AR ? 'استشارة فورية' : 'Consultation', path: '/consultation' },
  ];

  return (
    <header className="bg-slate-950 text-white sticky top-0 z-50 border-b border-amber-600/30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-600 to-amber-400 p-2.5 rounded-2xl rotate-3 shadow-xl group-hover:rotate-0 transition-transform duration-500">
                <Scale className="w-8 h-8 text-slate-950" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-lg">
                <Award className="w-3 h-3 text-amber-600" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-white uppercase flex items-center gap-2">
                المنصــة
                <span className="text-amber-500">.</span>
              </h1>
              <p className="text-[10px] text-amber-500/80 font-black uppercase tracking-[0.3em] leading-tight">Legal Academic Hub</p>
            </div>
          </Link>

          <nav className="hidden lg:flex space-x-10 items-center rtl:space-x-reverse">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-black tracking-widest transition-all hover:text-amber-500 relative group uppercase ${
                  location.pathname === item.path ? 'text-amber-500' : 'text-slate-300'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-2 left-0 w-0 h-1 bg-amber-500 rounded-full transition-all group-hover:w-full ${location.pathname === item.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <Link to="/admin" title="Developer Portal" className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:border-amber-500 transition-all text-slate-500 hover:text-amber-500">
               <Cpu className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setLang(lang === Language.AR ? Language.EN : Language.AR)}
              className="w-10 h-10 flex items-center justify-center border-2 border-slate-800 rounded-xl text-xs font-black text-slate-400 hover:border-amber-500 hover:text-white transition-all"
            >
              {lang === Language.AR ? 'EN' : 'AR'}
            </button>
            <Link to="/dashboard" className="bg-white text-slate-950 px-8 py-3 rounded-2xl text-sm font-black transition-all hover:bg-amber-500 transform hover:-translate-y-1 active:translate-y-0 shadow-xl">
              {lang === Language.AR ? 'بوابة المحترفين' : 'Pro Portal'}
            </Link>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-amber-500 p-2 bg-slate-900 rounded-xl">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-amber-600/10 py-10 px-6 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-black text-white hover:text-amber-500"
              >
                {item.name}
              </Link>
            ))}
            <Link to="/admin" onClick={() => setIsOpen(false)} className="text-amber-500 font-black text-xl flex items-center gap-2">
               <Cpu className="w-6 h-6" /> Developer Admin
            </Link>
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="w-full bg-amber-600 text-center text-slate-950 py-5 rounded-2xl font-black text-xl">
              {lang === Language.AR ? 'دخول المشتركين' : 'Member Login'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
