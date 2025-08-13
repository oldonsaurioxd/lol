# 🌱 AgroInventario 

**AgroInventario** es una aplicación móvil diseñada para facilitar la gestión y el control de inventarios agrícolas. Permite a los usuarios registrar, consultar y actualizar información sobre productos, insumos y existencias de manera sencilla y eficiente desde cualquier lugar.

## 📋 Requisitos Previos

Actualmente, la aplicación utiliza **datos simulados (mock data)** para todas las funcionalidades, por lo que **no es necesario** tener la API backend en ejecución para el desarrollo y testing de la aplicación.

## 🚀 Desarrollo

Sigue estos pasos para instalar las dependencias y ejecutar la aplicación en Expo:

### 1. Instala las dependencias
\`\`\`bash
pnpm install
\`\`\`

### 2. Inicia la aplicación con Expo
\`\`\`bash
pnpm expo start
\`\`\`

Esto abrirá el panel de Expo en tu navegador. Desde ahí podrás ejecutar la app en un emulador o en tu dispositivo móvil usando la app de **Expo Go**.

## 📱 Instalación en Dispositivos

### Android
1. Instala **Expo Go** desde Google Play Store
2. Escanea el código QR que aparece en la terminal o navegador
3. La aplicación se cargará automáticamente

### iOS
1. Instala **Expo Go** desde App Store
2. Escanea el código QR con la cámara del iPhone o desde la app Expo Go
3. La aplicación se cargará automáticamente

\`\`\`

## 🔧 Scripts Disponibles

\`\`\`bash
# Desarrollo
pnpm expo start              # Inicia el servidor de desarrollo
pnpm expo start --clear      # Inicia limpiando la cache

# Build
pnpm expo build:android      # Build para Android
pnpm expo build:ios          # Build para iOS

# Utilidades
pnpm expo doctor            # Diagnóstico del proyecto
pnpm expo install           # Instala dependencias compatibles
\`\`\`


