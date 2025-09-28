import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface QuestionImageProps {
  imageUrl: string;
  imageDescription: string;
  type: 'flag' | 'image';
}

const QuestionImage: React.FC<QuestionImageProps> = ({ 
  imageUrl, 
  imageDescription, 
  type 
}) => {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  const handleLoadEnd = () => {
    setLoading(false);
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  const getImageStyle = () => {
    if (type === 'flag') {
      return {
        width: width * 0.7,
        height: width * 0.45,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#e5e7eb',
      };
    }
    return {
      width: width * 0.8,
      height: width * 0.5,
      borderRadius: 15,
    };
  };

  const getImageContainerStyle = () => {
    if (type === 'flag') {
      return {
        width: width * 0.7,
        height: width * 0.45,
        backgroundColor: '#f8fafc',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
      };
    }
    return {
      width: width * 0.8,
      height: width * 0.5,
      backgroundColor: '#f8fafc',
      borderRadius: 15,
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
    };
  };

  if (error) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>No se pudo cargar la imagen</Text>
        <Text style={styles.descriptionText}>{imageDescription}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={getImageContainerStyle()}>
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6366f1" />
            <Text style={styles.loadingText}>Cargando imagen...</Text>
          </View>
        )}
        
        <Image
          source={{ uri: imageUrl }}
          style={getImageStyle()}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          resizeMode="cover"
        />
      </View>
      
      <Text style={styles.descriptionText}>{imageDescription}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loadingContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  loadingText: {
    color: '#6366f1',
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
  },
  errorContainer: {
    backgroundColor: '#fef2f2',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  descriptionText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default QuestionImage;
