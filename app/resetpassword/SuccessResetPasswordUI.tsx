import React from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Enhanced device categorization
const DEVICE_TYPES = {
  VERY_SMALL: 'very_small', // width <= 320 (iPhone SE 1st gen)
  SMALL: 'small', // width <= 375 (iPhone SE 2nd/3rd, iPhone 12 mini)
  MEDIUM: 'medium', // width <= 414 (iPhone 6/7/8 Plus, iPhone 11/12/13/14)
  LARGE: 'large', // width <= 430 (iPhone 12/13/14 Pro Max)
  TABLET: 'tablet', // width >= 768 (iPad, Android tablets)
  LARGE_TABLET: 'large_tablet', // width >= 1024 (iPad Pro, large tablets)
};

// Enhanced device detection
const getDeviceType = () => {
  if (width <= 320) return DEVICE_TYPES.VERY_SMALL;
  if (width <= 375) return DEVICE_TYPES.SMALL;
  if (width <= 414) return DEVICE_TYPES.MEDIUM;
  if (width <= 430) return DEVICE_TYPES.LARGE;
  if (width >= 1024) return DEVICE_TYPES.LARGE_TABLET;
  if (width >= 768) return DEVICE_TYPES.TABLET;
  return DEVICE_TYPES.MEDIUM;
};

const deviceType = getDeviceType();
const isTablet = deviceType === DEVICE_TYPES.TABLET || deviceType === DEVICE_TYPES.LARGE_TABLET;
const isLandscape = width > height;

// Enhanced responsive scaling with better curve
const getResponsiveFontSize = (size: number) => {
  const baseWidth = 375; // iPhone X base width
  const scale = width / baseWidth;

  // Device-specific scaling factors
  const scalingFactors = {
    [DEVICE_TYPES.VERY_SMALL]: { min: 0.8, max: 0.9 },
    [DEVICE_TYPES.SMALL]: { min: 0.85, max: 0.95 },
    [DEVICE_TYPES.MEDIUM]: { min: 0.9, max: 1.0 },
    [DEVICE_TYPES.LARGE]: { min: 0.95, max: 1.05 },
    [DEVICE_TYPES.TABLET]: { min: 1.0, max: 1.4 },
    [DEVICE_TYPES.LARGE_TABLET]: { min: 1.2, max: 1.6 },
  };

  const factor = scalingFactors[deviceType];
  const scaledSize = size * scale;

  // Apply min/max constraints
  return Math.max(Math.min(scaledSize, size * factor.max), size * factor.min);
};

// Enhanced responsive width/height with better scaling
const getResponsiveWidth = (percentage: number) => {
  const basePercentage = isTablet ? Math.min(percentage * 0.8, 90) : percentage;
  return (width * basePercentage) / 100;
};

const getResponsiveHeight = (percentage: number) => {
  const basePercentage = isTablet ? Math.min(percentage * 0.9, 85) : percentage;
  return (height * basePercentage) / 100;
};

// Enhanced spacing system
const getSpacing = (base: number) => {
  const spacingMultipliers = {
    [DEVICE_TYPES.VERY_SMALL]: 0.7,
    [DEVICE_TYPES.SMALL]: 0.8,
    [DEVICE_TYPES.MEDIUM]: 1.0,
    [DEVICE_TYPES.LARGE]: 1.05,
    [DEVICE_TYPES.TABLET]: 1.3,
    [DEVICE_TYPES.LARGE_TABLET]: 1.5,
  };

  return Math.round(base * spacingMultipliers[deviceType]);
};

// Enhanced image sizing with aspect ratio consideration
const getImageSize = () => {
  const aspectRatio = width / height;
  const isNarrowScreen = aspectRatio < 0.5; // Very tall screens

  let baseWidth, baseHeight;

  switch (deviceType) {
    case DEVICE_TYPES.VERY_SMALL:
      baseWidth = isNarrowScreen ? 65 : 70;
      break;
    case DEVICE_TYPES.SMALL:
      baseWidth = isNarrowScreen ? 70 : 75;
      break;
    case DEVICE_TYPES.MEDIUM:
      baseWidth = isNarrowScreen ? 75 : 80;
      break;
    case DEVICE_TYPES.LARGE:
      baseWidth = isNarrowScreen ? 80 : 85;
      break;
    case DEVICE_TYPES.TABLET:
      baseWidth = isLandscape ? 35 : 45;
      break;
    case DEVICE_TYPES.LARGE_TABLET:
      baseWidth = isLandscape ? 30 : 40;
      break;
    default:
      baseWidth = 80;
  }

  baseHeight = baseWidth; // Keep square aspect ratio

  const calculatedWidth = getResponsiveWidth(baseWidth);
  const calculatedHeight = getResponsiveHeight(baseHeight);

  // Ensure minimum and maximum sizes
  const minSize = deviceType === DEVICE_TYPES.VERY_SMALL ? 160 : 180;
  const maxSize = isTablet ? 400 : 320;

  return {
    width: Math.max(Math.min(calculatedWidth, maxSize), minSize),
    height: Math.max(Math.min(calculatedHeight, maxSize), minSize),
  };
};

// Enhanced safe area calculations
const getStatusBarHeight = () => {
  if (Platform.OS === 'ios') {
    // Enhanced iPhone detection
    if (height >= 896) return 44; // iPhone XR, XS Max, 11, 12, 13, 14 series
    if (height >= 812) return 44; // iPhone X, XS, 11 Pro, 12 mini, 13 mini
    return 20; // Older iPhones
  }
  return StatusBar.currentHeight || 24; // Android
};

