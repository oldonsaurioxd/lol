# 🌱 AgroInventario

**AgroInventario** es una aplicación móvil diseñada para facilitar la gestión y el control de inventarios agrícolas. Permite a los usuarios registrar, consultar y actualizar información sobre productos, insumos y existencias de manera sencilla y eficiente desde cualquier lugar.

---

## 📋 Requisitos Previos

Actualmente, la aplicación utiliza una **API backend simple en Go** para la autenticación en la pantalla de inicio de sesión. Por lo tanto, es **necesario** tener el servidor de Go en ejecución antes de iniciar la aplicación.

### 1. Inicia el Servidor de Go

Asegúrate de que tienes Go instalado en tu máquina. Navega a la carpeta de tu proyecto de backend y ejecuta el siguiente comando en la terminal para iniciar el servidor.
El repositorio del proyecto es 'agroinventario-balance-app-endpoint'

```bash
go run main.go
```

El servidor se iniciará en el puerto **8080** y gestionará las llamadas de la API para la autenticación.

---

## 🚀 Desarrollo

Sigue estos pasos para instalar las dependencias y ejecutar la aplicación en Expo:

### 1. Instala las dependencias

Se puede ocupar 'pnpm' o 'npx' dependiendo del manager que se tenga instalado

```bash
pnpm install
```

### 2. Inicia la aplicación con Expo

```bash
pnpm expo start
```

Esto abrirá el panel de Expo en tu navegador. Desde ahí podrás ejecutar la app en un emulador o en tu dispositivo móvil usando la app de **Expo Go**.

---

## 📱 Instalación en Dispositivos

### Android

1. Instala **Expo Go** desde Google Play Store

2. Escanea el código QR que aparece en la terminal o navegador

3. La aplicación se cargará automáticamente

### iOS

1. Instala **Expo Go** desde App Store

2. Escanea el código QR con la cámara del iPhone o desde la app Expo Go

3. La aplicación se cargará automáticamente

---

## 🔧 Scripts Disponibles

```bash
# Desarrollo
pnpm expo start              # Inicia el servidor de desarrollo
pnpm expo start --clear      # Inicia limpiando la cache

# Build
pnpm expo build:android      # Build para Android
pnpm expo build:ios          # Build para iOS

# Utilidades
pnpm expo doctor            # Diagnóstico del proyecto
pnpm expo install           # Instala dependencias compatibles
