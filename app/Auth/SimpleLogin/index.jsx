"use client"

import { useState, useRef } from "react"
import { View, TouchableOpacity, Dimensions, Text, TextInput } from "react-native"
import { User, Lock, AlertCircle, Eye, EyeOff } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../../components/headers/PageTitleWithLogo"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { useLoginMutation } from "../../../presentation/auth/useAuthQueries"
import { routes } from "../../../constants/routes"

export default function SimpleLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState("")

  const usernameInputRef = useRef(null)
  const passwordInputRef = useRef(null)

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const loginMutation = useLoginMutation()

  const handleLogin = () => {
    if (!username.trim()) {
      setLoginError("Por favor ingrese su usuario")
      return
    }

    if (!password.trim()) {
      setLoginError("Por favor ingrese su contraseña")
      return
    }

    setLoginError("")

    loginMutation.mutate(
      { userId: username.trim(), password: password.trim() },
      {
        onSuccess: (response) => {
          if (response.success) {
            router.push(routes.MAIN_MENU)
          } else {
            setLoginError(response.error || "Contraseña incorrecta")
          }
        },
        onError: (error) => {
          setLoginError(error.message || "Error de conexión. Intente nuevamente.")
          console.error("Login error:", error)
        },
      },
    )
  }

  const focusUsernameInput = () => {
    usernameInputRef.current?.focus()
  }

  const focusPasswordInput = () => {
    passwordInputRef.current?.focus()
  }

  // Calculate responsive sizes with maximum limits to prevent overflow
  const contentPadding = Math.min(width * 0.04, 20)
  const inputMarginBottom = Math.min(height * 0.025, 20)
  const buttonSpacing = Math.min(height * 0.02, 16)
  const iconSize = Math.min(minDimension * 0.03, 20)
  const inputPadding = Math.min(minDimension * 0.02, 16)
  const errorIconSize = Math.min(minDimension * 0.025, 18)
  const errorFontSize = Math.min(minDimension * 0.02, 14)
  const errorBoxHeight = Math.min(height * 0.06, 50) // Fixed height for error box

  return (
    <MainLayout showSearchButton={false}>
      <View className="flex-1">
        <PageTitleWithLogo title="INICIAR SESIÓN" logoSize="large" />

        <View className="flex-1 items-center justify-center" style={{ padding: contentPadding }}>
          {/* Username Input */}
          <TouchableOpacity
            onPress={focusUsernameInput}
            activeOpacity={0.7}
            className="w-full border-2 rounded-2xl flex-row items-center bg-white border-gray-400"
            style={{
              padding: inputPadding,
              marginBottom: inputMarginBottom,
              maxWidth: width - 60, // Prevent overflow
            }}
          >
            <User size={iconSize} color="#6b7280" />
            <TextInput
              ref={usernameInputRef}
              value={username}
              onChangeText={setUsername}
              placeholder="Usuario o Email"
              placeholderTextColor="#9ca3af"
              className="flex-1 text-gray-800 ml-4"
              style={{ height: 35 }} // Fixed height
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loginMutation.isPending}
            />
          </TouchableOpacity>

          {/* Password Input */}
          <TouchableOpacity
            onPress={focusPasswordInput}
            activeOpacity={0.7}
            className="w-full border-2 rounded-2xl flex-row items-center bg-white border-gray-400"
            style={{
              padding: inputPadding,
              marginBottom: inputMarginBottom,
              maxWidth: width - 60, // Prevent overflow
            }}
          >
            <Lock size={iconSize} color="#6b7280" />
            <TextInput
              ref={passwordInputRef}
              value={password}
              onChangeText={setPassword}
              placeholder="Contraseña"
              placeholderTextColor="#9ca3af"
              className="flex-1 text-gray-800 ml-4"
              style={{ height: 35 }} // Fixed height
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loginMutation.isPending}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              className="ml-2 p-2"
              disabled={loginMutation.isPending}
            >
              {showPassword ? <EyeOff size={iconSize} color="#6b7280" /> : <Eye size={iconSize} color="#6b7280" />}
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Reserved Error Space - Always takes up space */}
          <View
            className="w-full rounded-2xl flex-row items-center justify-center"
            style={{
              height: errorBoxHeight,
              marginBottom: buttonSpacing,
              backgroundColor: loginError ? "#fef2f2" : "transparent",
              borderWidth: loginError ? 1 : 0,
              borderColor: loginError ? "#fecaca" : "transparent",
              padding: loginError ? 16 : 0,
              maxWidth: width - 60, // Prevent overflow
            }}
          >
            {loginError && (
              <>
                <AlertCircle size={errorIconSize} color="#ef4444" />
                <Text className="text-red-700 ml-3 flex-1" style={{ fontSize: errorFontSize }}>
                  {loginError}
                </Text>
              </>
            )}
          </View>

          {/* Login Button */}
          <View className="w-full" style={{ maxWidth: width - 60 }}>
            <PrimaryButton
              title="Ingresar"
              onPress={handleLogin}
              disabled={!username.trim() || !password.trim()}
              loading={loginMutation.isPending}
              fullWidth
              size="large"
            />
          </View>
        </View>
      </View>
    </MainLayout>
  )
}
