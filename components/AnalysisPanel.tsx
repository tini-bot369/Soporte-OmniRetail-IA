import React from 'react';
import { AnalysisData } from '../types';
import { Activity, ShieldAlert, BrainCircuit, UserCheck } from 'lucide-react';

interface AnalysisPanelProps {
  analysis: AnalysisData | null;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysis }) => {
  if (!analysis) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center border-l border-slate-200 bg-white">
        <BrainCircuit className="w-12 h-12 mb-4 opacity-50" />
        <h3 className="text-lg font-semibold">Sistema Inactivo</h3>
        <p className="text-sm">Esperando tráfico de conversación para analizar.</p>
      </div>
    );
  }

  const getComplexityColor = (level: string) => {
    switch (level) {
      case 'Simple': return 'bg-green-100 text-green-700 border-green-200';
      case 'Complex': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Sensitive': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const translateComplexity = (level: string) => {
    switch (level) {
      case 'Simple': return 'Simple';
      case 'Complex': return 'Compleja';
      case 'Sensitive': return 'Sensible';
      default: return level;
    }
  };

  const translateSentiment = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return 'Positivo';
      case 'Neutral': return 'Neutral';
      case 'Negative': return 'Negativo';
      case 'Frustrated': return 'Frustrado';
      default: return sentiment;
    }
  };

  return (
    <div className="h-full bg-white border-l border-slate-200 p-6 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-2 mb-6 text-slate-800">
        <Activity className="w-5 h-5 text-blue-600" />
        <h2 className="font-bold text-lg">Registro de Análisis en Vivo</h2>
      </div>

      <div className="space-y-6">
        {/* Intent Section */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 shadow-sm">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Intención Detectada</h4>
          <p className="text-lg font-medium text-slate-800">{analysis.intent}</p>
        </div>

        {/* Complexity & Sentiment Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`p-3 rounded-lg border ${getComplexityColor(analysis.complexity)}`}>
            <h4 className="text-xs font-semibold opacity-75 uppercase mb-1">Complejidad</h4>
            <p className="font-bold">{translateComplexity(analysis.complexity)}</p>
          </div>
          
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
             <h4 className="text-xs font-semibold text-slate-500 uppercase mb-1">Sentimiento</h4>
             <p className="font-bold text-slate-700">{translateSentiment(analysis.sentiment)}</p>
          </div>
        </div>

        {/* Escalation Status */}
        <div className={`p-4 rounded-lg border-2 ${analysis.requiresEscalation ? 'border-red-500 bg-red-50' : 'border-blue-100 bg-blue-50'}`}>
           <div className="flex items-center gap-3 mb-2">
             {analysis.requiresEscalation ? (
                <ShieldAlert className="w-6 h-6 text-red-600" />
             ) : (
                <UserCheck className="w-6 h-6 text-blue-600" />
             )}
             <span className={`font-bold ${analysis.requiresEscalation ? 'text-red-800' : 'text-blue-800'}`}>
               {analysis.requiresEscalation ? 'ESCALAMIENTO REQUERIDO' : 'RESOLUCIÓN POR IA'}
             </span>
           </div>
           <p className="text-sm text-slate-600 leading-relaxed">
             {analysis.reasoning}
           </p>
        </div>

        {/* Raw JSON view for developers */}
        <div className="pt-4 border-t border-slate-100">
          <h4 className="text-xs font-semibold text-slate-400 mb-2">METADATA RAW</h4>
          <pre className="bg-slate-900 text-slate-300 text-xs p-3 rounded-md overflow-x-auto font-mono">
            {JSON.stringify(analysis, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPanel;