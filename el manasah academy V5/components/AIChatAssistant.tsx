import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User, Minimize2, Loader2, RefreshCcw, HelpCircle } from 'lucide-react';
import { GoogleGenAI, Chat } from "@google/genai";
import { Language } from '../types';

interface Message {
  id: number;
  role: 'user' | 'model';
  text: string;
}

interface AIChatProps {
  lang: Language;
}

const AIChatAssistant: React.FC<AIChatProps> = ({ lang }) => {
  const isAr = lang === Language.AR;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      role: 'model', 
      text: isAr 
        ? 'أهلاً بك في "المنصة". أنا دليلك الشامل للموقع. يمكنني شرح القوائم، الدورات المتاحة في الأكاديمية، كيفية حجز استشارة، أو محتويات المكتبة القانونية. تفضل بسؤالي عن أي قسم!' 
        : 'Welcome to "Al-Mansah". I am your comprehensive site guide. I can explain the menus, available academy courses, how to book a consultation, or the legal library contents. Ask me about any section!' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initialize Chat Session Ref
  const chatSession = useRef<Chat | null>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const initChat = () => {
    try {
      if (!process.env.API_KEY) {
        console.error("API Key is missing");
        return null;
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      return ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the official "Site Guide" for Al-Mansah (المنصة), a premier legal platform serving Egypt and Kuwait.
          
          YOUR KNOWLEDGE BASE (USE THIS TO ANSWER):
          
          1. **NAVIGATION MENUS (القوائم الرئيسية):**
             - **Home (الرئيسية):** Overview of the platform, highlighting the connection between Cairo and Kuwait legal expertise.
             - **Legal Services (الخدمات القانونية):** Offers 'Corporate & Business' (Company formation, Contracts) and 'Arbitration & Litigation' services.
             - **Academy (الأكاديمية):** A hub for professional training. Users can enroll in courses, take exams (Practice/Final), and get certificates.
             - **Library (المكتبة الرقمية):** A legal repository containing laws and articles filtered by country (Egypt/Kuwait).
             - **Consultation (استشارة فورية):** Booking system for video/audio/chat sessions with experts.
             - **Pro Portal (بوابة المحترفين/Dashboard):** Area for enrolled users to track progress, access the 'Simulation Hub', and chat with mentors.
          
          2. **ACADEMY COURSES (دورات الأكاديمية):**
             - International Commercial Arbitration Diploma (Cons. Abdulhamid Salem).
             - Advanced Legal Contract Drafting (Dr. Sarah Al-Mansour).
             - Kuwaiti Labor Law 6/2010 (Adv. Ahmed El-Garhy).
             - Egyptian Civil Law, Corporate Governance, IP Law, Criminal Defense, Cybercrime, Family Law, Oil & Gas Contracts.
          
          3. **CONSULTATION PROCESS (حجز الاستشارات):**
             - Steps: Select Method (Video/Audio/Chat) -> Enter Details -> Select Expert -> Payment.
             - Experts: Cons. Abdulhamid Salem (Labor/Investment), Dr. Sarah Al-Mansour (Commercial), Adv. Ahmed El-Garhy (Corporate).
          
          4. **SIMULATION HUB (مركز المحاكاة - inside Dashboard):**
             - **Indemnity Calc:** Calculates end-of-service benefits based on Kuwaiti law.
             - **Contract Lab:** AI-powered editor with a clause library for drafting contracts.
             - **Virtual Court:** A role-play simulation for court pleadings.
          
          5. **CONTACT INFO:**
             - Hotline/WhatsApp: 00965 67698581
             - Locations: Cairo (5th Settlement), Kuwait City (Mirqab).

          INSTRUCTIONS:
          - Answer specifically based on the information above.
          - If asked about "Services", list the Corporate and Litigation sectors mentioned.
          - If asked about "Academy", list some examples of courses and instructors.
          - If asked how to use the site, explain the menus.
          - Always reply in the same language as the user (Arabic or English).
          - Be helpful, professional, and precise.`,
        },
      });
    } catch (error) {
      console.error("Error initializing chat:", error);
      return null;
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatSession.current) {
        chatSession.current = initChat();
      }

      if (chatSession.current) {
        const result = await chatSession.current.sendMessage({ message: userMsg.text });
        
        const responseText = result.text || (isAr ? "عذراً، لم أتمكن من معالجة طلبك." : "Sorry, I couldn't process your request.");
        
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          role: 'model',
          text: responseText
        }]);
      } else {
        throw new Error("Chat session not initialized");
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'model',
        text: isAr 
          ? 'عذراً، حدث خطأ في الاتصال بالخادم. يرجى المحاولة مرة أخرى.' 
          : 'Sorry, a connection error occurred. Please try again.'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([{ 
        id: Date.now(), 
        role: 'model', 
        text: isAr 
          ? 'تم بدء محادثة جديدة. تفضل بالسؤال عن أي قسم في الموقع.' 
          : 'New conversation started. Ask me about any section of the website.' 
      }]);
    chatSession.current = initChat(); // Re-init to clear history context
  };

  return (
    <div className={`fixed z-[100] transition-all duration-300 ${isAr ? 'left-6' : 'right-6'} bottom-6 flex flex-col items-end`}>
      
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] md:h-[600px] rounded-[2rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 fade-in mb-4">
          
          {/* Header */}
          <div className="bg-slate-950 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-lg">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-sm">{isAr ? 'دليل المنصة' : 'Platform Guide'}</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">{isAr ? 'متصل للمساعدة' : 'Online Support'}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={handleReset} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white" title={isAr ? "محادثة جديدة" : "New Chat"}>
                    <RefreshCcw className="w-4 h-4" />
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                    <Minimize2 className="w-5 h-5" />
                </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-grow bg-[#f0f2f5] p-4 overflow-y-auto space-y-4">
             {messages.map((msg) => (
               <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-amber-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-100'
                  }`}>
                    {msg.text}
                  </div>
               </div>
             ))}
             {isTyping && (
               <div className="flex justify-start">
                 <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                    <span className="text-xs text-slate-400 font-bold">{isAr ? 'يكتب...' : 'Thinking...'}</span>
                 </div>
               </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
             <div className="relative flex items-center gap-2">
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder={isAr ? "اسأل عن الأكاديمية، المكتبة، أو الخدمات..." : "Ask about Academy, Library, or Services..."}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pr-12 pl-4 text-sm font-medium outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/10 transition-all resize-none h-12 max-h-32"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-600 text-white rounded-xl shadow-lg hover:bg-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
             </div>
             <p className="text-[9px] text-center text-slate-400 mt-2 font-bold">
                {isAr ? 'المساعد الذكي للإجابة عن تفاصيل وخدمات الموقع.' : 'AI Assistant for site details and services.'}
             </p>
          </div>

        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-16 h-16 bg-amber-600 text-slate-950 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-slate-50"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20 group-hover:opacity-0"></div>
          <HelpCircle className="w-8 h-8 relative z-10" />
          <span className="absolute -top-2 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
          </span>
        </button>
      )}
    </div>
  );
};

export default AIChatAssistant;