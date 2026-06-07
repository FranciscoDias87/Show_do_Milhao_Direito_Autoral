import React, { useState, useEffect } from 'react';
import { PenTool, CheckCircle2, AlertCircle, BookOpen, Key, ChevronRight } from 'lucide-react';
import { MilhaoQuestion } from '../types';

interface DiscursiveSectionProps {
  activeQuestion: MilhaoQuestion;
  onSubmitCorrect: () => void;
  onWrongAnswer: () => void;
}

export const DiscursiveSection: React.FC<DiscursiveSectionProps> = ({
  activeQuestion,
  onSubmitCorrect,
  onWrongAnswer
}) => {
  const [answerText, setAnswerText] = useState('');
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [matchedKeywords, setMatchedKeywords] = useState<string[]>([]);
  const [grade, setGrade] = useState<'approved' | 'insufficient' | null>(null);

  const keywords = activeQuestion.discursiveKeywords || [];

  // Dynanically match keywords to provide helper checklist ticking while typing
  useEffect(() => {
    const textLower = answerText.toLowerCase();
    const matched = keywords.filter(kw => {
      // Basic check for stems (e.g. "moral" matches "morais")
      const stem = kw.toLowerCase().substring(0, Math.min(kw.length, 5));
      return textLower.includes(stem);
    });
    setMatchedKeywords(matched);
  }, [answerText, keywords]);

  const handleEvaluate = () => {
    if (answerText.trim().length < 25) {
      alert("Sua resposta está muito curta! Escreva pelo menos 25 caracteres fundamentando o caso real.");
      return;
    }

    const correctMatchCount = matchedKeywords.length;
    // Require at least 2 keywords to match or substantial text length
    if (correctMatchCount >= 2 || (answerText.length > 80 && correctMatchCount >= 1)) {
      setGrade('approved');
    } else {
      setGrade('insufficient');
    }
    setIsEvaluated(true);
  };

  const handleConfirmAdvance = () => {
    if (grade === 'approved') {
      onSubmitCorrect();
    } else {
      // Insufficient answer loses or lets them retry (let's let them retry or fail)
      // Since it is learning, we let them retry to get the correct keys or walk away. Or fail completely!
      // To give the game a high tension, we warn they must correct it!
      setIsEvaluated(false);
      setGrade(null);
    }
  };

  return (
    <div className="bg-white border border-slate-200 p-5 rounded-3xl text-slate-800 select-none relative animate-in fade-in duration-150 shadow-md">
      <div className="flex items-center gap-2 mb-3 bg-indigo-50 border border-indigo-150 px-3.5 py-1.5 rounded-xl w-fit">
        <PenTool className="w-4 h-4 text-indigo-600" />
        <span className="text-[10px] font-black tracking-wider uppercase text-indigo-600">
          Desafio Acadêmico Discursivo • {activeQuestion.prize}
        </span>
      </div>

      <h2 className="text-sm md:text-base font-black text-slate-900 transition-colors mb-3 leading-snug">
        ✏️ {activeQuestion.title}
      </h2>

      <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-5">
        {activeQuestion.scenario}
      </p>

      {!isEvaluated ? (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">
              Sua Defesa Jurídica / Fundamentação Acadêmica:
            </label>
            <textarea
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Digite aqui sua fundamentação conceitual baseada nas Aulas 07 e 08 (Use termos técnicos das aulas para aprovação do tribunal do saber)..."
              rows={5}
              className="w-full bg-slate-50 text-slate-850 placeholder-slate-400 rounded-xl border border-slate-300 p-3 text-xs focus:outline-hidden focus:border-indigo-500 focus:bg-white font-sans leading-relaxed"
            />
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>Mínimo: 25 caracteres</span>
              <span>{answerText.length} caracteres digitados</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-205">
            <h4 className="text-[10px] font-black text-indigo-700 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5" /> Requisitos de Atributos Termos-Chave:
            </h4>
            <p className="text-[9px] text-slate-500 leading-normal mb-3">
              Insira estes termos fundamentando sua tese no campo acima. O avaliador analisará em tempo real:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {keywords.map(kw => {
                const textLower = answerText.toLowerCase();
                const stem = kw.toLowerCase().substring(0, Math.min(kw.length, 5));
                const isMatched = textLower.includes(stem);

                return (
                  <span
                    key={kw}
                    className={`px-2.5 py-1 text-[9px] font-bold uppercase rounded-md border transition-all flex items-center gap-1 shrink-0 ${
                      isMatched
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    <span>{kw}</span>
                    {isMatched && <CheckCircle2 className="w-3 h-3 text-indigo-600" />}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              onClick={handleEvaluate}
              disabled={answerText.trim().length < 15}
              className={`flex-1 py-3 text-xs font-black uppercase text-center rounded-xl cursor-pointer transition-all ${
                answerText.trim().length < 15
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-101 text-white shadow-md'
              }`}
            >
              Avaliar Minha Tese Acadêmica ⚖️
            </button>
            <button
              onClick={onWrongAnswer}
              className="px-5 py-3 bg-red-50 hover:bg-red-100 text-red-650 text-xs font-extrabold uppercase rounded-xl cursor-pointer border border-red-200"
            >
              Parar e Sair
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5 animate-in slide-in-from-bottom-5 duration-200">
          {grade === 'approved' ? (
            <div className="p-4 bg-emerald-50 border border-emerald-250 rounded-2xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600">
                  Tese Aprovada! Certa Resposta! 🌟
                </h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">
                  Seu embasamento técnico foi impecável. Você identificou com maestria os limites intelectuais, protegendo a obra legalmente.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-amber-50 border border-amber-250 rounded-2xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-700">
                  Embasamento Insuficiente!
                </h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-normal">
                  Sua resposta está incompleta ou faltou mencionar termos vitais das Aulas 07 e 08. Use e abuse das informações na nossa <strong className="text-indigo-600">Biblioteca ao Lado</strong>.
                </p>
              </div>
            </div>
          )}

          {/* Side-by-side Answer comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[9px] font-black uppercase tracking-wide text-slate-500">Sua Resposta:</span>
              <p className="text-xs mt-1 italic text-slate-600 whitespace-pre-wrap leading-relaxed">
                "{answerText}"
              </p>
            </div>

            <div className="p-3.5 bg-indigo-50/50 rounded-xl border border-indigo-150">
              <span className="text-[9px] font-black uppercase tracking-wide text-indigo-650 flex items-center gap-1">
                <BookOpen className="w-3 h-3" /> Resposta Modelo das Aulas:
              </span>
              <p className="text-xs mt-1 text-slate-600 leading-relaxed font-sans">
                {activeQuestion.discursiveModelAnswer}
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] leading-relaxed text-slate-500">
            <strong className="text-slate-700">Explicação Teórica:</strong> {activeQuestion.explanation}
          </div>

          <div className="flex gap-2">
            {grade === 'approved' ? (
              <button
                onClick={handleConfirmAdvance}
                className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-yellow-400 hover:to-amber-500 text-slate-905 font-black uppercase text-xs rounded-xl cursor-pointer shadow-lg hover:scale-101 transition-all flex items-center justify-center gap-1.5"
              >
                Garantir Prêmio e Avançar <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2 w-full">
                <button
                  onClick={() => setIsEvaluated(false)}
                  className="flex-grow py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold uppercase text-xs rounded-xl cursor-pointer transition-colors"
                >
                  📝 Refazer Tese com Termos Recomendados
                </button>
                <button
                  onClick={onWrongAnswer}
                  className="px-6 py-3 bg-red-50 hover:bg-indigo-50 text-red-650 text-xs font-black uppercase border border-red-200 rounded-xl cursor-pointer"
                >
                  Parar e Sair
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
