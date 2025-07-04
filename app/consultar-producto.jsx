import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { ArrowLeft, QrCode } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import ManualCodeInput from './components/ManualCodeInput';

export default function ConsultarProducto() {
  const router = useRouter();
  const [showManualInput, setShowManualInput] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleGoBack = () => {
    router.back();
  };

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate QR scanning
    setTimeout(() => {
      setIsScanning(false);
      // Navigate to product info with scanned data
      router.push({
        pathname: '/product-info',
        params: { 
          productCode: 'QR123456',
          scannedContainer: true,
          containerAmount: '25 kg'
        }
      });
    }, 3000);
  };

  const handleManualInput = (code) => {
    setShowManualInput(false);
    if (code) {
      // Navigate to product info with manual input
      router.push({
        pathname: '/product-info',
        params: { 
          productCode: code,
          scannedContainer: false
        }
      });
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full justify-between">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center p-4 pb-0">
        <TouchableOpacity 
          onPress={handleGoBack}
          className="items-center"
        >
          <ArrowLeft size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">VOLVER</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="justify-around px-6 py-4 h-[90%]">
        <View className="bg-white rounded-3xl p-6 shadow-lg flex-1 justify-center">
          {/* Logo Image */}
          <View className="items-center mb-8 max-h-[200px]">
            <Image 
              source={require('../assets/ailow.png')}
              className="max-w-[200px] max-h-20"
              resizeMode="contain"
            />
          </View>

          {/* Title */}
          <View className="items-center mb-8">
            <Text className="text-2xl font-bold text-gray-800 text-center">
              ESCANEE EL CÓDIGO QR
            </Text>
          </View>

          {/* QR Scanner Area */}
          <View className="items-center mb-8 flex-1 justify-center">
            <TouchableOpacity
              onPress={handleStartScan}
              disabled={isScanning}
              className="items-center"
            >
              <Image 
                source={require('../assets/scancode.png')}
                className="w-48 h-48 mb-6"
                resizeMode="contain"
              />
              {isScanning && (
                <View className="absolute inset-0 bg-green-500/20 rounded-3xl items-center justify-center">
                  <View className="w-16 h-16 bg-green-500 rounded-full items-center justify-center animate-pulse">
                    <QrCode size={32} color="white" />
                  </View>
                  <Text className="text-green-600 font-bold text-lg mt-4">
                    Escaneando...
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View className="flex-row justify-center space-x-6">
            <TouchableOpacity
              onPress={handleCancel}
              className="bg-gray-200 p-4 rounded-xl flex-1 max-w-[40%]"
            >
              <Text className="text-gray-700 font-bold text-lg text-center">
                CANCELAR
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowManualInput(true)}
              className="bg-blue-500 p-4 rounded-xl flex-1 max-w-[40%]"
            >
              <Text className="text-white font-bold text-lg text-center">
                INGRESAR CÓDIGO
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom spacer */}
      <View className="h-16" />

      {/* Manual Input Modal */}
      <ManualCodeInput
        visible={showManualInput}
        onClose={() => setShowManualInput(false)}
        onConfirm={handleManualInput}
      />
    </SafeAreaView>
  );
}