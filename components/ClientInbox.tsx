
import React from 'react';
import { Ticket, Attachment } from '../types';
import { Mail, Star, CheckCircle } from 'lucide-react';
import { CloudService } from '../services/cloudService';

interface ClientInboxProps {
  tickets: Ticket[];
}

const ClientInbox: React.FC<ClientInboxProps> = ({ tickets }) => {
  const handleRate = (ticketId: string, rating: number) => {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      const updated = { ...ticket, rating };
      CloudService.updateTicket(updated);
      window.location.reload(); // Simple refresh to sync state
    }
  };

  const renderAtts = (atts?: Attachment[]) => atts && (
    <div className="flex gap-2 mt-2">
      {atts.map((a, i) => (
        <div key={i} className="w-16 h-16 rounded border overflow-hidden">
          {a.type === 'image' ? <img src={a.url} className="w-full h-full object-cover" /> : <div className="bg-slate-900 h-full flex items-center justify-center text-[8px] text-white">VIDEO</div>}
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-full bg-white p-6 overflow-y-auto custom-scrollbar">
      <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-slate-800">
        <Mail size={20} className="text-blue-600"/> Mis Tickets y Reclamos
      </h2>
      {tickets.length === 0 ? (
        <div className="text-center py-20 text-slate-400 border-2 border-dashed rounded-xl">No hay tickets registrados aún.</div>
      ) : (
        <div className="space-y-4">
          {tickets.map(t => (
            <div key={t.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-50 p-3 flex justify-between items-center text-[10px] font-bold text-slate-500 border-b">
                <span>CASO #{t.id.slice(-4)}</span>
                <span className={t.status === 'open' ? 'text-orange-500' : 'text-green-500'}>
                  {t.status === 'open' ? 'PENDIENTE' : 'RESUELTO'}
                </span>
              </div>
              <div className="p-4 space-y-4">
                {t.messages.map(m => (
                  <div key={m.id} className={`flex flex-col ${m.sender === 'client' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-3 rounded-xl text-xs max-w-[90%] ${m.sender === 'client' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 border rounded-tl-none'}`}>
                      {m.text}
                      {renderAtts(m.attachments)}
                    </div>
                    <span className="text-[8px] text-slate-400 mt-1 uppercase font-bold">
                       {m.sender === 'client' ? 'Tú' : 'Atención al Cliente'} • {m.timestamp.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                ))}
              </div>

              {t.status === 'resolved' && (
                <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Puntuar atención:</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star} 
                        onClick={() => handleRate(t.id, star)}
                        disabled={!!t.rating}
                        className={`transition-all hover:scale-110 ${t.rating && t.rating >= star ? 'text-amber-500' : 'text-slate-300'} ${!t.rating && 'hover:text-amber-400'}`}
                      >
                        <Star size={20} fill={(t.rating && t.rating >= star) ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                    {t.rating && <span className="text-[10px] font-bold text-slate-400 ml-auto flex items-center gap-1"><CheckCircle size={10} /> Calificado</span>}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientInbox;
