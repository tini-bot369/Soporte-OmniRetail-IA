
import React, { useState } from 'react';
import { Ticket, Attachment } from '../types';
import { MessageSquare, Trophy, Zap, CheckCircle, Send, Trash2, User, Star, Award, Sparkles, ChevronLeft } from 'lucide-react';

interface AdminTicketPanelProps {
  tickets: Ticket[];
  agentScore: number;
  onReply: (ticketId: string, message: string) => void;
  onResolve: (ticketId: string) => void;
  onOpenCloudClear: () => void;
}

const MONTHLY_GOAL = 3500;

const AdminTicketPanel: React.FC<AdminTicketPanelProps> = ({ tickets, agentScore, onReply, onResolve, onOpenCloudClear }) => {
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);
  const sortedTickets = [...tickets].sort((a, b) => (a.status === 'open' ? -1 : 1));

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedTicketId) return;
    onReply(selectedTicketId, replyText);
    setReplyText('');
  };

  const getAgentLevel = () => {
    if (agentScore >= 2500) return { name: 'Leyenda', color: 'text-purple-600', bg: 'bg-purple-100', icon: <Sparkles className="w-4 h-4" /> };
    if (agentScore >= 1500) return { name: 'Experto', color: 'text-amber-600', bg: 'bg-amber-100', icon: <Award className="w-4 h-4" /> };
    if (agentScore >= 500) return { name: 'Especialista', color: 'text-slate-600', bg: 'bg-slate-200', icon: <Star className="w-4 h-4" /> };
    return { name: 'Novato', color: 'text-blue-600', bg: 'bg-blue-100', icon: <User className="w-4 h-4" /> };
  };

  const level = getAgentLevel();
  const progress = Math.min(100, (agentScore / MONTHLY_GOAL) * 100);

  const renderAtts = (atts?: Attachment[]) => atts && (
    <div className="flex flex-wrap gap-2 mt-2">
      {atts.map((a, i) => (
        <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-lg border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden hover:scale-105 transition-transform shadow-sm">
          {a.type === 'image' ? <img src={a.url} alt="adjunto" className="w-full h-full object-cover" /> : <div className="text-[8px] font-bold">VIDEO</div>}
        </a>
      ))}
    </div>
  );

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-hidden font-sans border-l border-slate-200 shadow-xl relative">
      {/* Gamification Header */}
      {!selectedTicket && (
        <div className="bg-white border-b border-slate-200 p-4 space-y-3 shrink-0">
          <div className="flex justify-between items-center">
            <h2 className="font-black text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Trophy size={14} className="text-amber-500" /> Gestión de Casos
            </h2>
            <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${level.bg} ${level.color} border border-current`}>
              Nivel: {level.name}
            </div>
          </div>
          <div className="flex items-end justify-between">
             <div className="flex flex-col">
               <span className="text-2xl font-black text-slate-900 leading-none">{agentScore.toLocaleString()}</span>
               <span className="text-[9px] font-bold text-slate-400 uppercase">Puntos de Desempeño</span>
             </div>
             <div className="text-right flex flex-col items-end">
               <span className="text-[10px] font-bold text-indigo-600">{Math.round(progress)}% del objetivo</span>
               <button 
                 onClick={onOpenCloudClear}
                 className="mt-1 flex items-center gap-1 text-[8px] font-black text-red-500 hover:text-red-700 uppercase tracking-tighter transition-colors"
               >
                 <Trash2 size={10} /> Borrar Base de Datos
               </button>
             </div>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
             <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-700" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {!selectedTicket ? (
          <div className="p-4 space-y-3">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Cola de Atención ({tickets.filter(t => t.status === 'open').length})</div>
            {sortedTickets.map(t => (
              <div 
                key={t.id} 
                onClick={() => setSelectedTicketId(t.id)} 
                className={`group p-4 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${t.status === 'open' ? 'border-white bg-white hover:border-indigo-100' : 'bg-slate-100/50 border-transparent opacity-60'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-slate-800 truncate max-w-[180px]">{t.clientEmail}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm ${t.status === 'open' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-200 text-slate-500'}`}>
                    {t.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1 italic mb-2">"{t.title}"</p>
                <div className="flex justify-between items-center text-[9px] text-slate-400 font-medium">
                   <span>ID CASE: {t.id.slice(-4)}</span>
                   <span>{new Date(t.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {tickets.length === 0 && <div className="py-20 text-center text-slate-400 text-xs italic">No hay casos pendientes de revisión.</div>}
          </div>
        ) : (
          <div className="h-full flex flex-col bg-white">
            <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <button onClick={() => setSelectedTicketId(null)} className="text-[10px] font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 bg-white px-2 py-1 rounded border shadow-sm transition-all active:scale-95">
                <ChevronLeft size={14} /> VOLVER A LISTA
              </button>
              <span className="text-[10px] font-black text-slate-400 tracking-widest">CASO #{selectedTicket.id.slice(-4)}</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50/30">
              {selectedTicket.messages.map(m => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'agent' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-3 rounded-2xl text-[13px] leading-snug shadow-sm max-w-[85%] ${
                    m.sender === 'agent' ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}>
                    {m.text}
                    {renderAtts(m.attachments)}
                  </div>
                  <span className="text-[8px] text-slate-300 mt-1 uppercase font-bold tracking-tighter">
                    {m.sender === 'agent' ? 'Usted' : 'Usuario Final'} • {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>

            {selectedTicket.status === 'open' ? (
              <div className="p-4 border-t border-slate-100 bg-white shrink-0">
                <div className="flex gap-2 items-end">
                  <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1 flex items-center gap-3 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
                    <textarea 
                      value={replyText} 
                      onChange={e => setReplyText(e.target.value)} 
                      className="flex-1 bg-transparent border-none focus:ring-0 text-xs resize-none h-10 py-2" 
                      placeholder="Escriba la respuesta oficial al cliente..." 
                    />
                  </div>
                  <button onClick={handleSendReply} className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl shadow-lg transition-transform active:scale-95" title="Enviar respuesta">
                    <Send size={16}/>
                  </button>
                  <button onClick={() => onResolve(selectedTicket.id)} className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-xl shadow-lg transition-transform active:scale-95" title="Marcar como Resuelto">
                    <CheckCircle size={16}/>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center bg-slate-50 shrink-0 border-t border-slate-100">
                <div className="flex flex-col items-center gap-2">
                   <CheckCircle className="text-emerald-500" size={24} />
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Este caso ha sido resuelto</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTicketPanel;
