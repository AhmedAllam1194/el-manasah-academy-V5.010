import React, { useState, useMemo } from 'react';
import { 
  Book, FileText, Newspaper, Search, ArrowRight, Filter, 
  Calendar, User, Globe, Download, Printer, X, ChevronLeft, 
  FileCheck, BookOpen, Share2, Library as LibraryIcon 
} from 'lucide-react';
import { Language, LibraryItem } from '../types';

const Library: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === Language.AR;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'EG' | 'KW'>('ALL');
  const [readingItem, setReadingItem] = useState<LibraryItem | null>(null);

  const libraryItems: LibraryItem[] = [
    {
      id: '1',
      title: { ar: 'دليل حقوق العامل في قانون العمل الكويتي 2024', en: 'Kuwait Labor Law Worker Rights Guide 2024' },
      summary: { ar: 'دراسة شاملة للمادة 6 من قانون العمل الكويتي المتعلقة بمكافأة نهاية الخدمة والإجازات.', en: 'Comprehensive study of Article 6 of Kuwaiti Labor Law regarding indemnity and leaves.' },
      content: { 
        ar: 'يعتبر قانون العمل الكويتي في القطاع الأهلي رقم 6 لسنة 2010 هو المظلة التشريعية الرئيسية. تنص المادة 51 على استحقاق العامل لمكافأة نهاية الخدمة كاملة إذا أكمل عشر سنوات عمل.',
        en: 'Kuwait Private Sector Labor Law No. 6 of 2010 is the main legislative umbrella. Article 51 states the entitlement to full end-of-service indemnity after 10 years.'
      },
      date: '2024-03-15',
      category: 'Labor',
      country: 'KW',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: { ar: 'عبد الحميد سالم', en: 'Abdulhamid Salem' }
    },
    {
      id: '2',
      title: { ar: 'شروط تأسيس الشركات المساهمة في مصر', en: 'Founding Joint Stock Companies in Egypt' },
      summary: { ar: 'الخطوات القانونية لتأسيس شركة مساهمة وفقاً لقانون الشركات 159 لسنة 1981.', en: 'Legal steps for founding joint stock companies under Egyptian Law 159/1981.' },
      content: { ar: 'يتطلب تأسيس الشركة المساهمة حداً أدنى لرأس المال وإجراءات محددة أمام الهيئة العامة للاستثمار.', en: 'Founding a JS Co requires minimum capital and GAFI procedures.' },
      date: '2024-02-10',
      category: 'Corporate',
      country: 'EG',
      image: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: { ar: 'عبد الحميد سالم', en: 'Abdulhamid Salem' }
    },
    {
      id: '3',
      title: { ar: 'آليات التحكيم في منازعات الاستثمار الدولية', en: 'International Investment Arbitration Mechanisms' },
      summary: { ar: 'نظرة معمقة حول دور مراكز التحكيم الدولية في حماية الاستثمارات الأجنبية.', en: 'Deep look into international arbitration roles in foreign investments.' },
      content: { ar: 'يعد التحكيم هو الوسيلة الفضلى لحل نزاعات الاستثمار، خاصة في ظل اتفاقية ICSID.', en: 'Arbitration is the best way for investment disputes solution.' },
      date: '2024-01-20',
      category: 'Investment',
      country: 'GLOBAL',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: { ar: 'عبد الحميد سالم', en: 'Abdulhamid Salem' }
    }
  ];

  const filteredItems = useMemo(() => {
    return libraryItems.filter(item => {
      const matchesSearch = item.title.ar.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.title.en.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCountry = selectedFilter === 'ALL' || item.country === selectedFilter || item.country === 'GLOBAL';
      return matchesSearch && matchesCountry;
    });
  }, [searchTerm, selectedFilter]);

  return (
    <div className="min-h-screen bg-slate-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        <header className="flex flex-col items-center mb-20">
           <div className="relative group inline-block text-center md:text-right">
              <div className="absolute inset-0 bg-slate-900 rounded-[3rem] rotate-1 translate-y-2 translate-x-2 opacity-5"></div>
              <div className="relative bg-white border-2 border-slate-100 rounded-[3rem] p-4 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:pr-12 md:pl-6">
                 <div className="w-20 h-20 bg-amber-600 rounded-[1.5rem] flex items-center justify-center shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <LibraryIcon className="w-10 h-10 text-slate-950" />
                 </div>
                 <div>
                    <h1 className="text-2xl md:text-4xl font-black text-slate-950 tracking-tighter uppercase">
                      {isAr ? 'المكتبة القانونية الرقمية' : 'Digital Legal Library'}
                    </h1>
                    <div className="flex items-center justify-center md:justify-start gap-3 mt-1">
                       <span className="h-1 w-12 bg-amber-600 rounded-full"></span>
                       <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest italic">
                          {isAr ? 'أكبر مرجع قانوني إقليمي' : 'Largest Regional Legal Reference'}
                       </p>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="relative group max-w-2xl mx-auto mt-12 w-full">
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
              <input 
                type="text" 
                placeholder={isAr ? 'ابحث في القوانين والمقالات...' : 'Search laws and articles...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl py-5 pr-14 pl-6 text-slate-950 font-bold shadow-sm focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 outline-none transition-all"
              />
           </div>
        </header>

        <div className="flex justify-center gap-4 mb-12">
            {[
              { id: 'ALL', label: isAr ? 'الكل' : 'All' },
              { id: 'EG', label: isAr ? 'مصر' : 'Egypt' },
              { id: 'KW', label: isAr ? 'الكويت' : 'Kuwait' }
            ].map(f => (
              <button 
                key={f.id}
                onClick={() => setSelectedFilter(f.id as any)}
                className={`px-8 py-3 rounded-xl font-black text-sm transition-all ${
                  selectedFilter === f.id ? 'bg-slate-950 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           {filteredItems.map(item => (
             <div key={item.id} className="group bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden flex flex-col" onClick={() => setReadingItem(item)}>
                <div className="h-48 overflow-hidden rounded-2xl mb-6">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3 inline-block uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-xl font-black text-slate-950 mb-4 line-clamp-2">{isAr ? item.title.ar : item.title.en}</h3>
                  <p className="text-sm text-slate-500 mb-6 line-clamp-3 leading-relaxed">{isAr ? item.summary.ar : item.summary.en}</p>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center"><User className="w-4 h-4 text-slate-400" /></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? item.author.ar : item.author.en}</span>
                   </div>
                   <ArrowRight className={`w-5 h-5 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-2 transition-all ${isAr ? 'rotate-180 group-hover:-translate-x-2' : ''}`} />
                </div>
             </div>
           ))}
        </div>

        {readingItem && (
          <div className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6 overflow-y-auto">
             <div className="bg-white w-full max-w-4xl rounded-[4rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95">
                <button onClick={() => setReadingItem(null)} className="absolute top-8 right-8 p-4 bg-slate-50 rounded-full hover:bg-red-500 hover:text-white transition-all z-10">
                   <X className="w-6 h-6" />
                </button>
                <div className="p-12 md:p-20 space-y-10">
                   <div className="space-y-4">
                      <div className="flex gap-4">
                         <span className="text-xs font-black text-amber-600 uppercase tracking-widest">{readingItem.country}</span>
                         <span className="text-xs font-black text-slate-300 uppercase tracking-widest">•</span>
                         <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{readingItem.date}</span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-black text-slate-950 leading-tight">
                         {isAr ? readingItem.title.ar : readingItem.title.en}
                      </h2>
                   </div>
                   <div className="prose prose-slate max-w-none">
                      <p className="text-xl text-slate-700 leading-relaxed font-medium">
                         {isAr ? readingItem.content.ar : readingItem.content.en}
                      </p>
                   </div>
                   <div className="pt-10 border-t border-slate-100 flex gap-6">
                      <button className="flex-grow py-5 bg-slate-950 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-amber-600 hover:text-slate-950 transition-all">
                        <Download className="w-5 h-5" /> {isAr ? 'تحميل بصيغة PDF' : 'Download PDF'}
                      </button>
                      <button className="p-5 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all">
                        <Share2 className="w-6 h-6 text-slate-400" />
                      </button>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;