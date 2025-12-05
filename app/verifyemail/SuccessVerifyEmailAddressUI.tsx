import React from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  PixelRatio,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Enhanced device detection with more comprehensive coverage
const deviceInfo = {
  // Screen dimensions
  screenWidth: width,
  screenHeight: height,
  pixelRatio: PixelRatio.get(),

  // Device categories
  isVerySmallScreen: width <= 320 || height <= 568, // iPhone SE 1st gen, small Android
  isSmallScreen: width <= 375, // iPhone SE 2nd/3rd gen, iPhone 12 mini
  isMediumScreen: width <= 414, // iPhone 6/7/8 Plus, iPhone 11/12/13/14
  isLargeScreen: width <= 430, // iPhone 12/13/14 Pro Max
  isTablet: width >= 768, // iPad and Android tablets
  isLandscape: width > height,

  // Platform specific
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',

  // Screen density categories
  isLowDensity: PixelRatio.get() <= 1.5,
  isMediumDensity: PixelRatio.get() > 1.5 && PixelRatio.get() <= 2.5,
  isHighDensity: PixelRatio.get() > 2.5,

  // Aspect ratio
  aspectRatio: width / height,
  isTallScreen: height / width > 1.8, // 18:9 or taller
  isWideScreen: width / height > 1.8, // For landscape
};

// Enhanced responsive font sizing with better scaling curves
const getResponsiveFontSize = (size: number) => {
  const baseWidth = 375; // iPhone X base width
  const scale = Math.min(width / baseWidth, 1.25); // Cap scaling at 1.25x

  // Apply different scaling based on screen size
  if (deviceInfo.isVerySmallScreen) {
    return Math.max(size * 0.85, size * scale * 0.9);
  } else if (deviceInfo.isSmallScreen) {
    return Math.max(size * 0.9, size * scale * 0.95);
  } else if (deviceInfo.isTablet) {
    return Math.min(size * 1.2, size * scale * 1.15);
  } else {
    return size * scale;
  }
};

// Enhanced responsive dimensions
const getResponsiveWidth = (percentage: number) => {
  return Math.round((width * percentage) / 100);
};

const getResponsiveHeight = (percentage: number) => {
  return Math.round((height * percentage) / 100);
};

// Enhanced spacing system
const getSpacing = (base: number) => {
  const spacingScale = Math.min(width / 375, 1.3); // Cap at 1.3x

  if (deviceInfo.isVerySmallScreen) {
    return Math.max(base * 0.7, base * spacingScale * 0.8);
  } else if (deviceInfo.isSmallScreen) {
    return Math.max(base * 0.8, base * spacingScale * 0.9);
  } else if (deviceInfo.isTablet) {
    return Math.min(base * 1.4, base * spacingScale * 1.2);
  } else {
    return base * spacingScale;
  }
};

// Enhanced image sizing with aspect ratio preservation
const getImageSize = () => {
  const baseSize = Math.min(width, height) * 0.6; // 60% of smaller dimension

  if (deviceInfo.isVerySmallScreen) {
    return {
      width: Math.max(180, baseSize * 0.7),
      height: Math.max(180, baseSize * 0.7),
    };
  } else if (deviceInfo.isSmallScreen) {
    return {
      width: Math.max(200, baseSize * 0.8),
      height: Math.max(200, baseSize * 0.8),
    };
  } else if (deviceInfo.isTablet) {
    return {
      width: Math.min(350, baseSize * 0.9),
      height: Math.min(350, baseSize * 0.9),
    };
  } else {
    return {
      width: Math.max(220, Math.min(320, baseSize)),
      height: Math.max(220, Math.min(320, baseSize)),
    };
  }
};

// Enhanced safe area calculations
const getSafeAreaInsets = () => {
  let top = 0;
  let bottom = 0;

  if (deviceInfo.isIOS) {
    // iOS safe area calculation
    if (height >= 812) {
      // iPhone X and newer
      top = 44;
      bottom = 34;
    } else if (height >= 736) {
      // iPhone 6/7/8 Plus
      top = 20;
      bottom = 16;
    } else {
      // iPhone SE and older
      top = 20;
      bottom = 16;
    }
  } else {
    // Android safe area calculation
    top = StatusBar.currentHeight || 24;
    bottom = 16;

    // Adjust for Android navigation bar
    if (deviceInfo.isTallScreen) {
      bottom += 8;
    }
  }

  return { top, bottom };
};

// Enhanced content sizing
const getContentSpacing = () => {
  const safeArea = getSafeAreaInsets();
  const availableHeight = height - safeArea.top - safeArea.bottom;

  return {
    headerHeight: Math.max(60, getSpacing(72)),
    mainContentHeight: availableHeight * 0.65,
    footerHeight: Math.max(120, availableHeight * 0.25),
    buttonHeight: Math.max(48, Math.min(56, getResponsiveHeight(6))),
  };
};

// Enhanced button styling
const getButtonStyle = () => {
  const contentSpacing = getContentSpacing();

  return {
    width: deviceInfo.isTablet ? getResponsiveWidth(60) : '100%',
    height: contentSpacing.buttonHeight,
    maxWidth: deviceInfo.isTablet ? 400 : undefined,
    borderRadius: 12,
  };
};

