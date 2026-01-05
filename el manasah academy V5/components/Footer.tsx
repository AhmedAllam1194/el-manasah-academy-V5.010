
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Award } from 'lucide-react';
import { Language } from '../types';

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;

  return (
    <footer className="bg-slate-950 text-slate-400 pt-32 pb-16 border-t border-amber-600/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24 text-right">
          {/* Brand & Description */}
          <div className="space-y-10">
            <div className="flex items-center gap-5">
              <div className="bg-amber-600 p-3 rounded-2xl shadow-2xl">
                <Award className="w-8 h-8 text-slate-950" />
              </div>
              <h1 className="text-4xl font-black text-white uppercase tracking-tighter">المنصة</h1>
            </div>
            <p className="text-sm font-bold text-slate-500 leading-relaxed">
              {isAr 
                ? 'البيت المهني للاحترافية القانونية والتدريب المعتمد في مصر والكويت. نلتزم بالتميز والنزاهة.'
                : 'The professional home for legal excellence and certified training in Egypt and Kuwait.'}
            </p>
            <div className="flex gap-8">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <button key={i} className="text-slate-600 hover:text-amber-500 transition-all transform hover:-translate-y-2"><Icon className="w-7 h-7" /></button>
              ))}
            </div>
          </div>

          {/* Regional Hubs */}
          <div>
            <h4 className="text-white font-black mb-12 text-xs uppercase tracking-[0.3em]">{isAr ? 'مراكزنا الإقليمية' : 'Regional Hubs'}</h4>
            <ul className="space-y-8">
              <li className="flex gap-5">
                 <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10"><MapPin className="w-6 h-6 text-amber-500" /></div>
                 <div>
                    <p className="text-white font-black">{isAr ? 'جمهورية مصر العربية' : 'Egypt'}</p>
                    <p className="text-sm font-bold text-slate-500">{isAr ? 'القاهرة - التجمع الخامس' : 'Cairo - 5th Settlement'}</p>
                 </div>
              </li>
              <li className="flex gap-5">
                 <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10"><MapPin className="w-6 h-6 text-amber-500" /></div>
                 <div>
                    <p className="text-white font-black">{isAr ? 'دولة الكويت' : 'Kuwait'}</p>
                    <p className="text-sm font-bold text-slate-500">{isAr ? 'مدينة الكويت - المرقاب' : 'Kuwait City - Mirqab'}</p>
                 </div>
              </li>
            </ul>
          </div>

          {/* Academy & Training */}
          <div>
            <h4 className="text-white font-black mb-12 text-xs uppercase tracking-[0.3em]">{isAr ? 'الأكاديمية والتدريب' : 'Academy & Training'}</h4>
            <ul className="space-y-6 text-sm font-black uppercase tracking-widest">
              <li><a href="#" className="hover:text-amber-500 transition-colors">{isAr ? 'دبلوم القانون الكويتي' : 'Kuwaiti Law Diploma'}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{isAr ? 'صياغة العقود الدولية' : 'Intl Contract Drafting'}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{isAr ? 'التحكيم التجاري المصري' : 'Egyptian Arbitration'}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{isAr ? 'اختبارات الاعتماد' : 'Certification Exams'}</a></li>
            </ul>
          </div>

          {/* Contact - Redesigned to match Hubs style without Frame */}
          <div>
            <h4 className="text-white font-black mb-12 text-xs uppercase tracking-[0.3em]">{isAr ? 'تواصل احترافي' : 'Professional Contact'}</h4>
            <ul className="space-y-8">
              <li className="flex gap-5">
                 <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10"><Phone className="w-6 h-6 text-amber-500" /></div>
                 <div>
                    <p className="text-white font-black">{isAr ? 'الخط الساخن' : 'Hotline'}</p>
                    <p className="text-sm font-bold text-slate-500 ltr" dir="ltr">00965 67698581</p>
                 </div>
              </li>
              <li className="flex gap-5">
                 <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10"><Mail className="w-6 h-6 text-amber-500" /></div>
                 <div>
                    <p className="text-white font-black">{isAr ? 'البريد الرسمي' : 'Official Email'}</p>
                    <p className="text-sm font-bold text-slate-500 break-all">info@al-mansah.com</p>
                 </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-10">
          <p className="text-xs font-black text-slate-600 uppercase tracking-[0.4em]">© {new Date().getFullYear()} AL-MANSAH LEGAL HUB. EST. 2024</p>
          <div className="flex gap-12 text-[10px] font-black text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500 transition-all">{isAr ? 'الخصوصية' : 'Privacy'}</a>
            <a href="#" className="hover:text-amber-500 transition-all">{isAr ? 'الشروط' : 'Terms'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
