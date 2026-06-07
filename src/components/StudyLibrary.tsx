import React, { useState } from 'react';
import { BookOpen, Search, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { BIBLIOTECA_CONTEUDO } from '../data';

export const StudyLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    '0-0': true,
    '1-0': true
  });

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 1800);
  };

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter content based on query terms
  const filteredLibrary = BIBLIOTECA_CONTEUDO.map(lecture => {
    const matchedTopics = lecture.topicos.filter(topic =>
      topic.subtitulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return {
      ...lecture,
      topicos: matchedTopics
    };
  }).filter(lecture => lecture.topicos.length > 0);

  return (
    <div className="bg-white border border-slate-200 text-slate-800 rounded-2xl p-4 shadow-md select-none flex flex-col h-full">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 shrink-0">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <div>
          <h3 className="font-extrabold text-xs tracking-wider text-slate-700 uppercase">
            Biblioteca Digital (Aulas 07 e 08)
          </h3>
          <p className="text-[10px] text-slate-500">Consulte conceitos técnicos de UI/UX e Direitos Autorais</p>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="relative mb-4 shrink-0">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Pesquisar termo (ex: patrimonial, moral, exclusivo)..."
          className="w-full bg-slate-50 placeholder-slate-400 rounded-xl border border-slate-200 pl-9 pr-4 py-2 text-xs focus:outline-hidden focus:border-indigo-500 text-slate-800 focus:bg-white transition-all"
        />
      </div>

      <div className="flex-grow overflow-y-auto space-y-4 max-h-[480px] pr-1">
        {filteredLibrary.length > 0 ? (
          filteredLibrary.map((lecture, lIdx) => (
            <div key={lIdx} className="space-y-2 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
              <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-widest pl-1">
                {lecture.titulo}
              </h4>

              <div className="space-y-2">
                {lecture.topicos.map((topic, tIdx) => {
                  const sectionId = `${lIdx}-${tIdx}`;
                  const isExpanded = expandedSections[sectionId];

                  return (
                    <div
                      key={tIdx}
                      className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden transition-all"
                    >
                      {/* Collapse Header clickable trigger */}
                      <button
                        onClick={() => toggleSection(sectionId)}
                        className="w-full flex items-center justify-between px-3 py-2 bg-slate-100/50 hover:bg-slate-100 text-left text-xs font-bold text-slate-700 border-b border-slate-200 transition-colors"
                      >
                        <span className="truncate">{topic.subtitulo}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="p-3 text-[11px] text-slate-600 leading-relaxed space-y-2 bg-white">
                          <p>{topic.descricao}</p>
                          <div className="flex justify-end">
                            <button
                              onClick={() => handleCopyText(topic.descricao, sectionId)}
                              className={`flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-bold rounded uppercase transition-colors shrink-0 bg-white hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 cursor-pointer ${
                                copiedText === sectionId ? 'text-emerald-700 border-emerald-300 bg-emerald-50' : 'text-slate-500'
                              }`}
                            >
                              {copiedText === sectionId ? (
                                <>
                                  <Check className="w-3 h-3" /> Copiado!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" /> Copiar Conceito
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs text-center border border-dashed border-slate-200 rounded-xl">
            Nenhum conceito correspondente a essa busca.
          </div>
        )}
      </div>
    </div>
  );
};
