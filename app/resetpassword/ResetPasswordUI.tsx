import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';
import { useFonts } from 'expo-font';
import { useNavigation, useRouter } from 'expo-router';

export default function ResetPasswordUI() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const router = useRouter();

  // Update dimensions on orientation change
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const { width, height } = dimensions;
  const statusBarHeight = StatusBar.currentHeight || 0;
  const availableHeight = height - statusBarHeight;

  // Comprehensive screen categorization
  const isVerySmallScreen = width < 320; // iPhone 5/SE (1st gen)
  const isSmallScreen = width >= 320 && width < 375; // iPhone 6/7/8
  const isMediumScreen = width >= 375 && width < 414; // iPhone 6+/7+/8+
  const isLargeScreen = width >= 414 && width < 768; // iPhone Pro Max, large Android
  const isTablet = width >= 768 && width < 1024; // iPad, Android tablets
  const isLargeTablet = width >= 1024; // iPad Pro, large tablets
  const isLandscape = width > height;

  // Ultra-responsive sizing system
  const getResponsiveValue = (verySmall: number, small: number, medium: number, large: number, tablet: number, largeTablet: number) => {
    if (isVerySmallScreen) return verySmall;
    if (isSmallScreen) return small;
    if (isMediumScreen) return medium;
    if (isLargeScreen) return large;
    if (isTablet) return tablet;
    if (isLargeTablet) return largeTablet;
    return medium; // fallback
  };

  // Dynamic container sizing
  const getContainerMaxWidth = () => {
    if (isVerySmallScreen) return width * 0.95;
    if (isSmallScreen) return width * 0.92;
    if (isMediumScreen) return width * 0.9;
    if (isLargeScreen) return width * 0.88;
    if (isTablet) return isLandscape ? 600 : 500;
    if (isLargeTablet) return isLandscape ? 700 : 600;
    return width * 0.9;
  };

  // Responsive spacing and dimensions
  const horizontalPadding = getResponsiveValue(12, 16, 20, 24, 32, 40);
  const verticalSpacing = getResponsiveValue(16, 20, 24, 28, 32, 36);
  const inputHeight = getResponsiveValue(48, 52, 56, 60, 64, 68);
  const buttonHeight = getResponsiveValue(44, 48, 52, 56, 60, 64);
  const iconSize = getResponsiveValue(20, 22, 24, 26, 28, 32);
  const backButtonSize = getResponsiveValue(40, 44, 48, 52, 56, 60);

  // Validation logic
  const isLongEnough = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);
  const isMatch = password === confirmPassword && confirmPassword.length > 0;
  const isValid = isLongEnough && hasUpperCase && hasSpecialChar && isMatch;

  const getRequirementColor = (isRequirementValid: boolean) => {
    if (password.length === 0) return 'text-gray-500';
    return isRequirementValid ? 'text-green-600' : 'text-gray-500';
  };

  const getProgressBarColor = (requirement: boolean) => {
    return requirement ? 'bg-green-500' : 'bg-gray-300';
  };

  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  // Dynamic header padding based on platform and orientation
  const getHeaderPadding = () => {
    const basePadding = Platform.OS === 'ios' ?
      (isLandscape ? 8 : 14) :
      (isLandscape ? 6 : 10);

    if (isVerySmallScreen) return basePadding - 2;
    if (isLargeTablet) return basePadding + 4;
    return basePadding;
  };

  // Responsive text sizes
  const getTitleSize = () => {
    if (isVerySmallScreen) return 18;
    if (isSmallScreen) return 20;
    if (isMediumScreen) return 24;
    if (isLargeScreen) return 26;
    if (isTablet) return 28;
    if (isLargeTablet) return 32;
    return 24;
  };

  const getSubtitleSize = () => {
    if (isVerySmallScreen) return 12;
    if (isSmallScreen) return 14;
    if (isMediumScreen) return 16;
    if (isLargeScreen) return 17;
    if (isTablet) return 18;
    if (isLargeTablet) return 20;
    return 16;
  };

  const getInputTextSize = () => {
    if (isVerySmallScreen) return 14;
    if (isSmallScreen) return 15;
    if (isMediumScreen) return 16;
    if (isLargeScreen) return 17;
    if (isTablet) return 18;
    if (isLargeTablet) return 20;
    return 16;
  };

  const getRequirementTextSize = () => {
    if (isVerySmallScreen) return 11;
    if (isSmallScreen) return 12;
    if (isMediumScreen) return 13;
    if (isLargeScreen) return 14;
    if (isTablet) return 15;
    if (isLargeTablet) return 16;
    return 13;
  };

  // Progress bar responsive width
  const getProgressBarWidth = () => {
    const availableWidth = getContainerMaxWidth() - (horizontalPadding * 4);
    const barWidth = Math.max((availableWidth) / 4 - 8, 40);
    return Math.min(barWidth, 100); // Cap at 100px for very large screens
  };

  // Footer height calculation
  const getFooterHeight = () => {
    const baseHeight = isLandscape ?
      Math.max(availableHeight * 0.12, 60) :
      Math.max(availableHeight * 0.18, 80);

    if (isVerySmallScreen) return Math.min(baseHeight, 120);
    if (isLargeTablet) return Math.min(baseHeight, 400);
    return Math.min(baseHeight, 300);
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        className="flex-grow"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          minHeight: availableHeight,
        }}
        keyboardShouldPersistTaps="handled">

        {/* Header with Back Button, Title and Subtitle */}
        <View
          className="pb-6"
          style={{
            paddingTop: getHeaderPadding(),
            paddingHorizontal: horizontalPadding,
            paddingBottom: verticalSpacing * 0.8,
          }}>

          <View className="flex-row items-center justify-between">
            {/* Back Button */}
            <TouchableOpacity
              className="p-2"
              style={{
                width: backButtonSize,
                height: backButtonSize,
                justifyContent: 'center',
                alignItems: 'center',
              }} onPress={()=> router.replace('/resetpassword/ResetPasswordEmail')}>
              <Ionicons
                name="arrow-back"
                size={iconSize}
                color="black"
              />
            </TouchableOpacity>

            {/* Title - Centered with PoetsenOne font */}
            <View className="items-center flex-1">
              <Text
                className="text-center text-black"
                style={{
                  fontFamily: 'PoetsenOne-Regular',
                  fontSize: getTitleSize(),
                  letterSpacing: 0.5,
                  lineHeight: getTitleSize() * 1.2,
                }}
                numberOfLines={isVerySmallScreen ? 2 : 1}
                adjustsFontSizeToFit={isVerySmallScreen}>
                Create new password
              </Text>
            </View>

            {/* Spacer for balance */}
            <View style={{ width: backButtonSize }} />
          </View>

          {/* Subtitle Section */}
          <View
            className="mt-3"
            style={{
              paddingHorizontal: isTablet ? 24 : isVerySmallScreen ? 4 : 12,
              marginTop: verticalSpacing * 0.5,
            }}>
            <Text
              className="text-center text-gray-500"
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getSubtitleSize(),
                lineHeight: getSubtitleSize() * 1.4,
              }}>
              Your new password must be different from previous used passwords.
            </Text>
          </View>
        </View>

        {/* Main Content Container */}
        <View
          className="self-center flex-1 w-full"
          style={{
            maxWidth: getContainerMaxWidth(),
            paddingHorizontal: horizontalPadding,
          }}>

          {/* Password Input */}
          <View style={{ marginBottom: verticalSpacing * 0.6 }}>
            <View className="relative">
              <TextInput
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                placeholder="Create new password *"
                placeholderTextColor="#9CA3AF"
                className="w-full bg-white border border-gray-300 rounded-lg"
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: getInputTextSize(),
                  height: inputHeight,
                  paddingHorizontal: horizontalPadding * 0.8,
                  paddingRight: inputHeight,
                }}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-0"
                style={{
                  top: 0,
                  width: inputHeight,
                  height: inputHeight,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Ionicons
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={iconSize}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
            <Text
              className="mt-1 ml-1 text-gray-500"
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getRequirementTextSize(),
              }}>
              Must be at least 8 characters.
            </Text>
          </View>

          {/* Confirm Password Input */}
          <View style={{ marginBottom: verticalSpacing }}>
            <View className="relative">
              <TextInput
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm password *"
                placeholderTextColor="#9CA3AF"
                className="w-full bg-white border border-gray-300 rounded-lg"
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: getInputTextSize(),
                  height: inputHeight,
                  paddingHorizontal: horizontalPadding * 0.8,
                  paddingRight: inputHeight,
                }}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-0"
                style={{
                  top: 0,
                  width: inputHeight,
                  height: inputHeight,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-off' : 'eye'}
                  size={iconSize}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
            <Text
              className="mt-1 ml-1 text-gray-500"
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getRequirementTextSize(),
              }}>
              Both passwords must match.
            </Text>
          </View>

          {/* Validation Requirements */}
          <View style={{ marginBottom: verticalSpacing * 0.8 }}>
            <Text
              className="mb-3 font-semibold text-gray-700"
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: getInputTextSize(),
                lineHeight: getInputTextSize() * 1.3,
              }}>
              Your password must meet the following requirements:
            </Text>

            <View>
              {/* Requirement 1 */}
              <View className="flex-row items-start mb-3">
                <Text
                  className={`mr-2 ${getRequirementColor(isLongEnough)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                  }}>
                  •
                </Text>
                <Text
                  className={`flex-1 ${getRequirementColor(isLongEnough)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                    lineHeight: getRequirementTextSize() * 1.4,
                  }}>
                  Password must be at least 8 characters long.
                </Text>
              </View>

              {/* Requirement 2 */}
              <View className="flex-row items-start mb-3">
                <Text
                  className={`mr-2 ${getRequirementColor(hasUpperCase)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                  }}>
                  •
                </Text>
                <Text
                  className={`flex-1 ${getRequirementColor(hasUpperCase)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                    lineHeight: getRequirementTextSize() * 1.4,
                  }}>
                  Password must contain at least one uppercase letter (A–Z).
                </Text>
              </View>

              {/* Requirement 3 */}
              <View className="flex-row items-start mb-0">
                <Text
                  className={`mr-2 ${getRequirementColor(hasSpecialChar)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                  }}>
                  •
                </Text>
                <Text
                  className={`flex-1 ${getRequirementColor(hasSpecialChar)}`}
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getRequirementTextSize(),
                    lineHeight: getRequirementTextSize() * 1.4,
                  }}>
                  Password must include at least one special character (!@#$%^&*).
                </Text>
              </View>
            </View>
          </View>

          {/* Progress Indicator */}
          <View
            className="flex-row justify-center mb-6"
            style={{
              paddingHorizontal: isTablet ? 60 : isVerySmallScreen ? 20 : 40,
              marginBottom: verticalSpacing,
            }}>
            <View
              className={`mr-2 h-1 rounded-sm ${getProgressBarColor(isLongEnough)}`}
              style={{ width: getProgressBarWidth() }}
            />
            <View
              className={`mr-2 h-1 rounded-sm ${getProgressBarColor(hasUpperCase)}`}
              style={{ width: getProgressBarWidth() }}
            />
            <View
              className={`mr-2 h-1 rounded-sm ${getProgressBarColor(hasSpecialChar)}`}
              style={{ width: getProgressBarWidth() }}
            />
            <View
              className={`h-1 rounded-sm ${getProgressBarColor(isMatch)}`}
              style={{ width: getProgressBarWidth() }}
            />
          </View>

          {/* Reset Button */}
          <TouchableOpacity
            disabled={!isValid}
            className="w-full overflow-hidden rounded-xl"
            style={{
              height: buttonHeight,
              opacity: isValid ? 1 : 0.5,
              marginBottom: verticalSpacing,
            }} onPress={() => router.replace('resetpassword/SuccessResetPasswordUI')}>
            <LinearGradient
              colors={['#008262', '#003325']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flex: 1,
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
                height: buttonHeight,
              }}>
              <Text
                className="font-semibold text-white"
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: getInputTextSize(),
                }}>
                Reset password
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer Section - Ultra-responsive image */}
      <View className="items-center justify-end mt-auto">
        <View
          style={{
            width: '110%',
            height: getFooterHeight(),
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
          <Image
            source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
            style={{
              width: '100%',
              height: '100%',
            }}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
}
