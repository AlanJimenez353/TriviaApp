import { TriviaQuestion } from './triviaData';

export const planetsQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: "¿Cuál es el planeta más grande del sistema solar?",
    options: ["Saturno", "Júpiter", "Neptuno", "Urano"],
    correct: 1,
    category: "Planetas",
    difficulty: "easy",
    type: "text",
    explanation: "Júpiter es el planeta más grande del sistema solar, con una masa mayor que todos los demás planetas juntos."
  },
  {
    id: 2,
    question: "¿Cuántos planetas hay en el sistema solar?",
    options: ["7", "8", "9", "10"],
    correct: 1,
    category: "Planetas",
    difficulty: "easy",
    type: "text",
    explanation: "Hay 8 planetas en el sistema solar: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno."
  },
  {
    id: 3,
    question: "¿Cuál es el planeta más cercano al Sol?",
    options: ["Venus", "Mercurio", "Tierra", "Marte"],
    correct: 1,
    category: "Planetas",
    difficulty: "easy",
    type: "text",
    explanation: "Mercurio es el planeta más cercano al Sol, con una órbita de solo 88 días terrestres."
  },
  {
    id: 4,
    question: "¿Qué planeta es conocido como 'el planeta rojo'?",
    options: ["Venus", "Marte", "Júpiter", "Saturno"],
    correct: 1,
    category: "Planetas",
    difficulty: "easy",
    type: "text",
    explanation: "Marte es conocido como 'el planeta rojo' debido al óxido de hierro en su superficie."
  },
  {
    id: 5,
    question: "¿Cuál es el planeta más frío del sistema solar?",
    options: ["Neptuno", "Urano", "Plutón", "Saturno"],
    correct: 0,
    category: "Planetas",
    difficulty: "hard",
    type: "text",
    explanation: "Neptuno es el planeta más frío del sistema solar, con temperaturas de hasta -218°C."
  }
];
