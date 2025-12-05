import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  ImageBackground,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const RESPONSIVE_SIZES = {
  // Padding values
  padding: {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
    xxl: 40,
  }, // Font sizes
  fontSize: {
    xs: 0.85,
    sm: 0.9,
    md: 1,
    lg: 1.1,
    xl: 1.2,
    xxl: 1.3,
  }, // Header heights
  headerHeight: {
    xs: 100,
    sm: 120,
    md: 140,
    lg: 160,
    xl: 180,
    xxl: 200,
  }, // Button heights
  buttonHeight: {
    xs: 44,
    sm: 48,
    md: 52,
    lg: 56,
    xl: 60,
    xxl: 64,
  }, // Icon sizes
  iconSize: {
    xs: 16,
    sm: 18,
    md: 20,
    lg: 22,
    xl: 24,
    xxl: 28,
  }, // Activity item sizes
  activityIcon: {
    xs: 28,
    sm: 32,
    md: 36,
    lg: 40,
    xl: 44,
    xxl: 48,
  },
};

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Enhanced responsive breakpoints with more granular control
const BREAKPOINTS = {
  xs: 320, // Very small phones
  sm: 375, // Small phones (iPhone SE, etc.)
  md: 414, // Medium phones (iPhone 11, etc.)
  lg: 768, // Large phones/small tablets
  xl: 1024, // Tablets
  xxl: 1200, // Large tablets
};

const getDeviceType = () => {
  if (screenWidth < BREAKPOINTS.sm) return 'xs';
  if (screenWidth < BREAKPOINTS.md) return 'sm';
  if (screenWidth < BREAKPOINTS.lg) return 'md';
  if (screenWidth < BREAKPOINTS.xl) return 'lg';
  if (screenWidth < BREAKPOINTS.xxl) return 'xl';
  return 'xxl';
};
const deviceType = getDeviceType();

const getResponsiveValue = (category: keyof typeof RESPONSIVE_SIZES) => {
  return RESPONSIVE_SIZES[category][deviceType];
};

const getResponsiveFontSize = (baseSize: number) => {
  return baseSize * getResponsiveValue('fontSize');
};

