import React from 'react';
import { Award, Lock, CheckCircle2, ChevronRight, MessageSquareCode } from 'lucide-react';
import { MilhaoQuestion } from '../types';

interface MilhaoLadderProps {
  questions: MilhaoQuestion[];
  currentLevel: number;
}

export const MilhaoLadder: React.FC<MilhaoLadderProps> = ({ questions, currentLevel }) => {
  // Ordered ladder from highest R$ 1.000.000 down to R$ 500 for classic visual TV board
  const reversedQuestions = [...questions].reverse();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-md select-none text-slate-800 h-full flex flex-col">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
        <Award className="w-5 h-5 text-amber-500 animate-pulse" />
        <div>
          <h3 className="font-extrabold text-xs tracking-wider text-amber-600 uppercase">
            Painel de Prêmios
          </h3>
          <p className="text-[10px] text-slate-500">Escalada rumo ao Milhão</p>
        </div>
      </div>

      <div className="space-y-1.5 flex-1 min-h-[350px] overflow-y-auto pr-1">
        {reversedQuestions.map((q) => {
          const isActive = q.level === currentLevel;
          const isPassed = q.level < currentLevel;
          const isLocked = q.level > currentLevel;

          return (
            <div
              key={q.id}
              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all border ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500/10 to-yellow-500/5 border-yellow-500 shadow-xs translate-x-1'
                  : isPassed
                  ? 'bg-emerald-50 border-emerald-250 text-emerald-700'
                  : 'bg-slate-100/70 border-transparent text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono font-bold w-4 text-center ${
                  isActive ? 'text-amber-600 font-extrabold' : isPassed ? 'text-emerald-600' : 'text-slate-400'
                }`}>
                  {q.level}
                </span>

                <div className="flex flex-col">
                  <span className={`text-xs font-black tracking-wide ${
                    isActive ? 'text-amber-700 font-extrabold' : isPassed ? 'text-emerald-600 font-bold' : 'text-slate-600'
                  }`}>
                    {q.prize}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
                    {q.type === 'discursive' ? 'Parte Discursiva 📝' : 'Múltipla Escolha 🎯'}
                  </span>
                </div>
              </div>

              {isActive ? (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                </span>
              ) : isPassed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              ) : q.type === 'discursive' ? (
                <MessageSquareCode className="w-3.5 h-3.5 text-indigo-500/60 shrink-0" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 bg-slate-50 p-2.5 rounded-xl text-center">
        <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-widest mb-1">
          Garantias de Erro
        </span>
        <div className="grid grid-cols-2 gap-1 text-[8px] text-slate-600 text-left font-semibold">
          <div>• Errar antes do L5: <span className="text-red-500 font-bold">R$ 0</span></div>
          <div>• Errar no L5-L8: <span className="text-amber-600 font-bold">R$ 4.000</span></div>
          <div>• Errar no L9-L10: <span className="text-amber-600 font-bold">R$ 32.000</span></div>
          <div>• Errar no L11: <span className="text-amber-700 font-bold">R$ 125.000</span></div>
        </div>
      </div>
    </div>
  );
};
