
import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ChevronRight, Gavel, BookOpen, MessageSquare, ShieldCheck, Landmark } from 'lucide-react';
import { Language } from '../types';

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/90 to-slate-950 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="The Scales of Justice"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 text-right">
          <div className="max-w-4xl space-y-10">
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-amber-600/10 border border-amber-600/30 backdrop-blur-md">
              <Scale className="w-5 h-5 text-amber-500" />
              <span className="text-amber-500 text-sm font-black uppercase tracking-[0.4em]">
                {isAr ? 'المنصة الإقليمية للاحترافية القانونية' : 'Regional Platform for Legal Professionalism'}
              </span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-8xl md:text-[14rem] font-black text-white leading-[0.8] tracking-tighter">
                {isAr ? 'المنصــة' : 'Al-Mansah'}
              </h1>
              <p className="text-xl md:text-3xl font-light text-amber-500/80 tracking-[0.3em] uppercase max-w-2xl font-serif italic">
                {isAr ? 'للاحترافية القانونية الرقمية' : 'Digital Legal Professionalism'}
              </p>
            </div>

            <p className="text-2xl md:text-3xl text-slate-300 max-w-2xl leading-relaxed font-light italic">
              {isAr 
                ? 'خبرات قانونية وأكاديمية متكاملة تجمع نخبة من المستشارين والخبراء بين القاهرة والكويت، لتقديم حلول تشريعية وتدريبية بمعايير دولية.'
                : 'Integrated legal and academic expertise bringing together elite consultants and experts between Cairo and Kuwait.'}
            </p>

            <div className="pt-12 flex flex-wrap gap-8">
              <Link
                to="/services"
                className="bg-amber-600 hover:bg-amber-500 text-slate-950 px-12 py-6 rounded-3xl text-2xl font-black transition-all flex items-center gap-4 shadow-2xl group transform hover:-translate-y-1"
              >
                {isAr ? 'طلب استشارة' : 'Direct Consultation'}
                <ChevronRight className={`w-8 h-8 group-hover:translate-x-2 transition-transform ${isAr ? 'rotate-180 group-hover:-translate-x-2' : ''}`} />
              </Link>
              <Link
                to="/academy"
                className="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white border border-white/20 px-12 py-6 rounded-3xl text-2xl font-black transition-all hover:border-amber-500/50"
              >
                {isAr ? 'الأكاديمية القانونية' : 'Legal Academy'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Consultant Focus */}
      <section className="py-32 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="space-y-10">
                <div className="w-20 h-20 bg-amber-600 rounded-3xl flex items-center justify-center shadow-2xl rotate-3">
                   <Gavel className="w-10 h-10 text-slate-950" />
                </div>
                <h2 className="text-5xl md:text-7xl font-black text-slate-950 leading-tight">
                   {isAr ? 'خبرات مؤسسية' : 'Institutional Expertise'}
                   <span className="block text-amber-600 mt-2">{isAr ? 'بكوادر إقليمية' : 'With Regional Talent'}</span>
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed font-medium">
                   {isAr 
                     ? 'تضم المنصة نخبة من المستشارين والمدربين المعتمدين، يقودون فرقنا القانونية لتقديم حلول تشريعية استباقية وتدريب مهني عالي المستوى يواكب المتغيرات القانونية في المنطقة.'
                     : 'The platform features a team of elite consultants and certified trainers.'}
                </p>
                <div className="flex gap-12 border-t border-slate-200 pt-10">
                   <div>
                      <p className="text-4xl font-black text-slate-950 mb-1">25+</p>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{isAr ? 'خبير ومستشار' : 'Experts & Consultants'}</p>
                   </div>
                   <div>
                      <p className="text-4xl font-black text-slate-950 mb-1">500+</p>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{isAr ? 'خريج أكاديمي' : 'Academy Alumni'}</p>
                   </div>
                   <div>
                      <p className="text-4xl font-black text-slate-950 mb-1">1000+</p>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{isAr ? 'قضية ناجحة' : 'Successful Cases'}</p>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-6">
                <div className="relative group overflow-hidden bg-slate-900 rounded-[3rem] shadow-xl aspect-square flex flex-col justify-between p-10">
                   <img src="https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                   <div className="relative z-10"><Scale className="w-12 h-12 text-amber-500" /></div>
                   <p className="relative z-10 text-2xl font-black text-white">{isAr ? 'النزاهة القانونية' : 'Legal Integrity'}</p>
                </div>

                <div className="relative group overflow-hidden bg-slate-900 rounded-[3rem] shadow-xl aspect-square flex flex-col justify-between p-10 transform translate-y-12">
                   <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                   <div className="relative z-10"><BookOpen className="w-12 h-12 text-amber-500" /></div>
                   <p className="relative z-10 text-2xl font-black text-white">{isAr ? 'التميز الأكاديمي' : 'Academic Excellence'}</p>
                </div>

                <div className="relative group overflow-hidden bg-slate-900 rounded-[3rem] shadow-xl aspect-square flex flex-col justify-between p-10">
                   <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                   <div className="relative z-10"><MessageSquare className="w-12 h-12 text-amber-500" /></div>
                   <p className="relative z-10 text-2xl font-black text-white">{isAr ? 'استشارات مباشرة' : 'Direct Consults'}</p>
                </div>

                <div className="relative group overflow-hidden bg-slate-900 rounded-[3rem] shadow-xl aspect-square flex flex-col justify-between p-10 transform translate-y-12">
                   <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                   <div className="relative z-10"><ShieldCheck className="w-12 h-12 text-amber-500" /></div>
                   <p className="relative z-10 text-2xl font-black text-white">{isAr ? 'حماية الاستثمار' : 'Invest Protection'}</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Modern Updates Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              { 
                icon: <Landmark className="w-12 h-12 text-amber-600" />, 
                title: isAr ? 'تحديثات القانون الكويتي' : 'Kuwaiti Law Updates', 
                desc: isAr ? 'متابعة لحظية لتعديلات قانون العمل رقم 6/2010 وقرارات الهيئة العامة للقوى العاملة.' : 'Real-time tracking of Labor Law 6/2010.'
              },
              { 
                icon: <Scale className="w-12 h-12 text-amber-600" />, 
                title: isAr ? 'التميز التشريعي المصري' : 'Egyptian Legislative Excellence', 
                desc: isAr ? 'خبرة عميقة في تطبيقات القانون المدني والجنائي المصري الحديث وتعديلات قانون المرافعات.' : 'Deep expertise in Modern Egyptian laws.'
              },
              { 
                icon: <ShieldCheck className="w-12 h-12 text-amber-600" />, 
                title: isAr ? 'حماية الاستثمارات البينية' : 'Inter-investment Protection', 
                desc: isAr ? 'تأمين المصالح التجارية للشركات المصرية في الكويت والكويتية في مصر بأدوات قانونية وقائية.' : 'Securing commercial interests.'
              },
            ].map((feature, i) => (
              <div key={i} className="p-12 bg-slate-50 rounded-[3.5rem] hover:bg-slate-950 group transition-all duration-500">
                <div className="mb-10 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-3xl font-black text-slate-950 group-hover:text-white mb-6 transition-colors">{feature.title}</h3>
                <p className="text-slate-600 group-hover:text-slate-400 text-lg leading-relaxed transition-colors">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