export default function PostScreenUI2() {
  const [statusBarStyle, setStatusBarStyle] = useState('light-content');
  const [caption, setCaption] = useState(
    "Lost in the right direction. 🌍\nSometimes getting lost leads us exactly where we're meant to be. Every twist, turn, and... see more"
  );
  const [tags, setTags] = useState(['Travel', 'Adventure', 'Switzerland']);
  const [location, setLocation] = useState('Interlaken, Switzerland');

  //responsive part and scroll parts
  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const buttonHeight = getResponsiveValue('buttonHeight');
  const iconSize = getResponsiveValue('iconSize');
  const router = useRouter();

  const renderTag = (
    tag:
      | string
      | number
      | bigint
      | boolean
      | React.ReactElement<unknown, string | React.JSXElementConstructor<any>>
      | Iterable<React.ReactNode>
      | Promise<
          | string
          | number
          | bigint
          | boolean
          | React.ReactPortal
          | React.ReactElement<unknown, string | React.JSXElementConstructor<any>>
          | Iterable<React.ReactNode>
          | null
          | undefined
        >
      | null
      | undefined,
    index: React.Key | null | undefined
  ) => (
    <TouchableOpacity
      key={index}
      style={{
        marginRight: 8,
        backgroundColor: '#dcfce7',
        borderWidth: 1,
        borderColor: '#86efac',
        borderRadius: 9999,
        paddingHorizontal: responsivePadding * 0.8,
        paddingVertical: responsivePadding * 0.4,
      }}>
      <Text
        style={{
          fontFamily: 'Poppins-Medium',
          color: '#15803d',
          fontSize: getResponsiveFontSize(14),
        }}>
        {tag}
      </Text>
    </TouchableOpacity>
  );

  const headerImageOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const headerOverlayOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const titleColor = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)'],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle = value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      setStatusBarStyle(newStyle);
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY, statusBarStyle]);

  // font loaded
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar
        barStyle={statusBarStyle as 'light-content' | 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          height: HEADER_HEIGHT,
        }}>
        {/* Background Image */}
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: headerImageOpacity,
          }}>
          <ImageBackground
            source={require('../../assets/images/7 2.png')}
            style={{ width: '100%', height: '100%' }}
            imageStyle={{
              borderBottomLeftRadius: 22,
              borderBottomRightRadius: 22,
              resizeMode: 'cover',
            }}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderBottomLeftRadius: 22,
                borderBottomRightRadius: 22,
              }}
            />
          </ImageBackground>
        </Animated.View>

        {/* Solid Background Overlay for Scrolled State */}
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'white',
            borderBottomLeftRadius: 22,
            borderBottomRightRadius: 22,
            opacity: headerOverlayOpacity,
          }}
        />

        {/* Header Content */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: responsivePadding,
            paddingTop: Platform.OS === 'ios' ? 44 + responsivePadding : responsivePadding + 20,
          }}>
          <TouchableOpacity style={{ padding: 12 }}>
            <Ionicons
              name="menu"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>

          <Animated.Text
            style={{
              fontSize: getResponsiveFontSize(24),
              fontFamily: 'Playwrite_US_Modern-Regular',
              letterSpacing: 0.5,
              color: titleColor,
            }}>
            Bopplo
          </Animated.Text>
          <TouchableOpacity
            style={{ padding: 12 }}
            onPress={() => router.replace('common/NotiScreen')}>
            <Ionicons
              name="notifications-outline"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: HEADER_HEIGHT }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}>
        <View
          style={{
            backgroundColor: 'white',
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            marginTop: -22,
            paddingTop: 24,
          }}>
          {/* Post Header */}
          <View style={{ paddingHorizontal: responsivePadding, marginBottom: responsivePadding }}>
            <Text
              style={{
                color: '#1F2937',
                fontSize: getResponsiveFontSize(24),
                fontFamily: 'Poppins-Medium',
              }}
              className="text-center">
              New Post
            </Text>
          </View>

          {/* Main Post Image */}
          <View
            style={{
              marginHorizontal: responsivePadding,
              marginBottom: responsivePadding,
              overflow: 'hidden',
              borderRadius: 12,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}>
            <ImageBackground
              source={{
                uri: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop',
              }}
              style={{ width: '100%', height: screenHeight * 0.25 }}
              resizeMode="cover"
            />
          </View>

          {/* Caption */}
          <View
            style={{
              marginHorizontal: responsivePadding,
              padding: responsivePadding * 0.8,
              marginBottom: responsivePadding,
              borderWidth: 1,
              borderColor: '#E5E7EB',
              backgroundColor: '#F9FAFB',
              borderRadius: 12,
            }}>
            <TextInput
              style={{
                color: '#1F2937',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Regular',
                lineHeight: getResponsiveFontSize(24),
                minHeight: responsivePadding * 4,
              }}
              value={caption}
              onChangeText={setCaption}
              multiline
              placeholder="What's on your mind?"
              placeholderTextColor="#9ca3af"
              textAlignVertical="top"
            />
          </View>

          {/* Tags */}
          <View style={{ marginHorizontal: responsivePadding, marginBottom: responsivePadding }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: 'row' }}>
                {tags.map((tag, index) => renderTag(tag, index))}
              </View>
            </ScrollView>
          </View>

          {/* Location */}
          <View
            style={{
              marginHorizontal: responsivePadding,
              marginBottom: responsivePadding * 1.5,
            }}>
            <Text
              style={{
                marginBottom: 4,
                fontWeight: '600',
                color: '#1F2937',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Medium',
              }}>
              Location
            </Text>
            <Text
              style={{
                color: '#4B5563',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Regular',
              }}>
              {location}
            </Text>
          </View>

          {/* Action Buttons */}
          <View
            style={{
              flexDirection: 'row',
              gap: 12,
              marginBottom: 20,
              marginHorizontal: responsivePadding,
            }}>
            <TouchableOpacity
              style={{
                flex: 1,
                height: buttonHeight,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 8,
                backgroundColor: '#F9FAFB',
              }}>
              <Text
                style={{
                  fontWeight: '500',
                  color: '#374151',
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Medium',
                }}>
                Edit Media
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                height: buttonHeight,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 8,
                backgroundColor: '#F9FAFB',
              }}>
              <Text
                style={{
                  fontWeight: '500',
                  color: '#374151',
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Medium',
                }}>
                Edit Details
              </Text>
            </TouchableOpacity>
          </View>

          {/* Preview Button */}
          <TouchableOpacity
            style={{
              height: buttonHeight + 8,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#0D9488',
              borderRadius: 8,
              marginHorizontal: responsivePadding,
              marginBottom: responsivePadding * 2,
            }}
            onPress={() => router.replace('post/PostScreenUI3')}>
            <Text
              style={{
                fontWeight: '600',
                color: 'white',
                fontSize: getResponsiveFontSize(18),
                fontFamily: 'Poppins-Medium',
              }}>
              Preview
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
