import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StatusBar } from 'react-native';
import { styled } from 'nativewind';
import { Link } from 'expo-router'; // Assuming you might want to navigate away on success

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledImage = styled(Image);

const LoginScreen = () => {
  return (
    <StyledView className="flex-1 items-center justify-center bg-green-50 p-6">
      <StatusBar barStyle="dark-content" />

      <StyledView className="absolute top-16 left-6 flex-row items-center">
        <StyledImage
          source={{ uri: 'https://via.placeholder.com/50x50/22c55e/ffffff?Text=Logo' }}
          className="h-12 w-12 mr-3 rounded-full"
        />
        <StyledText className="text-3xl font-bold text-green-700">Company Name</StyledText>
      </StyledView>

      <StyledView className="w-full max-w-sm bg-white p-8 rounded-xl shadow-2xl">
        <StyledText className="text-4xl font-bold text-center text-green-600 mb-8">
          Login
        </StyledText>

        <StyledView className="mb-5">
          <StyledText className="text-sm font-semibold text-gray-700 mb-1 ml-1">Username</StyledText>
          <StyledTextInput
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 sm:text-sm"
            placeholder="Enter your username"
            placeholderTextColor="#9ca3af" // gray-400
          />
        </StyledView>

        <StyledView className="mb-6">
          <StyledText className="text-sm font-semibold text-gray-700 mb-1 ml-1">Password</StyledText>
          <StyledTextInput
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 sm:text-sm"
            placeholder="Enter your password"
            placeholderTextColor="#9ca3af" // gray-400
            secureTextEntry
          />
        </StyledView>

        <StyledTouchableOpacity className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg shadow-md active:bg-green-800">
          <StyledText className="text-white text-center font-semibold text-lg">
            Sign In
          </StyledText>
        </StyledTouchableOpacity>

        <StyledView className="mt-6 items-center">
          <StyledText className="text-sm text-gray-600 mb-2">Or</StyledText>
          <StyledTouchableOpacity className="w-full flex-row items-center justify-center py-3 px-4 border border-green-300 rounded-lg bg-white hover:bg-green-50 active:bg-green-100">
            {/* Placeholder for QR Code Icon - Using a simple text for now */}
            {/* You can replace this with an actual Icon component if you have one installed e.g. from expo/vector-icons */}
            <StyledText className="text-green-500 text-xl mr-2">▣</StyledText>
            <StyledText className="text-green-700 font-medium">
              Sign in with QR code
            </StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>

      {/* Example of navigation, you can remove or adapt it */}
      {/* <Link href="/home" asChild>
        <StyledTouchableOpacity className="mt-8">
          <StyledText className="text-green-600">Go to Home (Test Link)</StyledText>
        </StyledTouchableOpacity>
      </Link> */}

    </StyledView>
  );
};

export default LoginScreen;
