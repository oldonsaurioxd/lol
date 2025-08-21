"use client"

import { StatusBar, View, Text, Dimensions } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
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
  showSearchButton = true,
  onBackPress,
}) => {
  const insets = useSafeAreaInsets()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes - Made buttons bigger
  const iconSize = minDimension * 0.04 // Increased from 0.025 to 0.04
  const fontSize = minDimension * 0.025 // Increased from 0.018 to 0.025
  const padding = Math.min(width * 0.025, height * 0.03) // Increased padding
  const borderPadding = Math.min(width * 0.01, height * 0.015) // Increased border padding
  const titleFontSize = minDimension * 0.035 // 3.5% for titles
  const subtitleFontSize = minDimension * 0.022 // 2.2% for subtitles

  return (
    <View
      className="flex-1"
      style={{
        backgroundColor: colors.brand.green,
        paddingLeft: Math.max(insets.left, borderPadding),
        paddingRight: Math.max(insets.right, borderPadding),
      }}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.brand.green} />

      {/* Green border area with buttons */}
      <View className="flex-1">
        {/* Top buttons */}
        <View className="flex-row justify-between items-center" style={{ padding }}>
          {/* Top Left - Back button */}
          <View style={{ width: width * 0.3 }}>{showBackButton && <BackButton onPress={onBackPress} />}</View>

          {/* Top Right - Sync or Logout button */}
          <View style={{ width: width * 0.35 }} className="items-end">
            {showSyncButton && <SyncButton />}
            {showLogoutButton && !showSyncButton && <LogoutButton />}
          </View>
        </View>

        {/* White content box with shadow - Made smaller */}
        <View
          className="flex-1 bg-white rounded-2xl shadow-lg"
          style={{
            marginHorizontal: borderPadding * 3, // Increased margin to make content box smaller
            marginBottom: borderPadding * 2,
            marginTop: borderPadding,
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
    </View>
  )
}
