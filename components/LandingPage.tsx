
import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, User, Sparkles, Zap } from 'lucide-react';

interface LandingPageProps {
  onLogin: (email: string, role: 'client' | 'admin') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const lowerEmail = email.toLowerCase().trim();
      
      if (lowerEmail === 'angel.c.a.20@gmail.com') {
        if (password === 'uzlim234') {
          onLogin(lowerEmail, 'client');
        } else {
          setError('Contraseña incorrecta.');
          setIsLoading(false);
        }
        return;
      }

      if (lowerEmail === 'josejeril123@gmail.com') {
        if (password === '123456') {
          onLogin(lowerEmail, 'client');
        } else {
          setError('Contraseña incorrecta.');
          setIsLoading(false);
        }
        return;
      }

      if (lowerEmail === 'robertogimenez21@neo.nexus.pe') {
        if (password === '367857823478289') {
          onLogin(lowerEmail, 'admin');
        } else {
          setError('Credenciales corporativas inválidas.');
          setIsLoading(false);
        }
        return;
      }
      
      setError('Usuario no registrado.');
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse z-0"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] z-0"></div>

      <div className="w-full max-w-5xl h-[600px] bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 flex overflow-hidden relative z-10">
        
        {/* Left Side */}
        <div className="hidden md:flex w-1/2 relative flex-col justify-between p-12 border-r border-white/5 bg-slate-950/30">
          <div className="relative z-10">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center shadow-lg border border-white/10 backdrop-blur-sm p-2">
                  <img src="https://cdn-icons-png.flaticon.com/512/3656/3656988.png" alt="Logo" className="w-full h-full object-contain filter brightness-0 invert" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white tracking-tight">NEO<span className="text-blue-400 font-light">NEXUS</span></h1>
                  <span className="text-[10px] tracking-widest text-slate-400 uppercase font-bold">Plataforma de Soporte</span>
                </div>
             </div>
             <p className="text-slate-300 text-lg leading-relaxed max-w-sm font-light border-l-2 border-blue-500 pl-4 italic">
               La próxima generación de soporte minorista inteligente.
             </p>
          </div>

          <div className="relative z-10 space-y-4">
             <div className="flex items-center gap-3">
               <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20"><Sparkles className="text-blue-400 w-4 h-4" /></div>
               <p className="text-slate-400 text-xs font-medium">Asistencia impulsada por IA Gemini 2.5</p>
             </div>
             <div className="flex items-center gap-3">
               <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20"><ShieldCheck className="text-emerald-400 w-4 h-4" /></div>
               <p className="text-slate-400 text-xs font-medium">Infraestructura Segura NeoNexus</p>
             </div>
          </div>

          <div className="relative z-10 text-[10px] text-slate-600 font-bold uppercase tracking-tighter">
            © 2025 NeoNexus S.A.C.
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 bg-white flex flex-col justify-center p-8 md:p-16 relative">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Bienvenido</h2>
            <p className="text-slate-500 text-sm font-medium">Acceda a su panel de gestión corporativa.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Correo Electrónico</label>
               <div className="relative">
                 <User className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                 <input 
                    type="email" 
                    required
                    placeholder="usuario@neonexus.pe"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm text-slate-800 font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                 />
               </div>
             </div>

             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Contraseña</label>
               <div className="relative">
                 <ShieldCheck className="absolute left-4 top-3.5 text-slate-400 w-4 h-4" />
                 <input 
                    type="password" 
                    required
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                 />
               </div>
             </div>

             {error && (
               <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-[11px] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                 <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                 {error}
               </div>
             )}

             <button 
               type="submit"
               disabled={!email || !password || isLoading}
               className="w-full bg-slate-900 hover:bg-black text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/20 disabled:opacity-50 active:scale-95 text-xs uppercase tracking-widest"
             >
               {isLoading ? (
                 <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
               ) : (
                 <>
                   Autenticar <ArrowRight size={18} />
                 </>
               )}
             </button>
          </form>

          <div className="mt-12 text-center">
             <p className="text-[9px] text-slate-300 font-bold uppercase tracking-[0.3em]">
               Uso restringido a personal autorizado
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;
