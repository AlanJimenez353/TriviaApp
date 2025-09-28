import React, { useEffect, useRef } from 'react';
import { Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AnimatedTextProps {
  text: string;
  style?: any;
  /** Duración del shimmer/gradiente (no afecta la entrada) */
  duration?: number;
  /** Delay antes de iniciar la ENTRADA */
  delay?: number;
  gradientColors?: string[];
  /** Distancia inicial en Y desde la que entra el texto (px) */
  entryFrom?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  style,
  duration = 2400,              // velocidad del shimmer
  delay = 0,
  gradientColors = ['#fffb00', '#ff00f7', '#00e7ff', '#ffffff'],
  entryFrom = 16,                // recorrido corto para entrada más dinámica
}) => {
  // ENTRADA: valores iniciales
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;
  const translateY = useRef(new Animated.Value(entryFrom)).current;

  // SHIMMER: 0 -> 1 en loop
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrada rápida: timing corto + spring con leve overshoot
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 180,
        easing: Easing.out(Easing.quad),
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        stiffness: 420,   // más stiffness = más “snap”
        damping: 22,      // controla el rebote
        mass: 0.8,
        delay,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 1.02,  // leve overshoot
          stiffness: 260,
          damping: 14,
          mass: 0.6,
          delay,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          stiffness: 220,
          damping: 18,
          mass: 0.8,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Shimmer continuo
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fade, scale, translateY, shimmer, duration, delay, entryFrom]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fade,
          transform: [{ translateY }, { scale }],
        },
      ]}
      pointerEvents="none"
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientContainer}
      >
        {/* Banda de brillo que recorre el contenedor */}
        <Animated.View
          style={[
            styles.shimmer,
            {
              // brillo que cruza de izquierda a derecha y viceversa
              opacity: shimmer.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0.0, 0.35, 0.0],
              }),
              transform: [
                { skewX: '-45deg' as any },
                {
                  translateX: shimmer.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-120, 120],
                  }),
                },
              ],
            },
          ]}
        />

        <Text style={[styles.text, style]}>{text}</Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  gradientContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
  },
  text: {
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    letterSpacing: 0.5,
  },
  shimmer: {
    position: 'absolute',
    top: -10,
    bottom: -10,
    width: 80,
    backgroundColor: 'white',
    borderRadius: 10,
  },
});

export default AnimatedText;
