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

const { width, height } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const startQuiz = () => {
    navigation.navigate('Categories');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Animatable.View
            animation="fadeInDown"
            duration={1000}
            style={styles.header}
          >
            <Ionicons name="brain" size={80} color="white" />
            <Text style={styles.title}>Trivia Master</Text>
            <Text style={styles.subtitle}>
              Pon a prueba tu conocimiento
            </Text>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={1000}
            delay={500}
            style={styles.features}
          >
            <View style={styles.feature}>
              <Ionicons name="trophy" size={24} color="white" />
              <Text style={styles.featureText}>Preguntas desafiantes</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="time" size={24} color="white" />
              <Text style={styles.featureText}>Tiempo limitado</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="star" size={24} color="white" />
              <Text style={styles.featureText}>Sistema de puntuación</Text>
            </View>
          </Animatable.View>

          <Animatable.View
            animation="bounceIn"
            duration={1000}
            delay={1000}
            style={styles.buttonContainer}
          >
            <TouchableOpacity
              style={styles.startButton}
              onPress={startQuiz}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#f59e0b', '#f97316']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Comenzar Quiz</Text>
                <Ionicons name="play" size={24} color="white" />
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
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 10,
    textAlign: 'center',
  },
  features: {
    alignItems: 'center',
    marginVertical: 40,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    width: width * 0.8,
  },
  featureText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 15,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  startButton: {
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
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
  },
});

export default HomeScreen;
