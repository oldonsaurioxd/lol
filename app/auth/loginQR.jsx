import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { QrCode, Monitor, Power, Search, ArrowLeft, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function LoginQR() {
  const navigation = useNavigation();
  const [isScanning, setIsScanning] = useState(false);

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate QR scanning
    setTimeout(() => {
      setIsScanning(false);
      Alert.alert('QR Escaneado', 'Código QR procesado exitosamente');
    }, 3000);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleSync = () => {
    console.log('Sync button pressed');
  };

  const handleCloseApp = () => {
    console.log('Close app button pressed');
  };

  const handleConsultProduct = () => {
    console.log('Consult product button pressed');
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center justify-between p-4">
        <TouchableOpacity 
          onPress={handleSync}
          className="items-center"
        >
          <Monitor size={32} color="white" />
          <Text className="text-white font-bold text-lg mt-2">SINCRONIZAR</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={handleGoBack}
          className="items-center"
        >
          <ArrowLeft size={32} color="white" />
          <Text className="text-white font-bold text-lg mt-2">VOLVER</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 justify-center px-6 py-4">
        <View className="bg-white rounded-3xl p-10 shadow-lg flex-1  justify-center">
          {/* Logo Image */}
          <View className="items-center mb-10">
            <Image 
              source={require('../../assets/ailow.png')}
              className="w-48 h-24"
              resizeMode="contain"
            />
          </View>

          {/* QR Scanner Area */}
          <View className="items-center mb-8">
            <View className={`w-48 h-48 rounded-3xl border-4 border-dashed items-center justify-center mb-6 ${
              isScanning ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-gray-50'
            }`}>
              {isScanning ? (
                <View className="items-center">
                  <View className="w-16 h-16 bg-green-500 rounded-full items-center justify-center mb-4 animate-pulse">
                    <QrCode size={32} color="white" />
                  </View>
                  <Text className="text-green-600 font-semibold">Escaneando...</Text>
                </View>
              ) : (
                <View className="items-center">
                  <Camera size={48} color="#6b7280" />
                  <Text className="text-gray-500 font-semibold mt-4 text-center">
                    Toque para escanear{'\n'}código QR
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Scan Button */}
          <TouchableOpacity
            onPress={handleStartScan}
            disabled={isScanning}
            className={`p-5 rounded-xl flex-row items-center justify-center ${
              isScanning ? 'bg-gray-300' : 'bg-green-500'
            }`}
          >
            <QrCode size={26} color="white" />
            <Text className="text-white font-bold text-xl ml-3">
              {isScanning ? 'ESCANEANDO...' : 'ESCANEAR QR'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between p-4">
        <TouchableOpacity 
          onPress={handleCloseApp}
          className="items-center"
        >
          <Power size={24} color="white" />
          <Text className="text-white text-sm mt-1">CERRAR</Text>
          <Text className="text-white text-sm">APLICACIÓN</Text>
        </TouchableOpacity>
        
        <Text className="text-white text-xs self-end">Versión ST1.4.0</Text>
        
        <TouchableOpacity 
          onPress={handleConsultProduct}
          className="items-center"
        >
          <Search size={24} color="white" />
          <Text className="text-white text-sm mt-1">CONSULTAR</Text>
          <Text className="text-white text-sm">PRODUCTO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}