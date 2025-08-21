"use client"

import { SafeAreaView, StatusBar, View, Text, Dimensions } from "react-native"
import { BackButton } from "../buttons/BackButton"
import { SyncButton } from "../buttons/SyncButton"
import { LogoutButton } from "../buttons/LogoutButton"
import { PowerOffButton } from "../buttons/PowerOffButton"
import { SearchButton } from "../buttons/SearchButton"
import { colors } from "../../constants/colors"

export const MainLayout = ({
  children,
  title,
  subtitle,
  showBackButton = false,
  showSyncButton = false,
  showLogoutButton = false,
  showSearchButton = false,
  onBackPress,
}) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes
  const padding = Math.min(width * 0.02, height * 0.025)
  const borderPadding = Math.min(width * 0.008, height * 0.01)
  const titleFontSize = minDimension * 0.035
  const subtitleFontSize = minDimension * 0.022

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.brand.green, padding: borderPadding }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand.green} />

      {/* Green border area with buttons */}
      <View className="flex-1">
        {/* Top buttons */}
        <View className="flex-row justify-between items-center" style={{ padding }}>
          {/* Top Left - Back button */}
          <View style={{ width: width * 0.25 }}>{showBackButton && <BackButton onPress={onBackPress} />}</View>

          {/* Top Right - Sync or Logout button */}
          <View style={{ width: width * 0.3 }} className="items-end">
            {showSyncButton && <SyncButton />}
            {showLogoutButton && !showSyncButton && <LogoutButton />}
          </View>
        </View>

        {/* White content box with shadow */}
        <View
          className="flex-1 bg-white rounded-2xl shadow-lg"
          style={{
            marginHorizontal: borderPadding * 2,
            marginBottom: borderPadding,
          }}
        >
          {/* Title section */}
          {(title || subtitle) && (
            <View className="items-center border-b border-gray-200" style={{ padding }}>
              {title && (
                <Text className="font-bold text-gray-800" style={{ fontSize: titleFontSize }}>
                  {title}
                </Text>
              )}
              {subtitle && (
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: subtitleFontSize,
                    marginTop: height * 0.005,
                  }}
                >
                  {subtitle}
                </Text>
              )}
            </View>
          )}

          {children}
        </View>

        {/* Bottom buttons */}
        <View className="flex-row justify-between items-center" style={{ padding }}>
          {/* Bottom Left - Power button */}
          <PowerOffButton />

          {/* Bottom Right - Search button */}
          {showSearchButton && <SearchButton />}
        </View>
      </View>
    </SafeAreaView>
  )
}
