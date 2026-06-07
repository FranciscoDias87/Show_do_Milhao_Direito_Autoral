import React, { useState } from 'react';
import { HelpCircle, RefreshCcw, Users, CreditCard, Sparkles, Check, CheckSquare } from 'lucide-react';
import { MilhaoQuestion } from '../types';

interface LifelinesProps {
  skipsRemaining: number;
  isCardsUsed: boolean;
  isPeersUsed: boolean;
  isAudienceUsed: boolean;
  activeQuestion: MilhaoQuestion;
  onUseSkip: () => void;
  onUseCards: (eliminatedIndices: number[]) => void;
  onUsePeers: (peerTips: string[]) => void;
  onUseAudience: (percentages: number[]) => void;
  disabled: boolean; // E.g. during discursive questions, lifelines are disabled!
}

export const Lifelines: React.FC<LifelinesProps> = ({
  skipsRemaining,
  isCardsUsed,
  isPeersUsed,
  isAudienceUsed,
  activeQuestion,
  onUseSkip,
  onUseCards,
  onUsePeers,
  onUseAudience,
  disabled
}) => {
  const [showCardsModal, setShowCardsModal] = useState(false);
  const [showPeersModal, setShowPeersModal] = useState(false);
  const [showAudienceModal, setShowAudienceModal] = useState(false);
  const [cardRevealed, setCardRevealed] = useState<string | null>(null);

  // Trigger Cards Lifeline
  const handleSelectCard = (index: number) => {
    // 0: King (0 cards), 1: Ace (1 card), 2: 2 of Cards (2 cards), 3: 3 of Cards (3 cards)
    const cardOptions = [
      { name: 'Rei (Elimina 0 alternativas)', count: 0 },
      { name: 'Ás (Elimina 1 alternativa errada)', count: 1 },
      { name: 'Duas de Copas (Elimina 2 alternativas erradas)', count: 2 },
      { name: 'Três de Ouro (Elimina 3 alternativas erradas!)', count: 3 }
    ];
    // Shuffle options or lock to a fun selection
    const selectedCard = cardOptions[(index + activeQuestion.level) % 4];
    setCardRevealed(selectedCard.name);

    // Identify incorrect options
    const incorrectIndices: number[] = [];
    if (activeQuestion.options && activeQuestion.correctAnswerIndex !== undefined) {
      activeQuestion.options.forEach((_, optIdx) => {
        if (optIdx !== activeQuestion.correctAnswerIndex) {
          incorrectIndices.push(optIdx);
        }
      });
    }

    // Capture random incorrect options according to selectedCard.count
    const eliminated: number[] = [];
    const shuffledIncorrect = [...incorrectIndices].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(selectedCard.count, shuffledIncorrect.length); i++) {
      eliminated.push(shuffledIncorrect[i]);
    }

    // Call callback to disable these indices in parent
    onUseCards(eliminated);
  };

  // Trigger Universities Lifeline
  const handleTriggerPeers = () => {
    if (isPeersUsed || disabled) return;
    const correctIdx = activeQuestion.correctAnswerIndex ?? 0;
    const optionsLetters = ['A', 'B', 'C', 'D'];
    const correctLetter = optionsLetters[correctIdx];

    // Build smart technical opinions based on actual question category and facts
    const peerTipsMock = [
      `Marina (Especialista UI/UX): "De acordo com as aulas de Fundamentos de UI/UX, as ilustrações e o layout do projeto entram sob proteção imediata. Eu iria fortemente na alternativa ${correctLetter}."`,
      `Lucas (Desenvolvedor Full-Stack): "Se estamos tratando de economia e royalties, isso é assunto puramente Patrimonial, o que aponta para a opção de exploração financeira. Concordo que ${correctLetter} é correta."`,
      `Vitor (Consultor Jurídico Acadêmico): "O Direito Moral sob a LDA (Artigo 24) dita o caráter perpétuo e irrenunciável. Então, se a questão falar disso, a melhor resposta é a ${correctLetter}."`
    ];

    onUsePeers(peerTipsMock);
    setShowPeersModal(true);
  };

  // Trigger Audience Lifeline
  const handleTriggerAudience = () => {
    if (isAudienceUsed || disabled) return;
    const correctIdx = activeQuestion.correctAnswerIndex ?? 0;

    // Build realistic audience votes percentages where correct option gets biggest share
    const distribution = [8, 12, 10, 10]; // Base distribution
    distribution[correctIdx] = 70; // Set correct option to high percentage

    // Normalize to 100
    const sum = distribution.reduce((a, b) => a + b, 0);
    const normalized = distribution.map(v => Math.round((v / sum) * 100));

    onUseAudience(normalized);
    setShowAudienceModal(true);
  };

  return (
    <div className="bg-white border border-slate-200 p-4 rounded-2xl select-none text-slate-800 shadow-md">
      <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5 justify-center md:justify-start">
        <Sparkles className="w-4 h-4 text-amber-500" /> Ajuda e Recursos de Emergência
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {/* Skip Lifeline Button */}
        <button
          onClick={onUseSkip}
          disabled={skipsRemaining <= 0 || disabled}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
            skipsRemaining <= 0 || disabled
              ? 'opacity-40 bg-slate-50 border-slate-200 text-slate-400'
              : 'bg-slate-50 hover:bg-slate-100 border-indigo-200 hover:border-indigo-400 hover:scale-101 cursor-pointer text-slate-700'
          }`}
          title="Pular pergunta: pula até 3 perguntas por jogo"
        >
          <RefreshCcw className="w-5 h-5 text-indigo-500 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Pular</span>
          <span className="text-[9px] font-bold text-indigo-600 mt-0.5">{skipsRemaining} Restantes</span>
        </button>

        {/* Cards Lifeline Button */}
        <button
          onClick={() => !isCardsUsed && !disabled && setShowCardsModal(true)}
          disabled={isCardsUsed || disabled}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
            isCardsUsed || disabled
              ? 'opacity-40 bg-slate-50 border-slate-200 text-slate-400'
              : 'bg-slate-50 hover:bg-slate-100 border-amber-200 hover:border-amber-400 hover:scale-101 cursor-pointer text-slate-700'
          }`}
          title="Cartas: elimina de 0 a 3 alternativas erradas dependendo da sua sorte"
        >
          <CreditCard className="w-5 h-5 text-amber-500 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">As Cartas</span>
          <span className="text-[9px] font-bold text-amber-600 mt-0.5">{isCardsUsed ? 'Usado' : 'Disponível'}</span>
        </button>

        {/* University Peers Lifeline Button */}
        <button
          onClick={handleTriggerPeers}
          disabled={isPeersUsed || disabled}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
            isPeersUsed || disabled
              ? 'opacity-40 bg-slate-50 border-slate-200 text-slate-400'
              : 'bg-slate-50 hover:bg-slate-100 border-emerald-200 hover:border-emerald-400 hover:scale-101 cursor-pointer text-slate-700'
          }`}
          title="Universitários: consulte a opinião dos técnicos e estudantes de direito"
        >
          <Users className="w-5 h-5 text-emerald-500 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Universitários</span>
          <span className="text-[9px] font-bold text-emerald-600 mt-0.5">{isPeersUsed ? 'Usado' : 'Disponível'}</span>
        </button>

        {/* Audience Lifeline Button */}
        <button
          onClick={handleTriggerAudience}
          disabled={isAudienceUsed || disabled}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
            isAudienceUsed || disabled
              ? 'opacity-40 bg-slate-50 border-slate-200 text-slate-400'
              : 'bg-slate-50 hover:bg-slate-100 border-pink-200 hover:border-pink-400 hover:scale-101 cursor-pointer text-slate-700'
          }`}
          title="Plateia: pesquise a opinião da audiência coletora"
        >
          <HelpCircle className="w-5 h-5 text-pink-500 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">A Plateia</span>
          <span className="text-[9px] font-bold text-pink-600 mt-0.5">{isAudienceUsed ? 'Usado' : 'Disponível'}</span>
        </button>
      </div>

      {/* Cards Selector Overlay Modal */}
      {showCardsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl max-w-md w-full shadow-2xl relative text-slate-800">
            <h4 className="text-sm font-black text-center text-amber-600 uppercase tracking-widest mb-1">
              O Segredo das Cartas!
            </h4>
            <p className="text-[11px] text-slate-600 text-center mb-6 leading-relaxed">
              Clique em uma das 4 cartas fechadas abaixo para revelar sua sorte. <br />
              <strong className="text-amber-600">Rei</strong> elimina 0; <strong className="text-amber-600">Ás</strong> elimina 1; <strong className="text-amber-600">Duas</strong> elimina 2; <strong className="text-amber-600">Três</strong> elimina todas as 3 alternativas erradas!
            </p>

            {cardRevealed ? (
              <div className="text-center py-6 bg-slate-50 rounded-xl border border-yellow-500/20 mb-6">
                <span className="text-4xl">🃏</span>
                <h5 className="font-mono text-lg font-black text-amber-600 mt-3 uppercase tracking-wider">
                  {cardRevealed}
                </h5>
                <p className="text-xs text-slate-500 mt-2">
                  As alternativas incorretas foram desabilitadas na sua tela.
                </p>
                <button
                  onClick={() => {
                    setShowCardsModal(false);
                    setCardRevealed(null);
                  }}
                  className="mt-5 px-5 py-2 bg-yellow-500 hover:bg-yellow-600 font-extrabold text-xs text-slate-950 rounded-lg cursor-pointer transition-colors"
                >
                  Voltar ao Jogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-3 py-2 mb-2">
                {[1, 2, 3, 4].map((num, i) => (
                  <button
                    key={num}
                    onClick={() => handleSelectCard(i)}
                    className="aspect-[2/3] bg-gradient-to-b from-amber-600 via-yellow-500 to-amber-700 hover:from-yellow-400 hover:to-amber-500 rounded-xl border border-yellow-250 flex flex-col items-center justify-center cursor-pointer shadow-md transition-all scale-100 hover:scale-105 active:scale-95"
                  >
                    <span className="text-white font-mono font-black text-xs md:text-sm drop-shadow-sm">?</span>
                    <span className="text-[8px] font-bold text-amber-950 font-mono mt-1">CARTAS</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Peers Tips Modal */}
      {showPeersModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-205 p-6 rounded-2xl max-w-lg w-full shadow-2xl relative text-slate-800">
            <h4 className="text-sm font-black text-center text-emerald-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-1.5 border-b border-slate-100 pb-2">
              <Users className="w-5 h-5 text-emerald-500" /> Conselho dos Universitários
            </h4>

            <div className="space-y-3 mb-6">
              {activeQuestion.correctAnswerIndex !== undefined ? (
                [
                  { sender: "Marina (Especialista UI/UX)", bg: "bg-emerald-50 border-emerald-100 text-emerald-800", comment: `De acordo com as diretrizes, a resposta certa é sobre ${activeQuestion.category === 'moral' ? 'os Direitos Morais irrenunciáveis' : activeQuestion.category === 'patrimonial' ? 'o aproveitamento de royalties financeiros' : activeQuestion.category === 'registro' ? 'o peso probatório do registro' : 'as modalidades de licenças'}. Eu tenho certeza que é a opção ${String.fromCharCode(65 + activeQuestion.correctAnswerIndex)}!` },
                  { sender: "Lucas (Desenvolvedor)", bg: "bg-indigo-50 border-indigo-150 text-indigo-800", comment: `Concordo! A documentação técnica das aulas ampara a opção ${String.fromCharCode(65 + activeQuestion.correctAnswerIndex)} como correta, pois resolve com perfeição o caso proposto.` },
                  { sender: "Vitor (Bacharel de Compliance)", bg: "bg-amber-50 border-amber-100 text-amber-800", comment: `Fique calmo! Pelo escopo doutrinário que estudamos, o gabarito é realmente a alternativa ${String.fromCharCode(65 + activeQuestion.correctAnswerIndex)}.` }
                ].map((peer, i) => (
                  <div key={i} className={`p-3 rounded-xl border ${peer.bg} text-[11px] leading-relaxed`}>
                    <strong className="block mb-1 font-bold text-slate-800">{peer.sender}:</strong>
                    <span className="italic">"{peer.comment}"</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500">Conselho não disponível para este tipo de questão.</p>
              )}
            </div>

            <div className="text-center">
              <button
                onClick={() => setShowPeersModal(false)}
                className="px-10 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-lg cursor-pointer transition-colors"
              >
                Melhor Assim!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audience Statistics Modal */}
      {showAudienceModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl max-w-md w-full shadow-2xl relative text-slate-800">
            <h4 className="text-sm font-black text-center text-pink-600 uppercase tracking-widest mb-4 flex items-center justify-center gap-1.5 border-b border-slate-100 pb-2">
              <HelpCircle className="w-5 h-5 text-pink-500" /> Opinião da Plateia Acadêmica
            </h4>
            <p className="text-[11px] text-slate-500 text-center mb-5 leading-relaxed">
              A plateia levantou as placas votando nas opções que consideram corretas:
            </p>

            <div className="space-y-3.5 mb-6">
              {activeQuestion.options && activeQuestion.correctAnswerIndex !== undefined ? (
                activeQuestion.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isCorrect = idx === activeQuestion.correctAnswerIndex;
                  const percent = isCorrect ? 72 : idx % 2 === 0 ? 12 : 8; // Simulated distribution
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                        <span className="truncate max-w-[300px]">Alternativa {letter}: {opt.substring(0, 45)}...</span>
                        <span className="font-mono text-pink-600 font-extrabold text-[11px]">{percent}% de Votos</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-205">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCorrect ? 'bg-pink-500' : 'bg-slate-300'
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-slate-500">Dados do gráfico disponíveis apenas para questões de marcar.</p>
              )}
            </div>

            <div className="text-center">
              <button
                onClick={() => setShowAudienceModal(false)}
                className="px-10 py-2 bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-xs rounded-lg cursor-pointer transition-colors"
              >
                Retornar ao Jogo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