const getSafeAreaTop = () => {
  const statusBarHeight = getStatusBarHeight();
  const additionalPadding = {
    [DEVICE_TYPES.VERY_SMALL]: 8,
    [DEVICE_TYPES.SMALL]: 10,
    [DEVICE_TYPES.MEDIUM]: 12,
    [DEVICE_TYPES.LARGE]: 14,
    [DEVICE_TYPES.TABLET]: 16,
    [DEVICE_TYPES.LARGE_TABLET]: 20,
  };

  return statusBarHeight + additionalPadding[deviceType];
};

const getSafeAreaBottom = () => {
  if (Platform.OS === 'ios') {
    // Enhanced detection for home indicator
    if (height >= 812) return 34; // iPhone X and newer with home indicator
    return 16; // Older iPhones
  }
  return 16; // Android
};

// Enhanced button sizing
const getButtonHeight = () => {
  const baseHeight = {
    [DEVICE_TYPES.VERY_SMALL]: 44,
    [DEVICE_TYPES.SMALL]: 48,
    [DEVICE_TYPES.MEDIUM]: 52,
    [DEVICE_TYPES.LARGE]: 56,
    [DEVICE_TYPES.TABLET]: 60,
    [DEVICE_TYPES.LARGE_TABLET]: 64,
  };

  return Math.max(baseHeight[deviceType], 44); // Minimum 44pt for accessibility
};

// Enhanced container sizing for footer
const getFooterHeight = () => {
  const baseHeight = {
    [DEVICE_TYPES.VERY_SMALL]: 18,
    [DEVICE_TYPES.SMALL]: 20,
    [DEVICE_TYPES.MEDIUM]: 22,
    [DEVICE_TYPES.LARGE]: 24,
    [DEVICE_TYPES.TABLET]: 26,
    [DEVICE_TYPES.LARGE_TABLET]: 28,
  };

  const calculatedHeight = getResponsiveHeight(baseHeight[deviceType]);
  const minHeight = deviceType === DEVICE_TYPES.VERY_SMALL ? 120 : 140;
  const maxHeight = isTablet ? 300 : 260;

  return Math.max(Math.min(calculatedHeight, maxHeight), minHeight);
};

export default function SuccessResetPasswordUI() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  if (!fontsLoaded) return null;

  const imageSize = getImageSize();
  const safeAreaTop = getSafeAreaTop();
  const safeAreaBottom = getSafeAreaBottom();
  const buttonHeight = getButtonHeight();
  const footerHeight = getFooterHeight();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="white"
          translucent={Platform.OS === 'android'}
        />

        <View style={{ flex: 1 }}>
          {/* Header with back button */}
          <View
            style={{
              paddingHorizontal: getSpacing(24),
              paddingTop: safeAreaTop,
              paddingBottom: getSpacing(8),
              zIndex: 10,
            }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: getSpacing(40),
                height: getSpacing(40),
                justifyContent: 'center',
                alignItems: 'flex-start',
                minWidth: 40,
                minHeight: 40,
              }}>
              <Ionicons name="arrow-back" size={getResponsiveFontSize(24)} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Main content area */}
          <View style={{ justifyContent: 'space-between', flex: 1 }}>
            {/* Top content with illustration and text */}
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                paddingHorizontal: getSpacing(24),
                marginBottom: getSpacing(20),
                minHeight: Math.max(getResponsiveHeight(50), 300),
              }}>
              {/* Illustration */}
              <View
                style={{
                  alignItems: 'center',
                  marginBottom: getSpacing(isTablet ? 40 : 32),
                }}>
                <Image
                  source={require('../../assets/images/Confirmed-bro 1.png')}
                  resizeMode="contain"
                  style={{
                    width: imageSize.width,
                    height: imageSize.height,
                  }}
                />
              </View>

              {/* Success message */}
              <View
                style={{
                  alignItems: 'center',
                  paddingHorizontal: getSpacing(isTablet ? 40 : 20),
                }}>
                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveFontSize(isTablet ? 28 : 18),
                    lineHeight: getResponsiveFontSize(isTablet ? 36 : 26),
                    color: '#000',
                    textAlign: 'center',
                    marginBottom: getSpacing(16),
                    fontWeight: '600',
                    maxWidth: isTablet ? getResponsiveWidth(80) : '100%',
                  }}>
                  Change password successfully!
                </Text>

                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveFontSize(isTablet ? 18 : 13),
                    lineHeight: getResponsiveFontSize(isTablet ? 26 : 20),
                    color: '#6B7280',
                    textAlign: 'center',
                    maxWidth: isTablet ? getResponsiveWidth(70) : '100%',
                  }}>
                  You have successfully changed your password. Please use the new password when
                  signing in.
                </Text>
              </View>
            </View>

            {/* Footer section with background and button */}
            <View
              style={{
                position: 'relative',
                height: footerHeight,
              }}>
              {/* Background Illustration */}
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  marginTop: 'auto',
                }}>
                <View
                  style={{
                    width: '100%',
                    height: footerHeight * 0.8, // 80% of footer height for background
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
                      opacity: isTablet ? 0.9 : 1, // Slightly transparent on tablets
                    }}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* OK Button positioned over the background */}
              <View
                style={{
                  position: 'absolute',
                  left: getSpacing(24),
                  right: getSpacing(24),
                  bottom: safeAreaBottom + getSpacing(16),
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  style={{
                    borderRadius: getSpacing(12),
                    width: '100%',
                    height: buttonHeight,
                    maxWidth: isTablet ? getResponsiveWidth(70) : '100%',
                    overflow: 'hidden', // Add shadow for better visibility
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                  }}
                  onPress={() => router.replace('auth/LoginScreen')}>
                  <LinearGradient
                    colors={['#008262', '#003325']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                      borderRadius: getSpacing(12),
                    }}>
                    <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveFontSize(16),
                        fontWeight: '500',
                        color: 'white',
                        textAlign: 'center',
                      }}>
                      Ok
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}