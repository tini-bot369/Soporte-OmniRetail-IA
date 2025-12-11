import React from 'react';
import { Tag, Gift, Truck, Clock, ShoppingCart, Zap } from 'lucide-react';

const OffersPanel: React.FC = () => {
  return (
    <div className="h-full bg-white border-l border-slate-200 p-6 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-2 mb-6 text-slate-800">
        <Tag className="w-5 h-5 text-pink-600" />
        <h2 className="font-bold text-lg">Ofertas Black Friday 2025</h2>
      </div>

      <div className="space-y-4">
        {/* Featured Offer */}
        <div className="relative bg-gradient-to-br from-indigo-600 to-purple-900 rounded-xl p-5 text-white shadow-lg overflow-hidden">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-bl-lg">
            NEO CHOICE
          </div>
          <Gift className="w-8 h-8 mb-3 text-white/90" />
          <h3 className="font-bold text-lg mb-1">Combo Nexus</h3>
          <p className="text-indigo-100 text-sm mb-3">Laptop NeoBlade + Auriculares Sonic Pro.</p>
          <div className="flex items-baseline gap-2">
             <span className="text-2xl font-bold">S/ 4,547</span>
             <span className="text-sm text-indigo-300 line-through">S/ 5,350</span>
          </div>
          <div className="mt-3 text-xs font-medium bg-white/20 inline-block px-2 py-1 rounded flex items-center gap-1 w-fit">
            <Zap size={12} className="fill-yellow-400 text-yellow-400" /> -15% DCTO
          </div>
        </div>

        {/* Secondary Offer */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
             <div>
                <h4 className="font-bold text-slate-800">Envío Flash Express</h4>
                <p className="text-xs text-slate-500 mt-1">En hardware +S/ 300</p>
             </div>
             <Truck className="w-5 h-5 text-blue-600" />
          </div>
          <div className="mt-3 h-1 w-full bg-slate-200 rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 w-3/4"></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 text-right">Válido todo Noviembre</p>
        </div>

        {/* Coupon Code */}
        <div className="border-2 border-dashed border-pink-200 bg-pink-50 rounded-xl p-4 text-center">
           <p className="text-xs text-pink-600 font-bold uppercase tracking-wider mb-1">Cupón Extra</p>
           <div className="text-xl font-mono font-black text-slate-800 tracking-widest my-2">
             NEO2025
           </div>
           <p className="text-xs text-slate-500">Aplica 5% extra en el checkout</p>
        </div>

        {/* Upcoming Stock */}
        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
           <div className="flex gap-3 items-center mb-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <h4 className="font-semibold text-sm">Reposición Stock</h4>
           </div>
           <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center">
                 <ShoppingCart size={16} />
              </div>
              <div>
                 <p className="font-medium text-slate-800">SmartWatch Nexus V3</p>
                 <p className="text-xs text-green-600 font-medium">Llega el 20 Nov 2025</p>
              </div>
           </div>
        </div>

      </div>
      
      <div className="mt-8 pt-4 border-t border-slate-100 text-center">
        <p className="text-[10px] text-slate-400">
          NeoNexus S.A.C. © 2025 <br/>
          Líderes en Tecnología Peruana.
        </p>
      </div>
    </div>
  );
};

export default OffersPanel;