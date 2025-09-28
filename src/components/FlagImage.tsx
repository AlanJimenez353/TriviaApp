import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';

const { width } = Dimensions.get('window');

interface FlagImageProps {
  imageUrl: string;
  imageDescription: string;
}

const FlagImage: React.FC<FlagImageProps> = ({ 
  imageUrl, 
  imageDescription 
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

  if (error) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>No se pudo cargar la bandera</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.flagContainer}>
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6366f1" />
            <Text style={styles.loadingText}>Cargando bandera...</Text>
          </View>
        )}
        
        <Image
          source={{ uri: imageUrl }}
          style={styles.flagImage}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 15,
  },
  flagContainer: {
    width: Math.min(width * 0.6, 240),
    height: Math.min(width * 0.6, 240),
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  flagImage: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    backgroundColor: 'rgba(248, 250, 252, 0.9)',
    width: '100%',
    height: '100%',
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
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#fecaca',
    width: Math.min(width * 0.6, 240),
  },
  errorText: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default FlagImage;
