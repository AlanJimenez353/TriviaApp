import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

const { width } = Dimensions.get('window');

interface ResultsScreenProps {
  navigation: any;
  route: {
    params: {
      score: number;
      totalQuestions: number;
      categoryId?: string;
      difficulty?: 'easy' | 'medium' | 'hard';
    };
  };
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation, route }) => {
  const { score, totalQuestions } = route.params;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 80) return "¡Excelente! Eres un verdadero maestro de las trivias! 🏆";
    if (percentage >= 60) return "¡Muy bien! Tienes un buen conocimiento general 👍";
    if (percentage >= 40) return "No está mal, pero puedes mejorar 📚";
    return "Sigue practicando, el conocimiento se construye paso a paso 💪";
  };

  const getPerformanceColor = () => {
    if (percentage >= 80) return ['#10b981', '#059669'];
    if (percentage >= 60) return ['#3b82f6', '#2563eb'];
    if (percentage >= 40) return ['#f59e0b', '#d97706'];
    return ['#ef4444', '#dc2626'];
  };

  const playAgain = () => {
    const { categoryId, difficulty } = route.params || {} as any;
    if (categoryId && difficulty) {
      navigation.replace('Quiz', { categoryId, difficulty });
    } else if (categoryId) {
      navigation.replace('Difficulty', { categoryId, categoryName: '' });
    } else {
      navigation.replace('Categories');
    }
  };

  const goHome = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Animatable.View
            animation="bounceIn"
            duration={1000}
            style={styles.resultContainer}
          >
            <View style={styles.iconContainer}>
              <Ionicons 
                name={percentage >= 60 ? "trophy" : "school"} 
                size={80} 
                color="white" 
              />
            </View>
            
            <Text style={styles.title}>¡Quiz Completado!</Text>
            
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>{score}/{totalQuestions}</Text>
              <Text style={styles.percentageText}>{percentage}%</Text>
            </View>

            <Text style={styles.message}>{getPerformanceMessage()}</Text>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={500}
            style={styles.statsContainer}
          >
            <View style={styles.statItem}>
              <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              <Text style={styles.statText}>Correctas: {score}</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="close-circle" size={24} color="#ef4444" />
              <Text style={styles.statText}>Incorrectas: {totalQuestions - score}</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="time" size={24} color="#3b82f6" />
              <Text style={styles.statText}>Tiempo promedio: 15s</Text>
            </View>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={1000}
            style={styles.buttonContainer}
          >
            <TouchableOpacity
              style={styles.playAgainButton}
              onPress={playAgain}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#f59e0b', '#f97316']}
                style={styles.buttonGradient}
              >
                <Ionicons name="refresh" size={24} color="white" />
                <Text style={styles.buttonText}>Jugar de Nuevo</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.homeButton}
              onPress={goHome}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#6b7280', '#4b5563']}
                style={styles.buttonGradient}
              >
                <Ionicons name="home" size={24} color="white" />
                <Text style={styles.buttonText}>Inicio</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animatable.View>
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
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  iconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 50,
    padding: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  scoreContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    width: width * 0.8,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  percentageText: {
    fontSize: 24,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
  },
  message: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  statsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    width: width * 0.9,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  statText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  playAgainButton: {
    width: width * 0.8,
    height: 60,
    borderRadius: 30,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  homeButton: {
    width: width * 0.8,
    height: 60,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default ResultsScreen;