// Enhanced text container sizing
const getTextContainerStyle = () => {
  return {
    maxWidth: deviceInfo.isTablet ? getResponsiveWidth(70) : getResponsiveWidth(90),
    paddingHorizontal: getSpacing(20),
  };
};

export default function SuccessVerifyEmailAddressUI() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  if (!fontsLoaded) return null;

  const safeArea = getSafeAreaInsets();
  const contentSpacing = getContentSpacing();
  const imageSize = getImageSize();
  const buttonStyle = getButtonStyle() as ViewStyle;
  const textContainerStyle = getTextContainerStyle();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={deviceInfo.isIOS ? 'padding' : 'height'}
      keyboardVerticalOffset={deviceInfo.isIOS ? 0 : 20}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="white"
          translucent={deviceInfo.isAndroid}
        />

        <View style={{ flex: 1 }}>
          {/* Enhanced Header with back button */}
          <View
            style={{
              paddingHorizontal: getSpacing(24),
              paddingTop: safeArea.top + getSpacing(8),
              paddingBottom: getSpacing(8),
              height: contentSpacing.headerHeight,
              justifyContent: 'center',
              zIndex: 10,
            }}>
            <TouchableOpacity
              // onPress={() => navigation.navigate('ResetPasswordUI')}
              style={{
                width: Math.max(40, getSpacing(44)),
                height: Math.max(40, getSpacing(44)),
                justifyContent: 'center',
                alignItems: 'flex-start',
                borderRadius: 8, // Add subtle background for better touch feedback
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
              }}
              activeOpacity={0.7}
              onPress={() => router.replace('/verifyemail/VerifyEmailAddressCode')}>
              <Ionicons
                name="arrow-back"
                size={getResponsiveFontSize(24)}
                color="#000"
                style={{ marginLeft: getSpacing(2) }}
              />
            </TouchableOpacity>
          </View>

          {/* Enhanced Main content area */}
          <View style={{ flex: 1, justifyContent: 'space-between' }}>
            {/* Top content with illustration and text */}
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: getSpacing(24),
                minHeight: contentSpacing.mainContentHeight,
              }}>
              {/* Enhanced Illustration */}
              <View
                style={{
                  alignItems: 'center',
                  marginBottom: getSpacing(deviceInfo.isVerySmallScreen ? 24 : 32),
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

              {/* Enhanced Success message */}
              <View
                style={[
                  {
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  textContainerStyle,
                ]}>
                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveFontSize(deviceInfo.isTablet ? 26 : 19),
                    lineHeight: getResponsiveFontSize(deviceInfo.isTablet ? 34 : 27),
                    color: '#000',
                    textAlign: 'center',
                    marginBottom: getSpacing(16),
                    fontWeight: '600',
                    letterSpacing: deviceInfo.isTablet ? 0.5 : 0.3,
                  }}>
                  Email address verified successfully!
                </Text>

                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveFontSize(deviceInfo.isTablet ? 16 : 14),
                    lineHeight: getResponsiveFontSize(deviceInfo.isTablet ? 24 : 21),
                    color: '#666',
                    textAlign: 'center',
                    letterSpacing: 0.2,
                  }}>
                  You have successfully verified email address.{'\n'}Please use this email when
                  signing in.
                </Text>
              </View>
            </View>

            {/* Enhanced Footer section with background and button */}
            <View
              style={{
                position: 'relative',
                height: contentSpacing.footerHeight,
                justifyContent: 'flex-end',
              }}>
              {/* Enhanced Background Illustration */}
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: contentSpacing.footerHeight,
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  overflow: 'hidden',
                }}>
                <Image
                  source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: contentSpacing.footerHeight,
                  }}
                  resizeMode="contain"
                />
              </View>

              {/* Enhanced OK Button positioned over the background */}
              <View
                style={{
                  position: 'absolute',
                  left: getSpacing(24),
                  right: getSpacing(24),
                  bottom: safeArea.bottom + getSpacing(20),
                  alignItems: 'center',
                  zIndex: 10,
                }}>
                <TouchableOpacity
                  style={[
                    buttonStyle,
                    {
                      overflow: 'hidden',
                      elevation: deviceInfo.isAndroid ? 4 : 0,
                      shadowColor: deviceInfo.isIOS ? '#000' : undefined,
                      shadowOffset: deviceInfo.isIOS ? { width: 0, height: 2 } : undefined,
                      shadowOpacity: deviceInfo.isIOS ? 0.1 : undefined,
                      shadowRadius: deviceInfo.isIOS ? 4 : undefined,
                    },

                  ]} onPress={() => router.replace('/profile/PublicProfileScreen')}
                  activeOpacity={0.8}>
                  <LinearGradient
                    colors={['#008262', '#003325']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                      borderRadius: 12,
                    }}>
                    <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveFontSize(16),
                        fontWeight: '500',
                        color: 'white',
                        letterSpacing: 0.5,
                      }}>
                      OK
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
