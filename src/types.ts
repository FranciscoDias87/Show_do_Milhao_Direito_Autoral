export interface MilhaoQuestion {
  id: string;
  type: 'multiple' | 'discursive';
  prize: string;
  category: 'moral' | 'patrimonial' | 'registro' | 'licencas';
  title: string;
  scenario: string;
  options?: string[]; // Para questões de múltipla escolha
  correctAnswerIndex?: number; // Para questões de múltipla escolha
  discursiveKeywords?: string[]; // Palavras-chave necessárias para aprovação
  discursiveModelAnswer?: string; // Resposta modelo para feedback educacional
  explanation: string;
  level: number; // 1 a 11
}

export interface StudentStats {
  name: string;
  winnings: number; // R$ acumulado do jogo atual
  highestWinnings: number; // Recorde pessoal
  gamesPlayed: number;
  totalXP: number;
  completedDiscursive: number;
}
