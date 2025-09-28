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

interface DifficultyOptionProps {
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  description: string;
  icon: string;
  color: string;
  questionCount: number;
  onPress: () => void;
}

const DifficultyOption: React.FC<DifficultyOptionProps> = ({
  difficulty,
  title,
  description,
  icon,
  color,
  questionCount,
  onPress
}) => {
  const getIconName = (icon: string) => {
    const iconMap: { [key: string]: string } = {
      'star': 'star',
      'flame': 'flame',
      'diamond': 'diamond'
    };
    return iconMap[icon] || 'help-circle';
  };

  return (
    <Animatable.View
      animation="fadeInUp"
      duration={600}
      style={[styles.difficultyCard, { borderLeftColor: color }]}
    >
      <TouchableOpacity
        style={styles.cardContent}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[styles.iconContainer, { backgroundColor: color }]}>
          <Ionicons 
            name={getIconName(icon) as any} 
            size={32} 
            color="white" 
          />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.difficultyTitle}>{title}</Text>
          <Text style={styles.difficultyDescription}>{description}</Text>
          <Text style={styles.questionCount}>
            {questionCount} preguntas
          </Text>
        </View>
        
        <Ionicons name="chevron-forward" size={24} color="#6b7280" />
      </TouchableOpacity>
    </Animatable.View>
  );
};

interface DifficultyScreenProps {
  navigation: any;
  route: {
    params: {
      categoryId: string;
      categoryName: string;
    };
  };
}

const DifficultyScreen: React.FC<DifficultyScreenProps> = ({ navigation, route }) => {
  const { categoryId, categoryName } = route.params;

  const difficulties = [
    {
      difficulty: 'easy' as const,
      title: 'Fácil',
      description: 'Preguntas básicas para empezar',
      icon: 'star',
      color: '#10b981',
      questionCount: 5
    },
    {
      difficulty: 'medium' as const,
      title: 'Intermedio',
      description: 'Preguntas de nivel medio',
      icon: 'flame',
      color: '#f59e0b',
      questionCount: 5
    },
    {
      difficulty: 'hard' as const,
      title: 'Experto',
      description: 'Preguntas desafiantes para expertos',
      icon: 'diamond',
      color: '#ef4444',
      questionCount: 5
    }
  ];

  const handleDifficultyPress = (difficulty: 'easy' | 'medium' | 'hard') => {
    navigation.navigate('Quiz', { 
      categoryId, 
      difficulty 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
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
          <Text style={styles.headerTitle}>Dificultad</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Title Section */}
        <Animatable.View
          animation="fadeInDown"
          duration={800}
          style={styles.titleSection}
        >
          <Text style={styles.title}>Selecciona la Dificultad</Text>
          <Text style={styles.subtitle}>
            {categoryName}
          </Text>
          <Text style={styles.description}>
            Elige el nivel de dificultad que mejor se adapte a tu conocimiento
          </Text>
        </Animatable.View>

        {/* Difficulty Options */}
        <View style={styles.difficultiesContainer}>
          {difficulties.map((difficulty, index) => (
            <DifficultyOption
              key={difficulty.difficulty}
              difficulty={difficulty.difficulty}
              title={difficulty.title}
              description={difficulty.description}
              icon={difficulty.icon}
              color={difficulty.color}
              questionCount={difficulty.questionCount}
              onPress={() => handleDifficultyPress(difficulty.difficulty)}
            />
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
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  titleSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 22,
  },
  difficultiesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  difficultyCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    borderLeftWidth: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  difficultyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 5,
  },
  difficultyDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 5,
  },
  questionCount: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
});

export default DifficultyScreen;

