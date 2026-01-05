
import React from 'react';
import { Scale, Gavel, FileCheck, Landmark, Globe, Briefcase, Shield, Search, MessageCircle, ChevronRight } from 'lucide-react';
import { Language } from '../types';

const Services: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  const whatsappNumber = "96567698581";

  const handleWhatsApp = (serviceName: string) => {
    const message = isAr 
      ? `مرحباً، أود الاستفسار عن خدمة: ${serviceName}` 
      : `Hello, I would like to inquire about: ${serviceName}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const serviceCategories = [
    {
      title: isAr ? 'قطاع الشركات والأعمال' : 'Corporate & Business Sector',
      icon: <Briefcase className="w-12 h-12 text-amber-500" />,
      items: [
        { name: isAr ? 'تأسيس الشركات' : 'Company Formation', desc: isAr ? 'تأسيس الشركات بجميع أنواعها القانونية في مصر ودول مجلس التعاون الخليجي.' : 'Incorporating all types of legal entities in Egypt and GCC countries.' },
        { name: isAr ? 'صياغة العقود التجارية' : 'Commercial Contract Drafting', desc: isAr ? 'إعداد وصياغة العقود والاتفاقيات التجارية الدولية والمحلية باللغتين العربية والإنجليزية.' : 'Drafting international and local commercial agreements in Arabic and English.' },
        { name: isAr ? 'الاستشارات الوقائية' : 'Preventive Legal Advice', desc: isAr ? 'تقديم النصح القانوني الاستباقي للشركات لتجنب النزاعات القضائية والمخاطر.' : 'Proactive legal advice for companies to avoid disputes and risks.' },
      ]
    },
    {
      title: isAr ? 'قطاع التحكيم والنزاعات' : 'Arbitration & Litigation Sector',
      icon: <Gavel className="w-12 h-12 text-slate-800" />,
      items: [
        { name: isAr ? 'التحكيم الدولي' : 'International Arbitration', desc: isAr ? 'التمثيل في قضايا التحكيم التجاري والاستثماري أمام مراكز التحكيم العالمية.' : 'Representation in commercial and investment arbitration cases before global centers.' },
        { name: isAr ? 'التقاضي المدني والجنائي' : 'Civil & Criminal Litigation', desc: isAr ? 'المرافعة والدفاع في القضايا المدنية والتجارية والجنائية المعقدة.' : 'Pleading and defense in complex civil, commercial, and criminal cases.' },
        { name: isAr ? 'الملكية الفكرية' : 'Intellectual Property', desc: isAr ? 'حماية العلامات التجارية وبراءات الاختراع وملاحقة حالات التعدي قانونياً.' : 'Protecting trademarks and patents and legally pursuing infringement cases.' },
      ]
    }
  ];

  return (
    <div className="bg-slate-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-24 flex flex-col items-center">
          <div className="relative group inline-block">
             <div className="absolute inset-0 bg-slate-900 rounded-[3rem] rotate-1 translate-y-2 translate-x-2 opacity-5"></div>
             <div className="relative bg-white border-2 border-slate-100 rounded-[3rem] p-4 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:pr-12 md:pl-6">
                <div className="w-20 h-20 bg-amber-600 rounded-[1.5rem] flex items-center justify-center shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                   <Scale className="w-10 h-10 text-slate-950" />
                </div>
                <div className="text-center md:text-right">
                   <h1 className="text-2xl md:text-4xl font-black text-slate-950 mb-1 tracking-tighter">
                     {isAr ? 'منظومة الخدمات الاحترافية' : 'Professional Service Ecosystem'}
                   </h1>
                   <div className="flex items-center justify-center md:justify-start gap-3">
                      <span className="h-1 w-12 bg-amber-600 rounded-full"></span>
                      <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest italic">
                        {isAr ? 'حلول تشريعية رقمية متكاملة' : 'Integrated Digital Legal Solutions'}
                      </p>
                   </div>
                </div>
             </div>
          </div>
          
          <p className="text-slate-500 max-w-2xl mx-auto text-center text-lg mt-10 leading-relaxed font-medium">
            {isAr 
              ? 'نقدم حلولاً قانونية شاملة تدمج بين الخبرة التشريعية العميقة والحلول الرقمية الحديثة لدعم الموكلين في بيئة أعمال متسارعة.'
              : 'Providing comprehensive legal solutions merging deep legislative expertise with modern digital solutions to support clients.'}
          </p>
        </header>

        <div className="space-y-32">
          {serviceCategories.map((category, idx) => (
            <section key={idx}>
              <div className="flex items-center gap-6 mb-12 border-b-2 border-slate-100 pb-8">
                <div className="bg-slate-950 p-4 rounded-2xl shadow-lg">
                  {category.icon}
                </div>
                <h2 className="text-3xl font-black text-slate-950">{category.title}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {category.items.map((item, i) => (
                  <div key={i} className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-[4rem] -z-0 translate-x-8 -translate-y-8 group-hover:bg-amber-500/10 transition-colors"></div>
                    <div className="relative z-10">
                       <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-600 group-hover:shadow-lg transition-all">
                         <FileCheck className="w-7 h-7 text-slate-400 group-hover:text-white" />
                       </div>
                       <h3 className="text-2xl font-black text-slate-950 mb-4">{item.name}</h3>
                       <p className="text-slate-500 mb-10 leading-relaxed text-sm flex-grow font-medium">{item.desc}</p>
                       <button 
                         onClick={() => handleWhatsApp(item.name)}
                         className="w-full py-4 bg-slate-50 rounded-2xl text-slate-900 font-black text-sm hover:bg-amber-600 hover:text-white transition-all flex items-center justify-center gap-3 border border-slate-100"
                       >
                         <MessageCircle className="w-5 h-5" />
                         {isAr ? 'استشارة واتساب' : 'WhatsApp Inquiry'}
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-40 bg-slate-950 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-10 relative z-10 tracking-tighter">
            {isAr ? 'هل تبحث عن حماية قانونية استباقية؟' : 'Looking for Proactive Legal Protection?'}
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
            <button 
              onClick={() => handleWhatsApp("General Inquiry")}
              className="bg-amber-600 text-slate-950 px-16 py-6 rounded-3xl font-black hover:bg-amber-500 transition-all text-xl shadow-2xl flex items-center justify-center gap-4 group-hover:scale-105"
            >
              <MessageCircle className="w-7 h-7" />
              {isAr ? 'ابدأ الاستشارة الآن' : 'Start Consulting Now'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
