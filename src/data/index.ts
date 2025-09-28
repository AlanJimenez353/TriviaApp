import { TriviaCategory } from './triviaData';
import { flagsQuestions } from './flagsQuestions';
import { quotesQuestions } from './quotesQuestions';
import { capitalsQuestions } from './capitalsQuestions';
import { planetsQuestions } from './planetsQuestions';
import { animalsQuestions } from './animalsQuestions';

export const triviaCategories: TriviaCategory[] = [
  {
    id: 'flags',
    name: 'Banderas del Mundo',
    description: 'Identifica las banderas de diferentes países',
    icon: 'flag',
    color: '#ef4444',
    questions: flagsQuestions
  },
  {
    id: 'quotes',
    name: 'Frases Famosas',
    description: '¿Quién dijo esta frase célebre?',
    icon: 'quote',
    color: '#8b5cf6',
    questions: quotesQuestions
  },
  {
    id: 'capitals',
    name: 'Capitales del Mundo',
    description: 'Adivina las capitales de diferentes países',
    icon: 'location',
    color: '#3b82f6',
    questions: capitalsQuestions
  },
  {
    id: 'planets',
    name: 'Planetas y Sistema Solar',
    description: 'Conocimiento sobre astronomía y planetas',
    icon: 'planet',
    color: '#f59e0b',
    questions: planetsQuestions
  },
  {
    id: 'animals',
    name: 'Datos Curiosos de Animales',
    description: 'Aprende sobre el reino animal',
    icon: 'paw',
    color: '#10b981',
    questions: animalsQuestions
  }
];

export { TriviaQuestion, TriviaCategory } from './triviaData';

