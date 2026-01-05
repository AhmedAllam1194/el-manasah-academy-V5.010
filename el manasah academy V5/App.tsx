import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Academy from './pages/Academy';
import Library from './pages/Library';
import Consultation from './pages/Consultation';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import AIChatAssistant from './components/AIChatAssistant';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.AR);

  useEffect(() => {
    document.documentElement.dir = lang === Language.AR ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 relative">
        <Header lang={lang} setLang={setLang} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/services" element={<Services lang={lang} />} />
            <Route path="/academy" element={<Academy lang={lang} />} />
            <Route path="/library" element={<Library lang={lang} />} />
            <Route path="/consultation" element={<Consultation lang={lang} />} />
            <Route path="/dashboard" element={<Dashboard lang={lang} />} />
            <Route path="/admin" element={<Admin lang={lang} />} />
          </Routes>
        </main>
        <Footer lang={lang} />
        <AIChatAssistant lang={lang} />
      </div>
    </Router>
  );
};

export default App;