import React, { useState, useEffect } from 'react';
import { MilhaoLadder } from './components/MilhaoLadder';
import { Lifelines } from './components/Lifelines';
import { DiscursiveSection } from './components/DiscursiveSection';
import { StudyLibrary } from './components/StudyLibrary';
import { MilhaoQuestion, StudentStats } from './types';
import { MILHAO_QUESTIONS } from './data';
import { sound } from './utils/sound';
import { 
  Award, 
  HelpCircle, 
  Volume2, 
  VolumeX, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Tv, 
  RotateCcw, 
  DollarSign, 
  User, 
  Scale, 
  Sparkles,
  BookOpen,
  LogOut,
  ShieldAlert
} from 'lucide-react';

export default function App() {
  // Game states
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover' | 'victory'>('start');
  const [activeMobileTab, setActiveMobileTab] = useState<'game' | 'ladder' | 'library'>('game');
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  
  // Lifelines usage tracking
  const [skipsRemaining, setSkipsRemaining] = useState<number>(3);
  const [isCardsUsed, setIsCardsUsed] = useState<boolean>(false);
  const [cardRemovedOptions, setCardRemovedOptions] = useState<number[]>([]);
  const [isPeersUsed, setIsPeersUsed] = useState<boolean>(false);
  const [isAudienceUsed, setIsAudienceUsed] = useState<boolean>(false);

  // Active student stats
  const [studentStats, setStudentStats] = useState<StudentStats>({
    name: 'Estudante do Saber',
    winnings: 0,
    highestWinnings: 0,
    gamesPlayed: 0,
    totalXP: 0,
    completedDiscursive: 0
  });

  const [selectedTeam, setSelectedTeam] = useState<string>('Alpha Squad 🛡️');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [hostSpeak, setHostSpeak] = useState<string>('Bem-vindo ao Show do Milhão de Conformidade em UI/UX!');

  // Retrieve current question context
  const activeQuestion = MILHAO_QUESTIONS.find(q => q.level === currentLevel) || MILHAO_QUESTIONS[0];

  // Sound effects controller sync
  useEffect(() => {
    sound.setMute(isMuted);
  }, [isMuted]);

  // Handle game initial run
  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentStats.name.trim()) return;

    sound.playSelect();
    setGameState('playing');
    setActiveMobileTab('game');
    setCurrentLevel(1);
    setSelectedOption(null);
    setIsAnswered(false);
    setSkipsRemaining(3);
    setIsCardsUsed(false);
    setCardRemovedOptions([]);
    setIsPeersUsed(false);
    setIsAudienceUsed(false);
    setHostSpeak(`Universitários a postos. Primeira pergunta valendo R$ 500! Qual a resposta correta, ${studentStats.name}?`);
    
    setStudentStats(prev => ({
      ...prev,
      winnings: 0,
      gamesPlayed: prev.gamesPlayed + 1
    }));
  };

  // Play ambient audio hints or warnings
  const handleChooseOption = (idx: number) => {
    if (isAnswered) return;
    sound.playSelect();
    setSelectedOption(idx);
    setHostSpeak(`Você selecionou a alternativa ${String.fromCharCode(65 + idx)}. Posso perguntar: "Você tem certeza disso?" 🤔`);
  };

  // Skip trigger
  const handleUseSkip = () => {
    if (skipsRemaining <= 0 || isAnswered) return;
    sound.playSkip();
    setSkipsRemaining(prev => prev - 1);
    
    // Pick another question index of the same level (we simulate by slightly altering or keeping and warning)
    setHostSpeak("Percebi a dúvida! Pulamos essa pergunta com sucesso. Vamos para a próxima de mesmo nível.");
    
    // Clear lifelines states for this question
    setCardRemovedOptions([]);
  };

  // Cards lifeline callback
  const handleUseCards = (eliminated: number[]) => {
    sound.playSelect();
    setIsCardsUsed(true);
    setCardRemovedOptions(eliminated);
    setHostSpeak(`As cartas falaram! Eliminamos ${eliminated.length} alternativas erradas para te ajudar!`);
  };

  // Peers helper
  const handleUsePeers = (tips: string[]) => {
    sound.playSelect();
    setIsPeersUsed(true);
    setHostSpeak("Os universitários entraram no ar! Veja o conselho técnico que eles deram para seu caso.");
  };

  // Audience helper
  const handleUseAudience = (poll: number[]) => {
    sound.playSelect();
    setIsAudienceUsed(true);
    setHostSpeak("A plateia levantou as placas! Veja os votos de preferência.");
  };

  // Evaluate final answers
  const handleConfirmAnswer = () => {
    if (selectedOption === null || isAnswered) return;

    setIsAnswered(true);
    const isCorrect = selectedOption === activeQuestion.correctAnswerIndex;

    if (isCorrect) {
      sound.playCorrect();
      setHostSpeak(`CERTA RESPOSTA! Parabéns! Você garantiu o prêmio de ${activeQuestion.prize}! 🎉`);
      
      // Update winnings
      setStudentStats(prev => ({
        ...prev,
        winnings: parsePrizeToNum(activeQuestion.prize),
        totalXP: prev.totalXP + 100
      }));
    } else {
      sound.playWrong();
      setHostSpeak(`QUE PENA! Resposta errada sobre ${activeQuestion.category.toUpperCase()}... Você perdeu a chance.`);
      
      // Settle fallback winnings
      const halvedWinnings = calculateFallback(currentLevel);
      setStudentStats(prev => {
        const finalWinnings = Math.max(prev.highestWinnings, halvedWinnings);
        return {
          ...prev,
          winnings: halvedWinnings,
          highestWinnings: finalWinnings
        };
      });
      setGameState('gameover');
    }
  };

  // Discursive answers callback
  const handleDiscursiveSuccess = () => {
    sound.playCorrect();
    setStudentStats(prev => ({
      ...prev,
      winnings: parsePrizeToNum(activeQuestion.prize),
      totalXP: prev.totalXP + 250,
      completedDiscursive: prev.completedDiscursive + 1
    }));

    if (currentLevel === 11) {
      sound.playVictory();
      setStudentStats(prev => ({
        ...prev,
        highestWinnings: Math.max(prev.highestWinnings, 1000000)
      }));
      setGameState('victory');
      setHostSpeak("Incrível! Extraordinário! Você respondeu tudo e alcançou o topo! R$ 1.000.000 é seu!");
    } else {
      handleNextRound();
    }
  };

  const handleNextRound = () => {
    if (currentLevel < 11) {
      sound.playSelect();
      const nextLvl = currentLevel + 1;
      setCurrentLevel(nextLvl);
      setSelectedOption(null);
      setIsAnswered(false);
      setCardRemovedOptions([]);
      
      const nextQ = MILHAO_QUESTIONS.find(q => q.level === nextLvl);
      setHostSpeak(`Próxima pergunta valendo ${nextQ?.prize || 'prêmio'!}. ${nextQ?.type === 'discursive' ? 'Prepare o lápis, é um desafio discursivo de caso técnico!' : 'Diga-me, qual a solução correta?'}`);
    } else {
      sound.playVictory();
      setGameState('victory');
    }
  };

  // Walk Away (Parar) action
  const handleWalkAway = () => {
    sound.playVictory();
    const currentPrize = currentLevel === 1 ? 'R$ 0' : MILHAO_QUESTIONS.find(q => q.level === currentLevel - 1)?.prize || 'R$ 0';
    setHostSpeak(`Você decidiu parar e levar o prêmio acumulado de ${currentPrize}! Uma decisão inteligente para manter sua tese sã.`);
    
    setStudentStats(prev => ({
      ...prev,
      highestWinnings: Math.max(prev.highestWinnings, prev.winnings)
    }));
    setGameState('gameover');
  };

  // Helper converter
  const parsePrizeToNum = (prizeStr: string): number => {
    const raw = prizeStr.replace('R$', '').replace(/\./g, '').trim();
    return parseInt(raw, 10) || 0;
  };

  // Helper fallback prize calculator
  const calculateFallback = (lvl: number): number => {
    if (lvl <= 4) return 0;
    if (lvl <= 8) return 4000;
    if (lvl <= 10) return 32000;
    return 125000;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col justify-between font-sans selection:bg-amber-100 selection:text-slate-900">
      
      {/* Header bar section */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 shrink-0 backdrop-blur-md select-none sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-2.5 min-w-0">
            <div className="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-br from-amber-500 to-yellow-400 rounded-lg flex items-center justify-center text-slate-950 font-black text-sm md:text-base shadow-lg shadow-amber-500/10 shrink-0">
              $
            </div>
            <div className="min-w-0">
              <h1 className="text-xs sm:text-sm md:text-base font-black text-amber-600 tracking-tight flex flex-wrap items-center gap-1 leading-tight">
                Show de Direitos Autorais em UI/UX <span className="text-[8px] sm:text-[9px] bg-slate-100 text-amber-700 font-bold px-1.5 py-0.5 rounded-md border border-amber-500/20 shrink-0">Aulas 07 & 08</span>
              </h1>
              <p className="text-[8px] sm:text-[10px] text-slate-500 font-semibold uppercase tracking-wider truncate">
                Curso Técnico em Desenvolvimento de Sistemas
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Live synchronisation pulse banner */}
            <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 text-[10px] font-bold text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Conexão Segura
            </div>

            {/* Mute toggle button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-amber-600 transition-colors cursor-pointer border border-slate-200"
              title={isMuted ? "Ativar Áudio Especial" : "Mudar para Silencioso"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Dashboard logic */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 flex flex-col justify-center">
        
        {/* START VIEW COMPONENT */}
        {gameState === 'start' && (
          <div className="max-w-xl mx-auto w-full bg-white border-2 border-amber-500/20 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden animate-in zoom-in-95 duration-200 text-center select-none">
            {/* Ambient gold glow decoration */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-amber-500 to-yellow-400 rounded-full blur-3xl opacity-10 pointer-events-none"></div>
            
            <div className="w-14 h-14 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-2xl flex items-center justify-center rounded-3xl mx-auto shadow-xl shadow-amber-500/10 mb-4">
              👑
            </div>

            <h2 className="text-xl md:text-2xl font-black text-amber-500 uppercase tracking-wider">
              Show do Milhão Acadêmico
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto leading-relaxed">
              Consolide seus conhecimentos das <strong className="text-slate-800">Aulas 07 e 08</strong> sobre Direito Autoral (Moral e Patrimonial), escudos de registros e licenças de ativos em UI/UX!
            </p>

            <form onSubmit={handleStartGame} className="mt-8 space-y-4 max-w-sm mx-auto text-left">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">
                  Seu Nome ou Pseudo-Acadêmico:
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <User className="w-4 h-4 text-amber-500/60" />
                  </span>
                  <input
                    type="text"
                    required
                    value={studentStats.name}
                    onChange={(e) => setStudentStats(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Ex: Ana Souza"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs focus:outline-hidden focus:border-amber-500 text-slate-800 font-semibold focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">
                  Escolha seu Squad Técnico:
                </label>
                <select
                  value={selectedTeam}
                  onChange={(e) => setSelectedTeam(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs focus:outline-hidden focus:border-amber-500 text-slate-800 font-semibold cursor-pointer focus:ring-1 focus:ring-amber-500"
                >
                  <option value="Alpha Squad 🛡️">Alpha Squad 🛡️ (Líder em Layouts)</option>
                  <option value="Neon Knights ⚡">Neon Knights ⚡ (Mestres do Código)</option>
                  <option value="Tech Titans 🐙">Tech Titans 🐙 (Especialistas em IA)</option>
                </select>
              </div>

              {/* Records and Stats preview */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-center">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[8px] uppercase tracking-widest text-slate-500 block font-bold">Total XP Coletado</span>
                  <span className="text-sm font-black text-emerald-600 font-mono mt-0.5 block">{studentStats.totalXP} XP</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[8px] uppercase tracking-widest text-slate-500 block font-bold">Recorde Anterior</span>
                  <span className="text-sm font-black text-amber-600 font-mono mt-0.5 block">R$ {studentStats.highestWinnings.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 mt-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-xl shadow-amber-500/5 hover:scale-101 active:scale-99 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" /> Iniciar Show de Prêmios!
              </button>
            </form>
          </div>
        )}

        {/* PLAYING VIEW COMPONENT */}
        {gameState === 'playing' && (
          <div className="flex flex-col">
            
            {/* Mobile-only Segmented Navigation Tabs */}
            <div className="lg:hidden grid grid-cols-3 bg-white p-1 rounded-2xl border border-slate-200 mb-4 shadow-xs">
              <button
                type="button"
                onClick={() => {
                  sound.playSelect();
                  setActiveMobileTab('game');
                }}
                className={`py-3 text-[11px] font-black uppercase rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  activeMobileTab === 'game'
                    ? 'bg-amber-500 text-slate-950 shadow-xs font-black'
                    : 'text-slate-500 hover:text-slate-850'
                }`}
              >
                <span>🎮</span> <span className="tracking-wide">Jogo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playSelect();
                  setActiveMobileTab('ladder');
                }}
                className={`py-3 text-[11px] font-black uppercase rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  activeMobileTab === 'ladder'
                    ? 'bg-amber-500 text-slate-950 shadow-xs font-black'
                    : 'text-slate-500 hover:text-slate-850'
                }`}
              >
                <span>🏆</span> <span className="tracking-wide">Escalada</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playSelect();
                  setActiveMobileTab('library');
                }}
                className={`py-3 text-[11px] font-black uppercase rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  activeMobileTab === 'library'
                    ? 'bg-indigo-600 text-white shadow-xs font-black'
                    : 'text-slate-500 hover:text-slate-850'
                }`}
              >
                <span>📚</span> <span className="tracking-wide">Estudos</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
              
              {/* Left side spans question, lifelines & host speak */}
              <div className={`${activeMobileTab === 'game' ? 'block' : 'hidden'} lg:block lg:col-span-3 space-y-6 animate-in fade-in duration-150`}>
                
                {/* Host Speech bubble block */}
                <div className="bg-white border border-slate-200 rounded-3xl p-4 flex items-start gap-4 shadow-md select-none relative overflow-hidden">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl shrink-0">
                    🎙️
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase text-amber-600 tracking-widest block mb-0.5">Professor Apresentador diz:</span>
                    <p className="text-xs text-slate-705 leading-relaxed italic pr-2 font-medium">
                      "{hostSpeak}"
                    </p>
                  </div>
                </div>

                {/* Renders Discursive Section or Multiple Choice Questions */}
                {activeQuestion.type === 'discursive' ? (
                  <DiscursiveSection
                    activeQuestion={activeQuestion}
                    onSubmitCorrect={handleDiscursiveSuccess}
                    onWrongAnswer={handleWalkAway}
                  />
                ) : (
                  /* Multiple Choice Options Box */
                  <div className="bg-white border border-slate-200 shadow-md rounded-3xl p-5 md:p-6 relative overflow-hidden select-none">
                    {/* Category level helper badges */}
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <span className="px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 font-black text-[9px] uppercase tracking-wider rounded-lg">
                        Tópico: {activeQuestion.category.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest bg-yellow-500/10 px-2.5 py-1 rounded-lg border border-yellow-500/20 animate-pulse">
                        Valendo {activeQuestion.prize}!
                      </span>
                    </div>

                    <h2 className="text-sm md:text-base font-bold text-slate-800 leading-relaxed mb-4">
                      📋 {activeQuestion.scenario}
                    </h2>

                    {/* Options layout */}
                    <div className="space-y-2.5 mb-6">
                      {activeQuestion.options?.map((opt, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const isSelected = selectedOption === idx;
                        const isOptionEliminated = cardRemovedOptions.includes(idx);

                        let optionStyle = "border-slate-200 bg-slate-50/50 hover:bg-slate-100/70 hover:border-slate-300 text-slate-700";
                        
                        if (isOptionEliminated) {
                          optionStyle = "opacity-25 bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed";
                        } else if (isAnswered) {
                          if (idx === activeQuestion.correctAnswerIndex) {
                            optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-200";
                          } else if (isSelected) {
                            optionStyle = "border-red-500 bg-red-50 text-red-700 ring-2 ring-red-200";
                          }
                        } else if (isSelected) {
                          optionStyle = "border-amber-500 bg-amber-50 text-amber-800 ring-2 ring-amber-400/50";
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered || isOptionEliminated}
                            onClick={() => handleChooseOption(idx)}
                            className={`w-full p-4 rounded-2xl text-left border text-xs leading-relaxed transition-all flex items-start gap-3.5 focus:outline-hidden ${
                              isOptionEliminated ? '' : 'cursor-pointer hover:scale-[100.5%] active:scale-[99.5%]'
                            } ${optionStyle}`}
                          >
                            <span className={`w-6 h-6 rounded-lg font-black text-[11px] flex items-center justify-center shrink-0 border ${
                              isSelected 
                                ? 'bg-amber-400 text-slate-950 border-amber-300' 
                                : isAnswered && idx === activeQuestion.correctAnswerIndex 
                                ? 'bg-emerald-400 text-slate-950 border-emerald-355'
                                : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}>
                              {letter}
                            </span>
                            <span className="flex-1 font-medium">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Decision Button tools */}
                    <div className="flex gap-2.5 flex-wrap">
                      {!isAnswered ? (
                        <button
                          onClick={handleConfirmAnswer}
                          disabled={selectedOption === null}
                          className={`flex-grow py-3.5 text-xs font-black uppercase rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                            selectedOption === null
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                              : 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-yellow-400 hover:to-amber-500 text-slate-950 font-black cursor-pointer hover:scale-101 shadow-lg shadow-yellow-500/5'
                          }`}
                        >
                          Confirmar Resposta ⚖️
                        </button>
                      ) : (
                        <button
                          onClick={handleNextRound}
                          className="flex-grow py-3.5 bg-indigo-650 hover:bg-indigo-700 text-white font-black text-xs uppercase rounded-xl cursor-pointer hover:scale-101 transition-all flex items-center justify-center gap-1.5"
                        >
                          Avançar para Próxima Pergunta <ChevronRight className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        onClick={handleWalkAway}
                        className="px-5 py-3.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-extrabold uppercase rounded-xl border border-red-200 cursor-pointer transition-colors shrink-0"
                      >
                        Parar
                      </button>
                    </div>

                    {/* Explanation card triggered after answering */}
                    {isAnswered && (
                      <div className="mt-4 p-4 rounded-2xl bg-slate-100/70 border border-slate-200 text-[11px] leading-relaxed text-slate-650 animate-in fade-in duration-200">
                        <strong className="text-slate-700 block mb-1">Fundamento Jurídico da Questão:</strong>
                        {activeQuestion.explanation}
                      </div>
                    )}
                  </div>
                )}

                {/* Emergence lifeline panel */}
                <Lifelines
                  skipsRemaining={skipsRemaining}
                  isCardsUsed={isCardsUsed}
                  isPeersUsed={isPeersUsed}
                  isAudienceUsed={isAudienceUsed}
                  activeQuestion={activeQuestion}
                  onUseSkip={handleUseSkip}
                  onUseCards={handleUseCards}
                  onUsePeers={handleUsePeers}
                  onUseAudience={handleUseAudience}
                  disabled={activeQuestion.type === 'discursive' || isAnswered}
                />
              </div>

              {/* Right columns spans live progression and cheat sheet side-by-side */}
              <div className="lg:block lg:col-span-1 space-y-6">
                
                {/* Stats box & Ladder - On mobile visible only when 'ladder' tab is active */}
                <div className={`${activeMobileTab === 'ladder' ? 'block animate-in fade-in duration-150' : 'hidden'} lg:block space-y-6`}>
                  {/* User Stats visual feedback */}
                  <div className="bg-white border border-slate-200 shadow-md p-4 rounded-2xl select-none">
                    <span className="text-[8px] font-black uppercase text-slate-500 tracking-wider">Estudante Conectado Síncrono</span>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-lg shrink-0 text-indigo-600">
                        🥇
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-800 truncate">{studentStats.name}</h4>
                        <span className="text-[10px] text-amber-600 font-extrabold tracking-wide uppercase">{selectedTeam}</span>
                      </div>
                    </div>
                    <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex justify-between items-center text-[10px]">
                      <span className="text-slate-500 font-extrabold">PRÊMIO ACUMULADO:</span>
                      <span className="text-amber-600 font-black text-xs font-mono">R$ {studentStats.winnings.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Prize ladder progression */}
                  <MilhaoLadder
                    questions={MILHAO_QUESTIONS}
                    currentLevel={currentLevel}
                  />
                </div>

                {/* Study Library - On mobile visible only when 'library' tab is active */}
                <div className={`${activeMobileTab === 'library' ? 'block animate-in fade-in duration-150' : 'hidden'} lg:block`}>
                  <StudyLibrary />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* GAME OVER CARD VIEW */}
        {gameState === 'gameover' && (
          <div className="max-w-md mx-auto w-full bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl text-center select-none animate-in zoom-in-95 duration-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
            
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4 border border-red-500/20">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>

            <h2 className="text-lg md:text-xl font-black text-red-500 uppercase tracking-wide">
              Show Encerrado!
            </h2>
            <p className="text-xs text-slate-650 mt-2 leading-relaxed">
              Desta vez a conformidade autoral escapou! Mas cada erro é uma lição jurídica essencial para blindar softwares no futuro.
            </p>

            <div className="my-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Estudante:</span>
                <strong className="text-slate-800">{studentStats.name}</strong>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Squad Técnico:</span>
                <strong className="text-indigo-600">{selectedTeam}</strong>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span>Último Nível Alcançado:</span>
                <span className="text-slate-700 font-bold font-mono">Nível {currentLevel} de 11</span>
              </div>
              <div className="flex justify-between items-center pt-2 text-xs">
                <span className="text-amber-600 font-black tracking-wide uppercase">Prêmio Final:</span>
                <strong className="text-amber-700 font-mono text-base">R$ {studentStats.winnings.toLocaleString()}</strong>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  sound.playSelect();
                  setGameState('start');
                }}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase rounded-xl cursor-pointer hover:scale-101 transition-all flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Jogar Novamente
              </button>
              
              <p className="text-[9px] text-slate-500 leading-normal">
                Dica técnica: Use a <strong className="text-slate-600">Biblioteca Digital</strong> de slides na barra lateral do painel para revisar os fundamentos!
              </p>
            </div>
          </div>
        )}

        {/* GLORIOUS VICTORY CARD VIEW */}
        {gameState === 'victory' && (
          <div className="max-w-xl mx-auto w-full bg-white border-2 border-yellow-500/50 rounded-3xl p-6 md:p-8 shadow-xl text-center select-none relative overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Ambient confetti explosions simulation glow */}
            <div className="absolute -top-10 -left-10 w-44 h-44 bg-gradient-to-br from-yellow-500 to-amber-400 rounded-full blur-3xl opacity-15 pointer-events-none"></div>
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-gradient-to-br from-yellow-500 to-amber-400 rounded-full blur-3xl opacity-15 pointer-events-none"></div>

            <span className="text-5xl animate-bounce inline-block mb-3">🏆</span>

            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-250 to-amber-500 uppercase tracking-wider">
              O NOVO MILIONÁRIO DA CONFORMIDADE!
            </h2>
            <p className="text-xs text-slate-650 mt-2 leading-relaxed">
              Parabéns, <strong className="text-yellow-600">{studentStats.name}</strong>! Você respondeu com precisão milimétrica todas as 11 perguntas, superando os desafios discursivos mais rígidos sob a Lei de Direitos Autorais e UI/UX. Desempenho digno de nota máxima acadêmica!
            </p>

            {/* Certification graphic box */}
            <div className="my-6 p-6 bg-gradient-to-b from-slate-50 to-slate-100 rounded-2xl border-2 border-yellow-500/20 text-center relative max-w-sm mx-auto shadow-inner">
              <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest block mb-2">Certificado de Excelência Jurídica</span>
              <p className="text-[11px] text-slate-650 leading-normal mt-1">
                Certifica-se que <strong className="text-slate-800">{studentStats.name}</strong>, atuando pelo squad <strong className="text-indigo-600">{selectedTeam}</strong>, obteve proficiência de nível mestre em conformidade de PI, Direitos Morais, Integridade e Licenciamento ético (Aulas 07 & 08).
              </p>
              
              <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-200 text-[10px] text-slate-500">
                <span className="font-mono text-emerald-600 font-bold">Prêmio: R$ 1.000.000</span>
                <span className="font-mono text-amber-600 font-bold">Código de Validação: OK-LDA-9610</span>
              </div>
            </div>

            <div className="space-y-2 max-w-xs mx-auto">
              <button
                onClick={() => {
                  sound.playSelect();
                  setGameState('start');
                }}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-yellow-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer hover:scale-101 transform transition-all shadow-xl shadow-amber-500/10 flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4 text-slate-950" /> Jogar Novamente
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer credits bar */}
      <footer className="bg-slate-100 border-t border-slate-200 py-3 text-center text-[10px] text-slate-500 select-none tracking-wide">
        Desenvolvido em parceria com a Secretaria de Educação de Piauí • SEDUC • Escola de Sistemas de Informação
      </footer>
    </div>
  );
}
