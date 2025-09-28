// screens/CategoriesScreen.tsx
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { triviaCategories } from '../data';
import AnimatedText from '../components/AnimatedText';

const { width } = Dimensions.get('window');

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  questions: any[];
}

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
  delay?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress, delay = 0 }) => {
  const getIconName = (icon: string) => {
    const iconMap: { [key: string]: string } = {
      flag: 'flag',
      quote: 'chatbubbles',
      location: 'location',
      planet: 'planet',
      paw: 'paw',
    };
    return (iconMap[icon] as any) || ('help-circle' as any);
  };

  return (
    <Animatable.View
      animation={{
        0:   { opacity: 0, translateY: 14, scale: 0.98 },
        0.6: { opacity: 1, translateY: 0,  scale: 1.00 },
        1:   {               translateY: 0,  scale: 1.02 },
      }}
      easing="ease-out-cubic"
      duration={900}
      delay={delay}
      style={styles.categoryCardWrapper}
    >
      <TouchableOpacity
        style={[styles.categoryCard, { borderLeftColor: category.color }]}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['rgba(255,255,255,0.98)', 'rgba(255,255,255,0.92)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardGradient}
        >
          <View style={styles.cardContent}>
            <View style={[styles.iconContainer, { backgroundColor: category.color }]}>
              <Ionicons name={getIconName(category.icon)} size={28} color="white" />
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
              <View style={styles.questionInfo}>
                <Ionicons name="help-circle-outline" size={14} color="#6b7280" />
                <Text style={styles.questionCount}>{category.questions.length} preguntas</Text>
              </View>
            </View>

            <View style={styles.arrowContainer}>
              <Ionicons name="chevron-forward" size={20} color={category.color} />
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animatable.View>
  );
};

interface CategoriesScreenProps {
  navigation: any;
}

const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ navigation }) => {
  const categories = triviaCategories as Category[];

  // Animación rápida/suave para el contenedor del título (solo una vez)
  const enter = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.timing(enter, {
        toValue: 0.75,
        duration: 180,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(enter, {
        toValue: 1,
        stiffness: 220,
        damping: 16,
        mass: 0.9,
        useNativeDriver: true,
      }),
    ]).start();
  }, [enter]);

  const pillStyle = {
    opacity: enter.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
    transform: [
      { translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [-12, 0] }) },
      { scale: enter.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) },
    ],
  };

  const handleCategoryPress = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    navigation.navigate('Difficulty', {
      categoryId,
      categoryName: category?.name || 'Categoría',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#00e7ff', '#7c3aed', '#ff1b6b', '#f59e0b']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.33, 0.66, 1]}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Categorías</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Animated.View style={[styles.titlePill, pillStyle]}>
            {/* Gradiente del texto continuo */}
            <AnimatedText
              text="Elige tu Trivia"
              style={styles.title}
              duration={5500}
              delay={120}
              loop
              shimmer
              gradientColors={['#fffb00', '#ff00f7', '#00e7ff', '#ffffff']}
            />
          </Animated.View>

          <Animatable.Text
            animation="fadeInUp"
            duration={700}
            delay={350}
            style={styles.subtitle}
          >
            Selecciona una categoría y pon a prueba tu conocimiento
          </Animatable.Text>

          <Animatable.View
            animation="fadeInUp"
            duration={800}
            delay={500}
            style={styles.statsContainer}
          >
            <View style={styles.statItem}>
              <Ionicons name="library" size={20} color="rgba(255, 255, 255, 0.9)" />
              <Text style={styles.statText}>{categories.length} categorías</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="help-circle" size={20} color="rgba(255, 255, 255, 0.9)" />
              <Text style={styles.statText}>+50 preguntas</Text>
            </View>
            {/* ← AQUÍ estaba el error: había `</View }`. Debe ser `</View>` */}
            <View style={styles.statItem}>
              <Ionicons name="trophy" size={20} color="rgba(255, 255, 255, 0.9)" />
              <Text style={styles.statText}>3 niveles</Text>
            </View>
          </Animatable.View>
        </View>

        {/* Categories List */}
        <ScrollView
          style={styles.categoriesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() => handleCategoryPress(category.id)}
              delay={80 + index * 90}
            />
          ))}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: { padding: 8 },
  headerTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  placeholder: { width: 40 },

  titleSection: { paddingHorizontal: 20, marginBottom: 26 },

  titlePill: {
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  title: {
    fontSize: 44,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.92)',
    lineHeight: 22,
    marginBottom: 18,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statText: {
    color: 'rgba(255, 255, 255, 0.95)',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
    letterSpacing: 0.3,
  },

  categoriesContainer: { flex: 1, paddingHorizontal: 20 },
  categoriesContent: { paddingBottom: 30 },

  categoryCardWrapper: { marginBottom: 15 },
  categoryCard: {
    borderRadius: 20,
    borderLeftWidth: 6,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  cardGradient: { borderRadius: 20 },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  textContainer: { flex: 1 },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 6,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 18,
  },
  questionInfo: { flexDirection: 'row', alignItems: 'center' },
  questionCount: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    marginLeft: 4,
  },
  arrowContainer: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
});

export default CategoriesScreen;
