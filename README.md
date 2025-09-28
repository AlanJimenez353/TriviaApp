# Trivia Master 🧠

Una aplicación móvil de trivias moderna y atractiva desarrollada con React Native y Expo, diseñada para publicar en Google Play Store.

## 🚀 Características

- **Interfaz moderna**: Diseño atractivo con gradientes y animaciones
- **Sistema de puntuación**: Seguimiento de respuestas correctas e incorrectas
- **Tiempo limitado**: Cada pregunta tiene un tiempo límite para mayor emoción
- **Categorías variadas**: Preguntas de diferentes temas (Geografía, Historia, Ciencia, Arte)
- **Resultados detallados**: Estadísticas completas al finalizar el quiz
- **Navegación fluida**: Transiciones suaves entre pantallas

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil
- **Expo** - Plataforma de desarrollo y despliegue
- **TypeScript** - Tipado estático para mayor robustez
- **React Navigation** - Navegación entre pantallas
- **Expo Linear Gradient** - Gradientes atractivos
- **React Native Animatable** - Animaciones fluidas
- **Expo Vector Icons** - Iconografía moderna

## 📱 Pantallas

1. **Home Screen**: Pantalla de bienvenida con información de la app
2. **Quiz Screen**: Pantalla principal del quiz con preguntas y opciones
3. **Results Screen**: Pantalla de resultados con estadísticas detalladas

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn
- Expo CLI
- Android Studio (para desarrollo Android)

### Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd trivia-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm start
```

4. Para Android:
```bash
npm run android
```

## 📦 Construcción para Producción

### Configuración de EAS Build

1. Instala EAS CLI:
```bash
npm install -g @expo/eas-cli
```

2. Inicia sesión en tu cuenta de Expo:
```bash
eas login
```

3. Configura el proyecto:
```bash
eas build:configure
```

### Construir APK para Testing

```bash
eas build --platform android --profile preview
```

### Construir AAB para Play Store

```bash
eas build --platform android --profile production
```

## 🏪 Publicación en Google Play Store

### Preparación

1. **Crear cuenta de desarrollador**: Regístrate en [Google Play Console](https://play.google.com/console)

2. **Configurar información de la app**:
   - Nombre: "Trivia Master"
   - Descripción: "Pon a prueba tu conocimiento con preguntas desafiantes"
   - Categoría: "Educación" o "Entretenimiento"
   - Icono y capturas de pantalla

3. **Configurar firma de la app**:
   - EAS Build maneja automáticamente la firma
   - Guarda las credenciales de firma de EAS

### Subir a Play Store

1. **Construir AAB de producción**:
```bash
eas build --platform android --profile production
```

2. **Subir a Play Store**:
```bash
eas submit --platform android
```

3. **Configurar en Play Console**:
   - Subir el AAB generado
   - Completar información de la tienda
   - Configurar precios y distribución
   - Enviar para revisión

## 🎨 Personalización

### Colores y Temas

Los colores principales se pueden modificar en cada pantalla:
- Gradiente principal: `#6366f1` a `#8b5cf6`
- Color de éxito: `#10b981`
- Color de error: `#ef4444`
- Color de advertencia: `#f59e0b`

### Preguntas

Las preguntas están hardcodeadas en `QuizScreen.tsx`. Para una app de producción, se recomienda:
- Integrar con una API de preguntas
- Implementar base de datos local
- Agregar más categorías y dificultades

## 📊 Métricas y Analytics

Para una app de producción, considera agregar:
- Firebase Analytics
- Crashlytics
- Métricas de uso
- Sistema de puntuación global

## 🔧 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run android` - Ejecuta en Android
- `npm run ios` - Ejecuta en iOS
- `npm run web` - Ejecuta en web
- `npm run build` - Construye para producción
- `eas build` - Construye con EAS
- `eas submit` - Sube a las tiendas

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Para soporte o preguntas, contacta a través de:
- Email: soporte@triviamaster.com
- GitHub Issues: [Crear un issue](https://github.com/tu-usuario/trivia-app/issues)

---

¡Disfruta creando y jugando trivias! 🎉

