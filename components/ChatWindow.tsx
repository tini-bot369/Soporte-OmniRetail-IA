
import React, { useRef, useEffect } from 'react';
import { Message, Sender, Attachment } from '../types';
import { Bot, User, Headset, FileText, PlayCircle } from 'lucide-react';
import ProductCatalog from './ProductCatalog';
import OfferList from './OfferList';

interface ChatWindowProps {
  messages: Message[];
  isTyping: boolean;
  onProductSelect?: (productName: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isTyping, onProductSelect }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const renderAttachments = (attachments: Attachment[]) => (
    <div className="flex flex-wrap gap-2 mt-2">
      {attachments.map((att, i) => (
        <div key={i} className="max-w-[200px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
          {att.type === 'image' && (
            <img src={att.url} alt={att.name} className="w-full h-auto cursor-pointer hover:opacity-90" />
          )}
          {att.type === 'video' && (
            <div className="relative group flex items-center justify-center aspect-video bg-black">
              <video src={att.url} className="w-full h-full" controls />
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 custom-scrollbar">
      {messages.map((msg) => {
        const isUser = msg.sender === Sender.User;
        const isAgent = msg.sender === Sender.Agent;
        
        return (
          <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${isUser ? 'bg-indigo-600' : isAgent ? 'bg-orange-500' : 'bg-emerald-600'}`}>
                {isUser ? <User size={16} className="text-white" /> : 
                 isAgent ? <Headset size={16} className="text-white" /> :
                 <Bot size={16} className="text-white" />}
              </div>

              <div className="flex flex-col gap-1">
                <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${isUser ? 'bg-indigo-600 text-white rounded-tr-none' : isAgent ? 'bg-white border-2 border-orange-100 text-slate-800 rounded-tl-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}`}>
                  {msg.text}
                  {msg.attachments && renderAttachments(msg.attachments)}
                </div>

                {msg.uiComponent === 'catalog' && onProductSelect && <ProductCatalog onSelect={onProductSelect} />}
                {msg.uiComponent === 'offer_list' && <OfferList />}

                <span className={`text-[10px] text-slate-400 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                   {isAgent ? 'Asesor NeoNexus' : isUser ? 'Tú' : 'OmniBot IA'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {isTyping && (
        <div className="flex justify-start w-full animate-pulse">
           <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
           </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
