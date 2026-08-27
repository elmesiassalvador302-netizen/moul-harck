export type SeverityLevel = 'Bajo' | 'Medio' | 'Alto' | 'Crítico';

export type DifficultyLevel = 'facil' | 'intermedio' | 'dificil' | 'experto';

export interface RemediationStep {
  id: string;
  title: string;
  description: string;
  command?: string;
  shell?: 'cmd' | 'powershell' | 'bash' | 'tool';
  toolName?: string;
  warning?: string;
  tip?: string;
}

export interface MitreAttckRef {
  tactic: string;
  techniqueId: string;
  techniqueName: string;
  url?: string;
}

export interface ThreatSolution {
  id: string;
  titulo: string;
  subtitulo: string;
  categoria: 'Malware' | 'Espionaje' | 'Red & Web' | 'Ingeniería Social' | 'Falla de Sistema' | 'Hardware';
  severidad: SeverityLevel;
  icono: string;
  descripcion: string;
  sintomasClave: string[];
  vectorInfeccion: string;
  facil: RemediationStep[];
  intermedio: RemediationStep[];
  dificil: RemediationStep[];
  experto: RemediationStep[];
  medidasPreventivas: string[];
  mitreRef?: MitreAttckRef;
}

export interface DecisionChoice {
  text: string;
  target: string;
  badge?: string;
  probability?: number;
}

export interface DecisionNode {
  id: string;
  pregunta: string;
  pista?: string;
  categoriaSugerida?: string;
  si: string;
  no: string;
  probablemente?: string;
  noSe?: string;
}

export interface QuestionHistoryItem {
  nodeId: string;
  question: string;
  answerText: string;
  targetId: string;
}

export interface QuizScenario {
  id: string;
  title: string;
  scenario: string;
  clues: string[];
  correctThreatId: string;
  explanation: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado' | 'Experto' | 'Profesional' | 'Hacker';
}
