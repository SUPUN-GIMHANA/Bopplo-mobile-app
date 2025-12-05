import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Dimensions,
  ScrollView,
  Platform,
  ScaledSize,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function PostFull() {
  const [message, setMessage] = useState('');
  const [screenData, setScreenData] = useState(Dimensions.get('window'));

  useEffect(() => {
    const onChange = (result: { window: React.SetStateAction<ScaledSize>; }) => {
      setScreenData(result.window);
    };

    const subscription = Dimensions.addEventListener('change', onChange);
    return () => subscription?.remove();
  }, []);

  const handleSendMessage = () => {
    console.log('Message sent:', message);
    setMessage('');
  };

  // Enhanced device categorization
  const deviceInfo = {
    width: screenData.width,
    height: screenData.height,
    isSmallPhone: screenData.width < 360,
    isPhone: screenData.width >= 360 && screenData.width < 768,
    isTablet: screenData.width >= 768 && screenData.width < 1024,
    isLargeTablet: screenData.width >= 1024 && screenData.width < 1440,
    isDesktop: screenData.width >= 1440,
    isLandscape: screenData.width > screenData.height,
    aspectRatio: screenData.width / screenData.height,
  };

  // Responsive sizing system
  const getResponsiveSize = (sizes: {
    smallPhone: number;
    phone: number;
    tablet: number;
    largeTablet: number;
    desktop: number;
  }) => {
    if (deviceInfo.isDesktop) return sizes.desktop;
    if (deviceInfo.isLargeTablet) return sizes.largeTablet;
    if (deviceInfo.isTablet) return sizes.tablet;
    if (deviceInfo.isPhone) return sizes.phone;
    return sizes.smallPhone;
  };

  // Content width calculation
  const getContentWidth = () => {
    if (deviceInfo.isDesktop) return Math.min(deviceInfo.width * 0.5, 900);
    if (deviceInfo.isLargeTablet) return Math.min(deviceInfo.width * 0.6, 800);
    if (deviceInfo.isTablet) return Math.min(deviceInfo.width * 0.8, 600);
    return deviceInfo.width;
  };

  const contentWidth = getContentWidth();

  // Responsive spacing and sizing
  const spacing = {
    horizontalPadding: getResponsiveSize({
      smallPhone: 12,
      phone: 16,
      tablet: 24,
      largeTablet: 32,
      desktop: 40,
    }),
    verticalPadding: getResponsiveSize({
      smallPhone: 12,
      phone: 20,
      tablet: 20,
      largeTablet: 24,
      desktop: 28,
    }),
    contentSpacing: getResponsiveSize({
      smallPhone: 12,
      phone: 16,
      tablet: 20,
      largeTablet: 24,
      desktop: 28,
    }),
  };

  // Responsive sizes
  const sizes = {
    profileImage: getResponsiveSize({
      smallPhone: 36,
      phone: 42,
      tablet: 48,
      largeTablet: 56,
      desktop: 64,
    }),
    actionButton: getResponsiveSize({
      smallPhone: 44,
      phone: 48,
      tablet: 56,
      largeTablet: 64,
      desktop: 72,
    }),
    icon: getResponsiveSize({
      smallPhone: 18,
      phone: 20,
      tablet: 24,
      largeTablet: 28,
      desktop: 32,
    }),
    closeIcon: getResponsiveSize({
      smallPhone: 20,
      phone: 29,
      tablet: 28,
      largeTablet: 32,
      desktop: 36,
    }),
  };

  // Responsive font sizes
  const fontSizes = {
    title: getResponsiveSize({
      smallPhone: 14,
      phone: 16,
      tablet: 18,
      largeTablet: 22,
      desktop: 26,
    }),
    body: getResponsiveSize({
      smallPhone: 12,
      phone: 14,
      tablet: 16,
      largeTablet: 18,
      desktop: 20,
    }),
    meta: getResponsiveSize({
      smallPhone: 10,
      phone: 12,
      tablet: 14,
      largeTablet: 16,
      desktop: 18,
    }),
    button: getResponsiveSize({
      smallPhone: 14,
      phone: 16,
      tablet: 18,
      largeTablet: 20,
      desktop: 22,
    }),
  };

  // Dynamic image height based on device and orientation
  const getImageHeight = () => {
    const baseRatio = deviceInfo.isLandscape ? 0.4 : 0.6;
    const minHeight = deviceInfo.isSmallPhone ? 180 : 220;
    const maxHeight = deviceInfo.isDesktop ? 500 : 400;

    const calculatedHeight = Math.min(
      Math.max(deviceInfo.height * baseRatio, minHeight),
      maxHeight
    );

    return calculatedHeight;
  };

  // Calculate horizontal padding for centering content
  const horizontalPadding = deviceInfo.isTablet || deviceInfo.isLargeTablet || deviceInfo.isDesktop ?
    Math.max((deviceInfo.width - contentWidth) / 2, spacing.horizontalPadding) :
    spacing.horizontalPadding;

  // Responsive border radius
  const getBorderRadius = (base: number) => {
    return getResponsiveSize({
      smallPhone: base * 0.8,
      phone: base,
      tablet: base * 1.2,
      largeTablet: base * 1.4,
      desktop: base * 1.6,
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Main Container */}
      <View className="relative flex-1">
        {/* Background blur effect container */}
        <View className="absolute inset-0 bg-black/60" />

        {/* Header with dots indicator */}
        <View
          className="z-10 flex-row items-center justify-center"
          style={{
            paddingHorizontal: horizontalPadding,
            paddingVertical: spacing.verticalPadding,
          }}
        >
          <View className="flex-row items-center space-x-1">
            {[...Array(3)].map((_, index) => (
              <View
                key={index}
                className="bg-white rounded-full"
                style={{
                  width: getResponsiveSize({
                    smallPhone: 4,
                    phone: 4,
                    tablet: 5,
                    largeTablet: 6,
                    desktop: 7,
                  }),
                  height: getResponsiveSize({
                    smallPhone: 4,
                    phone: 4,
                    tablet: 5,
                    largeTablet: 6,
                    desktop: 7,
                  }),
                  marginHorizontal: 2,
                }}
              />
            ))}
          </View>
        </View>

        {/* Close button */}
        <TouchableOpacity
          className="absolute z-20"
          style={{
            top: spacing.verticalPadding,
            left: horizontalPadding,
            padding: getResponsiveSize({
              smallPhone: 8,
              phone: 12,
              tablet: 12,
              largeTablet: 14,
              desktop: 16,
            }),
          }}
        >
          <Ionicons
            name="close"
            size={sizes.closeIcon}
            color="white"
          />
        </TouchableOpacity>

        {/* Scrollable Content Container */}
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: horizontalPadding,
            paddingTop: spacing.verticalPadding * 2.5,
            paddingBottom: spacing.verticalPadding,
          }}
        >
          {/* Profile Section */}
          <View
            className="flex-row items-center"
            style={{
              marginBottom: spacing.contentSpacing,
            }}
          >
            <Image
              source={require('../../assets/images/istockphoto-1351047032-612x612 1.png')}
              style={{
                width: sizes.profileImage,
                height: sizes.profileImage,
                borderRadius: sizes.profileImage / 2,
                marginRight: spacing.contentSpacing * 0.75,
              }}
            />
            <View className="flex-1">
              <Text
                className="font-semibold text-white"
                style={{
                  fontFamily: 'Poppins-Medium',
                  fontSize: fontSizes.title,
                  lineHeight: fontSizes.title * 1.3,
                }}
              >
                Kelan Gasa
              </Text>
              <Text
                className="text-gray-300"
                style={{
                  fontFamily: 'Poppins-Medium',
                  fontSize: fontSizes.meta,
                  marginTop: 2,
                  lineHeight: fontSizes.meta * 1.3,
                }}
              >
                2 min ago
              </Text>
            </View>
            <TouchableOpacity
              style={{
                padding: getResponsiveSize({
                  smallPhone: 8,
                  phone: 10,
                  tablet: 12,
                  largeTablet: 14,
                  desktop: 16,
                }),
              }}
            >
              <Ionicons name="ellipsis-vertical" size={sizes.icon} color="white" />
            </TouchableOpacity>
          </View>

          {/* Post Text */}
          <View
            style={{
              marginBottom: spacing.contentSpacing * 1.5,
            }}
          >
            <Text
              className="text-white"
              style={{
                fontFamily: 'Poppins-Medium',
                fontSize: fontSizes.title,
                marginBottom: spacing.contentSpacing * 0.5,
                lineHeight: fontSizes.title * 1.4,
              }}
            >
              Lost in the right direction. 🌟✨
            </Text>
            <Text
              className="text-gray-300"
              style={{
                fontFamily: 'Poppins-Medium',
                fontSize: fontSizes.body,
                lineHeight: fontSizes.body * 1.5,
              }}
            >
              Sometimes getting lost leads us exactly where we&apos;re meant to be. Every twist, turn, and unexpected detour can become part of our beautiful journey.
            </Text>
          </View>

          {/* Main Image */}
          <View
            style={{
              marginBottom: spacing.contentSpacing * 1.5,
              alignItems: 'center',
            }}
          >
            <Image
              source={require('../../assets/images/201230100522-11-2021-travel-destinations-italy 2.png')}
              style={{
                width: Math.min(contentWidth - (horizontalPadding * 2), deviceInfo.width - 32),
                height: getImageHeight(),
                borderRadius: getBorderRadius(16),
              }}
              resizeMode="cover"
            />
          </View>

          {/* Action Buttons */}
          <View
            className="flex-row items-center justify-between"
            style={{
              paddingHorizontal: getResponsiveSize({
                smallPhone: 8,
                phone: 16,
                tablet: 24,
                largeTablet: 32,
                desktop: 40,
              }),
              marginBottom: spacing.contentSpacing * 1.5,
            }}
          >
            {[
              { icon: 'heart', label: 'Like' },
              { icon: 'chatbubble', label: 'Comment' },
              { icon: 'paper-plane', label: 'Share' },
              { icon: 'bookmark', label: 'Save' },
            ].map((action, index) => (
              <TouchableOpacity
                key={index}
                className="items-center"
                style={{
                  padding: getResponsiveSize({
                    smallPhone: 4,
                    phone: 6,
                    tablet: 8,
                    largeTablet: 10,
                    desktop: 12,
                  }),
                  flex: 1,
                }}
              >
                <View
                  className="items-center justify-center rounded-full bg-green-500/20"
                  style={{
                    width: sizes.actionButton,
                    height: sizes.actionButton,
                    marginBottom: getResponsiveSize({
                      smallPhone: 4,
                      phone: 6,
                      tablet: 8,
                      largeTablet: 10,
                      desktop: 12,
                    }),
                  }}
                >
                  <Ionicons name={action.icon as any} size={sizes.icon} color="#10b981" />
                </View>
                <Text
                  className="text-gray-400 text-center"
                  style={{
                    fontFamily: 'Poppins-Medium',
                    fontSize: fontSizes.meta,
                    lineHeight: fontSizes.meta * 1.2,
                  }}
                >
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Bottom Message Input */}
        <View
          style={{
            paddingHorizontal: horizontalPadding,
            paddingBottom: Platform.OS === 'ios' ?
              getResponsiveSize({
                smallPhone: 20,
                phone: 24,
                tablet: 28,
                largeTablet: 32,
                desktop: 36,
              }) :
              spacing.verticalPadding,
            paddingTop: getResponsiveSize({
              smallPhone: 8,
              phone: 12,
              tablet: 16,
              largeTablet: 20,
              desktop: 24,
            }),
          }}
        >
          <TouchableOpacity
            onPress={handleSendMessage}
            activeOpacity={0.8}
            style={{
              width: '100%',
              maxWidth: deviceInfo.isDesktop ? 400 : '100%',
              alignSelf: 'center',
            }}
          >
            <LinearGradient
              colors={['#10b981', '#059669', '#047857']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingHorizontal: getResponsiveSize({
                  smallPhone: 20,
                  phone: 24,
                  tablet: 28,
                  largeTablet: 32,
                  desktop: 36,
                }),
                paddingVertical: getResponsiveSize({
                  smallPhone: 12,
                  phone: 14,
                  tablet: 16,
                  largeTablet: 18,
                  desktop: 20,
                }),
                borderRadius: getBorderRadius(16),
              }}
            >
              <Text
                className="text-center text-white"
                style={{
                  fontFamily: 'Poppins-Medium',
                  fontSize: fontSizes.button,
                  fontWeight: '600',
                  lineHeight: fontSizes.button * 1.2,
                }}
              >
                Send Message
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};