
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Box, Monitor, Headphones, Watch, Keyboard } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  icon: React.ReactNode;
}

// Data matching the System Instruction "Database"
const PRODUCTS: Product[] = [
  { id: 'PROD-001', name: 'Laptop Gamer NeoBlade X1', price: 'S/ 4,500', category: 'Computación', icon: <Monitor size={18} /> },
  { id: 'PROD-002', name: 'Auriculares Nexus Sonic Pro', price: 'S/ 850', category: 'Audio', icon: <Headphones size={18} /> },
  { id: 'PROD-003', name: 'SmartWatch Nexus V3', price: 'S/ 600', category: 'Wearables', icon: <Watch size={18} /> },
  { id: 'PROD-004', name: 'Teclado Mecánico RGB', price: 'S/ 299', category: 'Periféricos', icon: <Keyboard size={18} /> },
];

interface ProductCatalogProps {
  onSelect: (productName: string) => void;
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelect }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleProduct = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-50 p-3 border-b border-slate-200 flex items-center gap-2">
        <Box className="text-blue-600 w-4 h-4" />
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Catálogo de Productos</span>
      </div>
      
      <div className="divide-y divide-slate-100">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="group">
            <button
              onClick={() => toggleProduct(product.id)}
              className="w-full flex items-center justify-between p-3 hover:bg-slate-50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  {product.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{product.name}</p>
                  <p className="text-[10px] text-slate-500">{product.category}</p>
                </div>
              </div>
              <ChevronDown 
                size={16} 
                className={`text-slate-400 transition-transform duration-300 ${expandedId === product.id ? 'rotate-180' : ''}`}
              />
            </button>
            
            {/* Foldable Content */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedId === product.id ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
               <div className="p-3 bg-slate-50/50 flex items-center justify-between border-t border-slate-100">
                  <div className="text-xs text-slate-600">
                    Precio: <span className="font-bold text-slate-900">{product.price}</span>
                  </div>
                  <button 
                    onClick={() => onSelect(product.name)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-md transition-colors shadow-sm flex items-center gap-1"
                  >
                    Consultar Stock
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
