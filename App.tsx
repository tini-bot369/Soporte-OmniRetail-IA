
import React, { useState, useRef, useEffect } from 'react';
import { Message, Sender, AnalysisData, Notification, ChatMode, Ticket, TicketMessage, Attachment } from './types';
import ChatWindow from './components/ChatWindow';
import AnalysisPanel from './components/AnalysisPanel';
import OffersPanel from './components/OffersPanel';
import AdminTicketPanel from './components/AdminTicketPanel';
import ClientInbox from './components/ClientInbox';
import LandingPage from './components/LandingPage';
import CloudClearModal from './components/CloudClearModal';
import { sendMessageToGemini } from './services/geminiService';
import { CloudService } from './services/cloudService';
import { Send, LogOut, BarChart3, LayoutGrid, MessageSquare, Mail, Mic, Paperclip, X, StopCircle, Trophy } from 'lucide-react';

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  sender: Sender.Bot,
  text: "¡Hola! Bienvenido a NeoNexus. Seleccione una opción o use el micrófono para consultarme:\n\n1. Consulta (/Consulta)\n2. Reclamos (/Reclamo)\n3. Sugerencias (/Sugerencia)",
  timestamp: new Date()
};

type UserRole = 'client' | 'admin' | null;
type TabView = 'offers' | 'inbox';
type MobileTab = 'bot' | 'extra' | 'analysis';

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [latestAnalysis, setLatestAnalysis] = useState<AnalysisData | null>(null);
  const [isEscalated, setIsEscalated] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>('normal');
  const [activeTab, setActiveTab] = useState<TabView>('offers');
  const [agentScore, setAgentScore] = useState(0);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('bot');
  
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (userRole) {
      setTickets(CloudService.getAllTickets());
      setAgentScore(CloudService.getAgentScore());
    }
  }, [userRole, mobileTab]);

  const handleLogin = (email: string, role: 'client' | 'admin') => {
    setUserEmail(email);
    setUserRole(role);
    setMessages([INITIAL_MESSAGE]);
    setIsEscalated(false);
    setLatestAnalysis(null);
    setChatMode('normal');
    setTickets(CloudService.getAllTickets());
    setAgentScore(CloudService.getAgentScore());
    setMobileTab('bot');
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserEmail('');
    setChatMode('normal');
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];
      recorder.ondataavailable = (e: BlobEvent) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Audio = (reader.result as string).split(',')[1];
          handleSend("Consulta por voz enviada", base64Audio);
        };
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start();
      setIsRecording(true);
    } catch (err) { console.error("Mic error:", err); }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const type = file.type.startsWith('image/') ? 'image' : 'video';
        const newAttachment: Attachment = {
          type: type as any,
          url: event.target?.result as string,
          name: file.name
        };
        setPendingAttachments(prev => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const createTicket = (content: string, attachments: Attachment[]) => {
    const newTicket: Ticket = {
      id: Date.now().toString(),
      clientId: userEmail,
      clientEmail: userEmail,
      title: content,
      status: 'open',
      createdAt: new Date(),
      messages: [{
        id: Date.now().toString() + '-0',
        sender: 'client',
        text: content,
        timestamp: new Date(),
        attachments: attachments.length > 0 ? attachments : undefined
      }]
    };
    CloudService.addTicket(newTicket);
    setTickets(CloudService.getAllTickets());
    return newTicket.id;
  };

  const handleAgentReply = (ticketId: string, text: string) => {
    const updatedTickets = tickets.map(t => {
      if (t.id === ticketId) {
        const lastClientMsg = [...t.messages].reverse().find(m => m.sender === 'client');
        let points = 0;
        if (lastClientMsg) {
          const diffMin = (new Date().getTime() - new Date(lastClientMsg.timestamp).getTime()) / 60000;
          if (diffMin <= 5) points = 50;
          else if (diffMin <= 60) points = 20;
          else if (diffMin <= 1440) points = 10;
        }
        if (points > 0) setAgentScore(CloudService.updateAgentScore(points));
        return {
          ...t,
          messages: [...t.messages, { id: Date.now().toString(), sender: 'agent' as const, text, timestamp: new Date() }]
        };
      }
      return t;
    });
    setTickets(updatedTickets);
    const target = updatedTickets.find(t => t.id === ticketId);
    if (target) CloudService.updateTicket(target);
  };

  const handleSend = async (textOverride?: string, audioBase64?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() && !audioBase64) return;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: Sender.User,
      text: audioBase64 ? "🎤 [Audio enviado]" : textToSend,
      timestamp: new Date(),
      attachments: pendingAttachments.length > 0 ? [...pendingAttachments] : undefined
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const attachmentsToSubmit = [...pendingAttachments];
    setPendingAttachments([]);
    setIsTyping(true);

    const lowerInput = textToSend.toLowerCase().trim();
    const isClaimTrigger = ['2', '2.', '/reclamo', 'reclamo'].includes(lowerInput);

    if (lowerInput === '/consulta' || lowerInput === '1') {
      setChatMode('awaiting_consult_type');
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now().toString(), sender: Sender.Bot, text: "¿Qué consulta desea hacer? 1. Stock / 2. Ofertas", timestamp: new Date() }]);
        setIsTyping(false);
      }, 800);
      return;
    } else if (isClaimTrigger) {
      setChatMode('awaiting_claim_details');
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now().toString(), sender: Sender.Bot, text: "Lamentamos que tenga inconvenientes. Por favor, EXPLIQUE EL PROBLEMA a continuación. Puede añadir fotos o videos usando el clip para que podamos ayudarle mejor.", timestamp: new Date() }]);
        setIsTyping(false);
      }, 800);
      return;
    }

    try {
      let botResponseText = "";
      let analysisData: AnalysisData | undefined;

      if (chatMode === 'awaiting_claim_details') {
        const tid = createTicket(textToSend, attachmentsToSubmit);
        botResponseText = `Revise su bandeja de entrada para ver si recibió una respuesta por parte de Atención al cliente. (Ticket #${tid.slice(-4)} registrado)`;
        analysisData = { intent: "Reclamo", complexity: "Sensitive", sentiment: "Negative", requiresEscalation: true, reasoning: "Reclamo registrado." };
        setChatMode('normal');
      } else {
        const history = messages.slice(-5).map(m => m.text);
        const { analysis, responseText } = await sendMessageToGemini(textToSend, history, undefined, audioBase64);
        botResponseText = responseText;
        analysisData = analysis;
      }

      setLatestAnalysis(analysisData || null);
      setMessages(prev => [...prev, { id: Date.now().toString(), sender: Sender.Bot, text: botResponseText, timestamp: new Date(), analysis: analysisData }]);
      if (analysisData?.requiresEscalation && !isEscalated) setIsEscalated(true);
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now().toString(), sender: Sender.Bot, text: "Hubo un error al procesar tu mensaje.", timestamp: new Date() }]);
    } finally { setIsTyping(false); }
  };

  if (!userRole) return <LandingPage onLogin={handleLogin} />;

  return (
    <div className="flex flex-col h-screen w-full bg-slate-100 overflow-hidden font-sans">
      <header className="bg-slate-900 text-white h-14 flex items-center justify-between px-4 shadow-lg z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <img src="https://cdn-icons-png.flaticon.com/512/3656/3656988.png" className="w-6 h-6 filter brightness-0 invert" alt="Logo" />
          </div>
          <h1 className="font-bold text-sm tracking-tight hidden sm:block">NEO<span className="text-blue-400 font-light">NEXUS</span></h1>
          <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-400 border border-slate-700">
            {userRole === 'admin' ? 'AGENT PANEL' : 'CLIENTE'}
          </span>
        </div>
        <div className="flex items-center gap-2">
           {userRole === 'admin' && (
             <div className="hidden lg:flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700 mr-2">
               <Trophy size={12} className="text-amber-400"/>
               <span className="text-[11px] font-bold text-slate-200">{agentScore} pts</span>
             </div>
           )}
           <button onClick={handleLogout} className="text-slate-400 hover:text-red-400 p-2 transition-colors"><LogOut size={18} /></button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <main className={`flex-1 lg:flex-[1.5] flex flex-col bg-white border-r border-slate-200 transition-all duration-300 ${mobileTab === 'bot' ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 absolute lg:relative w-full h-full'}`}>
          <div className="bg-white p-3 border-b border-slate-100 flex items-center justify-between z-10 shrink-0">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">NeoBot IA</h2>
             </div>
             {isEscalated && <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">CASO ESPECIAL</span>}
          </div>
          <ChatWindow messages={messages} isTyping={isTyping} />
          <div className="p-4 bg-white border-t border-slate-100 shrink-0">
             {pendingAttachments.length > 0 && (
               <div className="flex flex-wrap gap-2 mb-3">
                 {pendingAttachments.map((att, i) => (
                   <div key={i} className="relative w-14 h-14 rounded-lg border border-slate-200 overflow-hidden group">
                     {att.type === 'image' ? <img src={att.url} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full bg-slate-900 text-[8px] text-white font-bold">VIDEO</div>}
                     <button onClick={() => setPendingAttachments(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"><X size={10}/></button>
                   </div>
                 ))}
               </div>
             )}
             <div className="flex items-end gap-2 max-w-4xl mx-auto">
               <div className="flex-1 flex bg-slate-50 rounded-2xl border border-slate-200 items-center px-4 py-1.5 gap-2 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                 <button onClick={() => fileInputRef.current?.click()} className="text-slate-400 hover:text-blue-600 p-1"><Paperclip size={18} /></button>
                 <textarea
                    className="flex-1 bg-transparent border-none focus:ring-0 resize-none text-slate-800 placeholder:text-slate-400 text-sm py-2 max-h-32"
                    placeholder={chatMode === 'awaiting_claim_details' ? "Explique su problema aquí..." : "Escribe tu mensaje..."}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                 />
                 <input type="file" ref={fileInputRef} className="hidden" multiple accept="image/*,video/*" onChange={handleFileChange} />
                 <button onMouseDown={startRecording} onMouseUp={stopRecording} onMouseLeave={stopRecording} className={`p-2 rounded-full ${isRecording ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-indigo-600'}`}>
                   {isRecording ? <StopCircle size={20}/> : <Mic size={20} />}
                 </button>
               </div>
               <button onClick={() => handleSend()} className="w-10 h-10 shrink-0 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md hover:bg-blue-600 transition-all">
                 <Send size={18} />
               </button>
             </div>
          </div>
        </main>

        <aside className={`flex-1 bg-white flex flex-col transition-all duration-300 ${mobileTab !== 'bot' ? 'translate-x-0' : 'translate-x-full lg:translate-x-0 absolute lg:relative w-full h-full'}`}>
           {userRole === 'admin' ? (
             <div className="h-full flex flex-col">
               {mobileTab === 'analysis' ? (
                 <AnalysisPanel analysis={latestAnalysis} />
               ) : (
                 <AdminTicketPanel 
                   tickets={tickets} 
                   agentScore={agentScore} 
                   onReply={handleAgentReply} 
                   onResolve={(id) => {
                     const updated = tickets.map(t => t.id === id ? {...t, status: 'resolved' as const} : t);
                     setTickets(updated);
                     const t = updated.find(x => x.id === id);
                     if (t) CloudService.updateTicket(t);
                   }}
                   onOpenCloudClear={() => setIsCloudModalOpen(true)}
                 />
               )}
             </div>
           ) : (
             <div className="flex flex-col h-full">
               <div className="flex border-b border-slate-100 bg-slate-50/50 p-1">
                  <button onClick={() => setActiveTab('offers')} className={`flex-1 py-3 text-[10px] font-black tracking-widest transition-all rounded-lg ${activeTab === 'offers' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>OFERTAS</button>
                  <button onClick={() => setActiveTab('inbox')} className={`flex-1 py-3 text-[10px] font-black tracking-widest transition-all rounded-lg ${activeTab === 'inbox' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>BANDEJA</button>
               </div>
               <div className="flex-1 overflow-hidden">
                  {activeTab === 'offers' && <OffersPanel />}
                  {activeTab === 'inbox' && <ClientInbox tickets={tickets.filter(t => t.clientEmail === userEmail)} />}
               </div>
             </div>
           )}
        </aside>
      </div>

      <nav className="lg:hidden h-16 bg-white border-t border-slate-200 flex items-center justify-around px-4 shrink-0 z-40 shadow-inner">
        <button onClick={() => setMobileTab('bot')} className={`flex flex-col items-center gap-1 ${mobileTab === 'bot' ? 'text-blue-600' : 'text-slate-400'}`}>
          <MessageSquare size={20} />
          <span className="text-[9px] font-bold uppercase">Chat</span>
        </button>
        {userRole === 'admin' && (
          <button onClick={() => setMobileTab('analysis')} className={`flex flex-col items-center gap-1 ${mobileTab === 'analysis' ? 'text-blue-600' : 'text-slate-400'}`}>
            <BarChart3 size={20} />
            <span className="text-[9px] font-bold uppercase">Análisis</span>
          </button>
        )}
        <button onClick={() => setMobileTab('extra')} className={`flex flex-col items-center gap-1 ${mobileTab === 'extra' ? 'text-blue-600' : 'text-slate-400'}`}>
          {userRole === 'admin' ? <LayoutGrid size={20} /> : <Mail size={20} />}
          <span className="text-[9px] font-bold uppercase">{userRole === 'admin' ? 'Gestión' : 'Bandeja'}</span>
        </button>
      </nav>

      <CloudClearModal 
        isOpen={isCloudModalOpen} 
        onClose={() => setIsCloudModalOpen(false)} 
        onConfirm={() => { CloudService.clearCloud(); setTickets([]); setMessages([INITIAL_MESSAGE]); setAgentScore(0); }} 
      />
    </div>
  );
}
