import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function ResetPasswordEmail() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  // const navigation = useNavigation();
  const router = useRouter();

  // Load fonts
  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  const handleReset = () => {
    if (!email.includes('@')) {
      Alert.alert('Please enter a valid email address');
      return;
    }
    setSubmitted(true);
    router.replace('resetpassword/ResetPasswordUI');
  };

  // Enhanced device detection and responsive calculations
  const isSmallPhone = width <= 360;
  const isMediumPhone = width > 360 && width <= 414;
  const isLargePhone = width > 414 && width <= 480;
  const isSmallTablet = width > 480 && width <= 768;
  const isMediumTablet = width > 768 && width <= 1024;
  const isLargeTablet = width > 1024;

  const isTablet = width > 480;
  const isPhone = width <= 480;

  // Dynamic scaling factors
  const getScaleFactor = () => {
    if (isSmallPhone) return 0.85;
    if (isMediumPhone) return 0.95;
    if (isLargePhone) return 1.0;
    if (isSmallTablet) return 1.1;
    if (isMediumTablet) return 1.25;
    if (isLargeTablet) return 1.4;
    return 1.0;
  };

  const scaleFactor = getScaleFactor();

  // Comprehensive responsive configuration
  const responsive = {
    // Container
    maxContentWidth: (() => {
      if (isPhone) return width;
      if (isSmallTablet) return Math.min(width * 0.85, 500);
      if (isMediumTablet) return Math.min(width * 0.75, 650);
      if (isLargeTablet) return Math.min(width * 0.65, 750);
      return width;
    })(),

    // Header
    headerPaddingHorizontal: (() => {
      if (isSmallPhone) return 16;
      if (isMediumPhone) return 20;
      if (isLargePhone) return 24;
      if (isSmallTablet) return 32;
      if (isMediumTablet) return 40;
      return 48;
    })(),

    headerPaddingTop: (() => {
      const baseTop = Platform.OS === 'ios' ? 44 : 24;
      if (isSmallPhone) return baseTop + 16;
      if (isMediumPhone) return baseTop + 20;
      if (isLargePhone) return baseTop + 24;
      if (isSmallTablet) return baseTop + 32;
      if (isMediumTablet) return baseTop + 40;
      return baseTop + 48;
    })(),

    // Typography
    titleFontSize: Math.round(22 * scaleFactor),
    subtitleFontSize: Math.round(15 * scaleFactor),
    inputFontSize: Math.round(15 * scaleFactor),
    buttonFontSize: Math.round(15 * scaleFactor),
    successFontSize: Math.round(16 * scaleFactor),

    // Line heights
    subtitleLineHeight: Math.round(22 * scaleFactor),
    successLineHeight: Math.round(24 * scaleFactor),

    // Icons and buttons
    backIconSize: Math.round(24 * scaleFactor),
    backButtonSize: Math.round(40 * scaleFactor),

    // Content spacing
    contentPadding: (() => {
      if (isSmallPhone) return 20;
      if (isMediumPhone) return 24;
      if (isLargePhone) return 28;
      if (isSmallTablet) return 36;
      if (isMediumTablet) return 44;
      return 52;
    })(),

    subtitleMarginBottom: Math.round(20 * scaleFactor),

    // Image dimensions
    imageWidth: (() => {
      if (isPhone) return width * 0.75;
      if (isSmallTablet) return width * 0.55;
      if (isMediumTablet) return width * 0.45;
      return width * 0.35;
    })(),

    imageHeight: (() => {
      if (isPhone) return width * 0.55;
      if (isSmallTablet) return width * 0.42;
      if (isMediumTablet) return width * 0.34;
      return width * 0.26;
    })(),

    imageMarginBottom: Math.round(32 * scaleFactor),

    // Form elements
    inputHeight: Math.round(44 * scaleFactor),
    inputPaddingHorizontal: Math.round(16 * scaleFactor),
    buttonHeight: Math.round(44 * scaleFactor),
    buttonMarginTop: Math.round(20 * scaleFactor),

    // Success message
    successMarginTop: Math.round(24 * scaleFactor),

    // Footer
    footerHeight: (() => {
      if (isPhone) return Math.max(height * 0.22, 120);
      if (isSmallTablet) return Math.max(height * 0.25, 160);
      if (isMediumTablet) return Math.max(height * 0.28, 200);
      return Math.max(height * 0.3, 240);
    })(),

    footerPaddingTop: Math.round(32 * scaleFactor),
    footerMaxHeight: isTablet ? 500 : 400,
  };

  // Don't render until fonts are loaded
  if (!fontsLoaded) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'white' }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: isTablet ? 'center' : 'stretch',
          paddingBottom: Platform.OS === 'android' ? 20 : 0,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Main Container */}
        <View
          style={{
            width: responsive.maxContentWidth,
            flex: 1,
            minHeight: height,
          }}>
          {/* Header Section */}
          <View
            style={{
              paddingHorizontal: responsive.headerPaddingHorizontal,
              paddingTop: responsive.headerPaddingTop,
              paddingBottom: 16,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: responsive.backButtonSize,
              }}>
              {/* Back Button */}
              <TouchableOpacity
                onPress={() => router.replace('auth/LoginScreen')}
                style={{
                  width: responsive.backButtonSize,
                  height: responsive.backButtonSize,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: responsive.backButtonSize / 2,
                }}
                activeOpacity={0.7}>
                <Ionicons name="arrow-back" size={responsive.backIconSize} color="black" />
              </TouchableOpacity>

              {/* Title - Centered */}
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  paddingHorizontal: 16,
                }}>
                <Text
                  style={{
                    fontFamily: 'PoetsenOne-Regular',
                    fontSize: responsive.titleFontSize,
                    letterSpacing: 0.5,
                    color: 'black',
                    textAlign: 'center',
                  }}>
                  Reset password
                </Text>
              </View>

              {/* Spacer for balance */}
              <View style={{ width: responsive.backButtonSize }} />
            </View>
          </View>

          {/* Subtitle Section */}
          <View
            style={{
              paddingHorizontal: responsive.contentPadding,
              marginBottom: responsive.subtitleMarginBottom,
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: responsive.subtitleFontSize,
                lineHeight: responsive.subtitleLineHeight,
                color: '#6B7280',
                textAlign: 'center',
              }}>
              Please enter your email address to request{isPhone ? '\n' : ' '}a password reset
            </Text>
          </View>

          {/* Main Content */}
          <View
            style={{
              flex: 1,
              paddingHorizontal: responsive.contentPadding,
              justifyContent: 'flex-start',
            }}>
            {/* Illustration */}
            <View
              style={{
                alignItems: 'center',
                marginBottom: responsive.imageMarginBottom,
              }}>
              <Image
                source={require('../../assets/images/Reset password-pana 1.png')}
                style={{
                  width: responsive.imageWidth,
                  height: responsive.imageHeight,
                }}
                resizeMode="contain"
              />
            </View>

            {/* Form Container */}
            <View>
              {/* Email Input */}
              <TextInput
                placeholder="Enter your email *"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor="#9CA3AF"
                style={{
                  height: responsive.inputHeight,
                  paddingHorizontal: responsive.inputPaddingHorizontal,
                  fontSize: responsive.inputFontSize,
                  fontFamily: 'Poppins-Regular',
                  color: 'black',
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  borderRadius: 8,
                  textAlignVertical: 'center',
                  includeFontPadding: false,
                }}
              />

              {/* Submit Button */}
              {!submitted && (
                <View
                  style={{
                    marginTop: responsive.buttonMarginTop,
                    borderRadius: 24,
                    overflow: 'hidden',
                    height: responsive.buttonHeight,
                  }}>
                  <LinearGradient
                    colors={['#008262', '#003325']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ flex: 1 }}>
                    <TouchableOpacity
                      onPress={handleReset}
                      activeOpacity={0.8}
                      style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                   >
                      <Text
                        style={{
                          fontFamily: 'Poppins-Regular',
                          fontSize: responsive.buttonFontSize,
                          fontWeight: '600',
                          color: 'white',
                        }}>
                        Send Reset Link
                      </Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              )}

              {/* Success Message */}
              {submitted && (
                <View
                  style={{
                    marginTop: responsive.successMarginTop,
                  }}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: responsive.successFontSize,
                      lineHeight: responsive.successLineHeight,
                      color: '#24B28E',
                      marginBottom: 12,
                    }}>
                    We have sent a password reset link to your email address.
                  </Text>

                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: responsive.successFontSize,
                      lineHeight: responsive.successLineHeight,
                      color: '#000000',
                      marginBottom: 12,
                    }}>
                    If you made this request, please check your email and follow the instructions to
                    reset your password.
                  </Text>

                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: responsive.successFontSize,
                      lineHeight: responsive.successLineHeight,
                      color: '#000000',
                    }}>
                    If you did not request a password reset, please ignore this message.
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Footer */}
          <View
            style={{
              marginTop: 'auto',
              paddingTop: responsive.footerPaddingTop,
              alignItems: 'center',
              width: '100%',
            }}>
            <View
              style={{
                width: '100%',
                height: responsive.footerHeight,
                maxHeight: responsive.footerMaxHeight,
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'visible',
              }}>
              <Image
                source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  bottom: -6,
                }}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
