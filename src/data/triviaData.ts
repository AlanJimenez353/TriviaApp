export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation?: string;
  type: 'text' | 'image' | 'flag';
  imageUrl?: string;
  imageDescription?: string;
}

export interface TriviaCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  questions: TriviaQuestion[];
}

export const triviaCategories: TriviaCategory[] = [
  {
    id: 'flags',
    name: 'Banderas del Mundo',
    description: 'Identifica las banderas de diferentes países',
    icon: 'flag',
    color: '#ef4444',
    questions: []
  },
  {
    id: 'quotes',
    name: 'Frases Famosas',
    description: '¿Quién dijo esta frase célebre?',
    icon: 'quote',
    color: '#8b5cf6',
    questions: []
  },
  {
    id: 'capitals',
    name: 'Capitales del Mundo',
    description: 'Adivina las capitales de diferentes países',
    icon: 'location',
    color: '#3b82f6',
    questions: []
  },
  {
    id: 'planets',
    name: 'Planetas y Sistema Solar',
    description: 'Conocimiento sobre astronomía y planetas',
    icon: 'planet',
    color: '#f59e0b',
    questions: []
  },
  {
    id: 'animals',
    name: 'Datos Curiosos de Animales',
    description: 'Aprende sobre el reino animal',
    icon: 'paw',
    color: '#10b981',
    questions: []
  }
];
