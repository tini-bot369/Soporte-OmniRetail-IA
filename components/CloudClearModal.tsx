
import React, { useState } from 'react';
import { CloudOff, X, Lock, AlertTriangle, CheckCircle } from 'lucide-react';

interface CloudClearModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const SECURITY_CODE = "C2901_LIM34";

const CloudClearModal: React.FC<CloudClearModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code === SECURITY_CODE) {
      setSuccess(true);
      setTimeout(() => {
        onConfirm();
        handleClose();
      }, 1000);
    } else {
      setError('Código de acceso denegado.');
      setCode('');
    }
  };

  const handleClose = () => {
    setCode('');
    setError('');
    setSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative border border-slate-200">
        
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
             {success ? (
               <CheckCircle className="w-8 h-8 text-green-600 animate-bounce" />
             ) : (
               <CloudOff className="w-8 h-8 text-red-600" />
             )}
          </div>
          
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            {success ? '¡Limpieza Exitosa!' : 'Purga de Nube Corporativa'}
          </h2>
          
          {!success && (
            <p className="text-sm text-slate-500 mb-6 px-4">
              Esta acción eliminará <strong className="text-red-600">permanentemente</strong> todos los reclamos y tickets almacenados en la base de datos local.
            </p>
          )}

          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Código de Seguridad</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                    <input 
                      type="password" 
                      className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-sm font-mono"
                      placeholder="Ingrese código Admin"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      autoFocus
                    />
                  </div>
                  {error && (
                    <div className="flex items-center gap-2 mt-2 text-xs text-red-600 font-medium">
                       <AlertTriangle size={12} /> {error}
                    </div>
                  )}
               </div>

               <div className="flex gap-3">
                 <button 
                   type="button" 
                   onClick={handleClose}
                   className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors text-sm"
                 >
                   Cancelar
                 </button>
                 <button 
                   type="submit"
                   className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-red-600/20 text-sm"
                 >
                   Confirmar Purga
                 </button>
               </div>
            </form>
          ) : (
            <div className="bg-green-50 text-green-700 p-4 rounded-lg text-sm font-medium border border-green-200">
               Base de datos reiniciada correctamente.
            </div>
          )}
        </div>
        
        {/* Footer decoration */}
        <div className="h-1.5 w-full bg-slate-100 flex">
           <div className={`h-full transition-all duration-1000 ${success ? 'w-full bg-green-500' : 'w-1/3 bg-red-500'}`}></div>
        </div>
      </div>
    </div>
  );
};

export default CloudClearModal;
