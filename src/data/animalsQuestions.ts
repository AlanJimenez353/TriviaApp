import { TriviaQuestion } from './triviaData';

export const animalsQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: "¿Cuál es el animal terrestre más grande del mundo?",
    options: ["Rinoceronte", "Hipopótamo", "Elefante africano", "Jirafa"],
    correct: 2,
    category: "Animales",
    difficulty: "easy",
    type: "text",
    explanation: "El elefante africano es el animal terrestre más grande, puede pesar hasta 6 toneladas."
  },
  {
    id: 2,
    question: "¿Cuántos corazones tiene un pulpo?",
    options: ["1", "2", "3", "4"],
    correct: 2,
    category: "Animales",
    difficulty: "medium",
    type: "text",
    explanation: "Los pulpos tienen 3 corazones: dos para las branquias y uno para el resto del cuerpo."
  },
  {
    id: 3,
    question: "¿Qué animal puede cambiar de color para camuflarse?",
    options: ["Camaleón", "Gecko", "Iguana", "Todas las anteriores"],
    correct: 3,
    category: "Animales",
    difficulty: "easy",
    type: "text",
    explanation: "Todas estas especies pueden cambiar de color, aunque el camaleón es el más conocido por esta habilidad."
  },
  {
    id: 4,
    question: "¿Cuál es el animal más rápido del mundo?",
    options: ["Guepardo", "Leopardo", "León", "Tigre"],
    correct: 0,
    category: "Animales",
    difficulty: "easy",
    type: "text",
    explanation: "El guepardo puede alcanzar velocidades de hasta 120 km/h en distancias cortas."
  },
  {
    id: 5,
    question: "¿Qué animal puede regenerar sus extremidades?",
    options: ["Salamandra", "Lagarto", "Estrella de mar", "Todas las anteriores"],
    correct: 3,
    category: "Animales",
    difficulty: "hard",
    type: "text",
    explanation: "Todas estas especies tienen la capacidad de regenerar partes de su cuerpo perdidas."
  }
];
