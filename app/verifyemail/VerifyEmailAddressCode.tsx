import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';

export default function VerifyEmailAddressCode() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(0);
  const [screenData, setScreenData] = useState(Dimensions.get('window'));
  // const navigation = useNavigation();
  const router = useRouter();
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    const onChange = (result: any) => {
      setScreenData(result.window);
    };
    const subscription = Dimensions.addEventListener('change', onChange);
    return () => subscription?.remove();
  }, []);

  const { width, height } = screenData;
  const isLandscape = width > height;

  // Simplified device categorization
  const getDeviceType = () => {
    if (width >= 768) return 'tablet';
    if (width >= 414) return 'large-phone';
    if (width >= 375) return 'medium-phone';
    return 'small-phone';
  };

  const deviceType = getDeviceType();

  // Simplified responsive configuration
  const getResponsiveStyles = () => {
    const baseConfig = {
      // Tablet styles
      tablet: {
        containerPadding: isLandscape ? 40 : 32,
        headerPaddingTop: Platform.OS === 'ios' ? (isLandscape ? 20 : 60) : isLandscape ? 16 : 40,
        titleFontSize: isLandscape ? 28 : 32,
        subtitleFontSize: isLandscape ? 16 : 18,
        buttonTextSize: isLandscape ? 16 : 18,
        backButtonSize: isLandscape ? 28 : 32,
        inputSize: isLandscape ? 52 : 64,
        inputFontSize: isLandscape ? 18 : 20,
        inputSpacing: isLandscape ? 8 : 12,
        buttonHeight: isLandscape ? 44 : 52,
        margins: {
          subtitle: isLandscape ? 32 : 48,
          inputs: isLandscape ? 32 : 48,
          buttons: isLandscape ? 24 : 32,
          link: isLandscape ? 16 : 24,
        },
        footerHeight: isLandscape ? 0.25 : 0.2,
        maxWidth: isLandscape ? 600 : 480,
      }, // Large phone styles (iPhone Plus, Pro Max, large Android)
      'large-phone': {
        containerPadding: isLandscape ? 24 : 24,
        headerPaddingTop: Platform.OS === 'ios' ? (isLandscape ? 12 : 60) : isLandscape ? 8 : 40,
        titleFontSize: isLandscape ? 20 : 26,
        subtitleFontSize: isLandscape ? 14 : 16,
        buttonTextSize: isLandscape ? 14 : 16,
        backButtonSize: isLandscape ? 24 : 28,
        inputSize: isLandscape ? 44 : 56,
        inputFontSize: isLandscape ? 16 : 18,
        inputSpacing: isLandscape ? 6 : 8,
        buttonHeight: isLandscape ? 40 : 48,
        margins: {
          subtitle: isLandscape ? 20 : 32,
          inputs: isLandscape ? 20 : 32,
          buttons: isLandscape ? 16 : 24,
          link: isLandscape ? 12 : 20,
        },
        footerHeight: isLandscape ? 0.3 : 0.22,
        maxWidth: isLandscape ? 500 : 380,
      }, // Medium phone styles (iPhone 12/13/14, standard Android)
      'medium-phone': {
        containerPadding: isLandscape ? 20 : 20,
        headerPaddingTop: Platform.OS === 'ios' ? (isLandscape ? 12 : 60) : isLandscape ? 8 : 40,
        titleFontSize: isLandscape ? 18 : 24,
        subtitleFontSize: isLandscape ? 13 : 15,
        buttonTextSize: isLandscape ? 13 : 15,
        backButtonSize: isLandscape ? 22 : 26,
        inputSize: isLandscape ? 40 : 52,
        inputFontSize: isLandscape ? 15 : 17,
        inputSpacing: isLandscape ? 4 : 6,
        buttonHeight: isLandscape ? 38 : 46,
        margins: {
          subtitle: isLandscape ? 16 : 28,
          inputs: isLandscape ? 16 : 28,
          buttons: isLandscape ? 14 : 20,
          link: isLandscape ? 10 : 16,
        },
        footerHeight: isLandscape ? 0.32 : 0.24,
        maxWidth: isLandscape ? 450 : 340,
      }, // Small phone styles (iPhone SE, small Android)
      'small-phone': {
        containerPadding: isLandscape ? 16 : 16,
        headerPaddingTop: Platform.OS === 'ios' ? (isLandscape ? 8 : 50) : isLandscape ? 6 : 30,
        titleFontSize: isLandscape ? 16 : 22,
        subtitleFontSize: isLandscape ? 12 : 14,
        buttonTextSize: isLandscape ? 12 : 14,
        backButtonSize: isLandscape ? 20 : 24,
        inputSize: isLandscape ? 36 : 48,
        inputFontSize: isLandscape ? 14 : 16,
        inputSpacing: isLandscape ? 3 : 4,
        buttonHeight: isLandscape ? 36 : 42,
        margins: {
          subtitle: isLandscape ? 12 : 24,
          inputs: isLandscape ? 12 : 24,
          buttons: isLandscape ? 10 : 16,
          link: isLandscape ? 8 : 12,
        },
        footerHeight: isLandscape ? 0.35 : 0.26,
        maxWidth: isLandscape ? 400 : 300,
      },
    };

    return baseConfig[deviceType];
  };

  const styles = getResponsiveStyles();

  // Check if all code inputs are filled
  const isCodeComplete = code.every((digit) => digit !== '');

  const handleCodeChange = (value: string, index: number) => {
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    // Handle backspace to move to previous input
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setResendTimer(60);
    // Add your resend logic here
  };

  const handleConfirm = () => {
    if (isCodeComplete) {
      console.log('Code submitted:', code.join(''));
      router.replace('verifyemail/SuccessVerifyEmailAddressUI');
    }
  };

  // Timer effect
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled">
        {/* Header with Back Button and Title */}
        <View
          style={{
            paddingHorizontal: styles.containerPadding,
            paddingTop: styles.headerPaddingTop,
            paddingBottom: 16,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.replace('verifyemail/VerifyEmailAddress')}
              style={{
                padding: 8,
                minWidth: 48,
                minHeight: 48,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Ionicons name="arrow-back" size={styles.backButtonSize} color="black" />
            </TouchableOpacity>

            {/* Title - Centered */}
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text
                style={{
                  fontFamily: 'PoetsenOne-Regular',
                  fontSize: styles.titleFontSize,
                  color: 'black',
                  textAlign: 'center',
                  letterSpacing: 0.5,
                }}>
                Verify Your Email
              </Text>
            </View>

            {/* Spacer for balance */}
            <View style={{ minWidth: 48 }} />
          </View>
        </View>

        {/* Main Content Container */}
        <View
          style={{
            flex: 1,
            paddingHorizontal: styles.containerPadding,
            maxWidth: styles.maxWidth,
            alignSelf: 'center',
            width: '100%',
          }}>
          {/* Subtitle Section */}
          <View style={{ marginBottom: styles.margins.subtitle }}>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: styles.subtitleFontSize,
                color: '#6B7280',
                textAlign: 'center',
                lineHeight: styles.subtitleFontSize * 1.4,
              }}>
              We&apos;ve sent a 6-digit code to{' '}
              <Text style={{ color: '#14B8A6', fontFamily: 'Poppins-Regular' }}>
                example@email.com
              </Text>
              . Please enter the code below to verify your email address.
            </Text>
          </View>

          {/* 6-Digit Code Input */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginBottom: styles.margins.inputs,
              paddingHorizontal: deviceType === 'small-phone' ? 4 : 8,
            }}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                value={digit}
                onChangeText={(value) => handleCodeChange(value.slice(-1), index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                placeholder=""
                maxLength={1}
                keyboardType="numeric"
                style={{
                  width: styles.inputSize,
                  height: styles.inputSize,
                  marginHorizontal: styles.inputSpacing,
                  fontSize: styles.inputFontSize,
                  fontFamily: 'Poppins-Regular',
                  textAlign: 'center',
                  backgroundColor: 'white',
                  borderWidth: 2,
                  borderColor: digit ? '#14B8A6' : '#D1D5DB',
                  borderRadius: 8,
                  color: 'black',
                }}
              />
            ))}
          </View>

          {/* Resend and Confirm Buttons */}
          <View
            style={{
              marginBottom: styles.margins.buttons,
              paddingHorizontal: deviceType === 'small-phone' ? 4 : 8,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 12,
              }}>
              <TouchableOpacity
                onPress={handleResend}
                disabled={resendTimer > 0}
                style={{
                  flex: 1,
                  height: styles.buttonHeight,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: '#14B8A6',
                  borderRadius: 8,
                  opacity: resendTimer > 0 ? 0.5 : 1,
                }}>
                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: styles.buttonTextSize,
                    color: '#14B8A6',
                    fontWeight: '500',
                  }}>
                  {resendTimer > 0 ? `Resend ${resendTimer}s` : 'Resend'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleConfirm}
                disabled={!isCodeComplete}
                style={{
                  flex: 1,
                  height: styles.buttonHeight,
                  borderRadius: 8,
                  overflow: 'hidden',
                  opacity: isCodeComplete ? 1 : 0.5,
                }}>
                <LinearGradient
                  colors={isCodeComplete ? ['#14B8A6', '#0D9488'] : ['#E5E7EB', '#D1D5DB']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: styles.buttonTextSize,
                      color: isCodeComplete ? 'white' : '#6B7280',
                      fontWeight: '500',
                    }}>
                    Confirm
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Change Email Address Link */}
          <View
            style={{
              alignItems: 'center',
              marginBottom: styles.margins.link,
            }}>
            <TouchableOpacity
              onPress={() => router.replace('verifyemail/VerifyEmailAddress')}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}>
              <Text
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: styles.subtitleFontSize,
                  color: '#14B8A6',
                  textAlign: 'center',
                  textDecorationLine: 'underline',
                }}>
                change email address
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer Section with decorative image */}
      <View style={{ alignItems: 'center', justifyContent: 'flex-end' }}>
        <View
          style={{
            width: '100%',
            height: Math.max(height * styles.footerHeight, 80),
            maxHeight: deviceType === 'tablet' ? 500 : 350,
            justifyContent: 'center',
            alignItems: 'center',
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
