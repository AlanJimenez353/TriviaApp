import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { triviaCategories } from '../data';
import QuestionImage from '../components/QuestionImage';
import FlagImage from '../components/FlagImage';

const { width } = Dimensions.get('window');

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  category: string;
  type: 'text' | 'image' | 'flag';
  imageUrl?: string;
  imageDescription?: string;
}

interface QuizScreenProps {
  navigation: any;
  route: {
    params: {
      categoryId: string;
      difficulty: 'easy' | 'medium' | 'hard';
    };
  };
}

const QuizScreen: React.FC<QuizScreenProps> = ({ navigation, route }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showResult, setShowResult] = useState(false);

  // Obtener las preguntas de la categoría seleccionada filtradas por dificultad
  const categoryId = route?.params?.categoryId;
  const difficulty = route?.params?.difficulty;

  // Si faltan parámetros requeridos, redirigir a categorías para evitar errores
  if (!categoryId || !difficulty) {
    // Reemplazar la pantalla actual para evitar volver al estado inválido
    navigation.replace('Categories');
    return null;
  }

  const selectedCategory = triviaCategories.find(cat => cat.id === categoryId);
  const allQuestions = selectedCategory?.questions || [];
  const questions = allQuestions.filter(q => q.difficulty === difficulty);

  useEffect(() => {
    if (timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleAnswer(-1); // Tiempo agotado
    }
  }, [timeLeft, showResult]);

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const isLast = currentQuestion < questions.length - 1;
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(30);
      } else {
        // Aseguramos que el puntaje enviado sea correcto en caso de estado asíncrono
        const finalScore = (selectedAnswer === questions[currentQuestion].correct) ? (score + 1) : score;
        navigation.navigate('Results', {
          score: finalScore,
          totalQuestions: questions.length,
          categoryId,
          difficulty,
        });
      }
    }, 2000);
  };

  const getAnswerStyle = (index: number) => {
    if (!showResult) {
      return styles.option;
    }

    if (index === questions[currentQuestion].correct) {
      return [styles.option, styles.correctAnswer];
    } else if (index === selectedAnswer && index !== questions[currentQuestion].correct) {
      return [styles.option, styles.wrongAnswer];
    }
    return styles.option;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6']}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.category}>{questions[currentQuestion].category}</Text>
          <Text style={styles.timer}>{timeLeft}s</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentQuestion + 1} de {questions.length}
          </Text>
        </View>

        {/* Question */}
        <Animatable.View
          animation="fadeInUp"
          duration={500}
          style={styles.questionContainer}
        >
          <Text style={styles.questionText}>
            {questions[currentQuestion].question}
          </Text>
          
          {/* Show flag image if question has one */}
          {questions[currentQuestion].type === 'flag' && questions[currentQuestion].imageUrl && (
            <FlagImage
              imageUrl={questions[currentQuestion].imageUrl!}
              imageDescription={questions[currentQuestion].imageDescription || ''}
            />
          )}
          
          {/* Show regular image if question has one */}
          {questions[currentQuestion].type === 'image' && questions[currentQuestion].imageUrl && (
            <QuestionImage
              imageUrl={questions[currentQuestion].imageUrl!}
              imageDescription={questions[currentQuestion].imageDescription || ''}
              type="image"
            />
          )}
        </Animatable.View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {questions[currentQuestion].options.map((option, index) => (
            <Animatable.View
              key={index}
              animation="fadeInUp"
              duration={500}
              delay={index * 100}
            >
              <TouchableOpacity
                style={getAnswerStyle(index)}
                onPress={() => !showResult && handleAnswer(index)}
                disabled={showResult}
              >
                <Text style={styles.optionText}>{option}</Text>
                {showResult && index === questions[currentQuestion].correct && (
                  <Ionicons name="checkmark-circle" size={24} color="white" />
                )}
                {showResult && index === selectedAnswer && index !== questions[currentQuestion].correct && (
                  <Ionicons name="close-circle" size={24} color="white" />
                )}
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  category: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  timer: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#f59e0b',
    borderRadius: 4,
  },
  progressText: {
    color: 'white',
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
  },
  questionContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  questionText: {
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 32,
  },
  optionsContainer: {
    paddingHorizontal: 20,
    flex: 1,
  },
  option: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  correctAnswer: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  wrongAnswer: {
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  optionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
});

export default QuizScreen;
