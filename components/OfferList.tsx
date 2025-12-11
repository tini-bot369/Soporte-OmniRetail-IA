import React from 'react';
import { Gift, Calendar, Zap, Tag } from 'lucide-react';

const OFFERS = [
  {
    id: 1,
    title: "Combo Nexus Gamer",
    description: "Laptop NeoBlade + Auriculares Sonic Pro",
    discount: "-15% OFF",
    price: "S/ 4,547",
    deadline: "Vence: 30 Nov 2025",
    color: "from-indigo-500 to-purple-600"
  },
  {
    id: 2,
    title: "Envío Flash Express",
    description: "Gratis por compras mayores a S/ 300",
    discount: "GRATIS",
    price: "> S/ 300",
    deadline: "Vence: 28 Nov 2025",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    title: "Cupón: NEO2025",
    description: "Descuento extra en todo hardware",
    discount: "5% EXTRA",
    price: "Cupón",
    deadline: "Vence: 20 Nov 2025",
    color: "from-pink-500 to-rose-500"
  }
];

const OfferList: React.FC = () => {
  return (
    <div className="w-full max-w-md mt-4 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Tag className="w-4 h-4 text-pink-600" />
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tarjetas de Oferta</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {OFFERS.map((offer) => (
          <div 
            key={offer.id} 
            className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden group"
          >
            {/* Header Gradient */}
            <div className={`h-2 w-full bg-gradient-to-r ${offer.color}`}></div>
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${offer.color} text-white shadow-sm`}>
                   <Gift size={16} />
                </div>
                <div className="flex items-center gap-1 bg-red-50 text-red-600 px-2 py-1 rounded text-[10px] font-bold border border-red-100">
                  <Zap size={10} className="fill-red-600" />
                  {offer.discount}
                </div>
              </div>

              <h3 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-blue-600 transition-colors">
                {offer.title}
              </h3>
              <p className="text-xs text-slate-500 mb-3 line-clamp-2 h-8">
                {offer.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-900 text-sm">{offer.price}</span>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
                  <Calendar size={10} />
                  {offer.deadline}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OfferList;