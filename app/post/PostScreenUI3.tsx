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
  StatusBar,
  TouchableOpacity,
  View,
  Text,
  Image,
  TextInput,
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

export default function PostScreenUI3() {
  const [statusBarStyle, setStatusBarStyle] = useState('light-content');
  const [commentText, setCommentText] = useState('');

  // Responsive part and scroll parts
  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');
  const router = useRouter();

  // Font loaded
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

  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      if (value > SCROLL_THRESHOLD) {
        setStatusBarStyle('dark-content');
      } else {
        setStatusBarStyle('light-content');
      }
    });

    return () => {
      scrollY.removeListener(listener);
    };
  }, [scrollY, SCROLL_THRESHOLD]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar
        barStyle={statusBarStyle as 'light-content' | 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      {/* Animated Header */}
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
            <Animated.View>
              <Ionicons
                name="menu"
                size={iconSize + 4}
                color={statusBarStyle === 'light-content' ? 'white' : 'black'}
              />
            </Animated.View>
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

          <TouchableOpacity style={{ padding: 12 }} onPress={()=> router.replace('common/NotiScreen')}>
            <Animated.View>
              <Ionicons
                name="notifications-outline"
                size={iconSize + 4}
                color={statusBarStyle === 'light-content' ? 'white' : 'black'}
              />
            </Animated.View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: HEADER_HEIGHT + responsivePadding }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}>
        {/* New Post Section */}
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: responsivePadding,
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
            paddingBottom: responsivePadding,
          }}>
          {/* New Post Header */}
          <View
            style={{
              alignItems: 'center',
              paddingVertical: responsivePadding,
              borderBottomWidth: 1,
              borderBottomColor: '#f0f0f0',
            }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(18),
                fontFamily: 'Poppins-Medium',
                color: '#1a1a1a',
              }}>
              New Post
            </Text>
          </View>

          {/* Post Image */}
          <View
            style={{
              margin: responsivePadding,
              borderRadius: 12,
              overflow: 'hidden',
            }}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
              }}
              style={{
                width: '100%',
                height: 200,
                resizeMode: 'cover',
              }}
            />
          </View>

          {/* Post Stats */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
              paddingHorizontal: responsivePadding,
              paddingVertical: 12,
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="heart-outline" size={iconSize} color="#666" />
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Regular',
                  color: '#666',
                  marginLeft: 6,
                }}>
                234
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="chatbubble-outline" size={iconSize} color="#666" />
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Regular',
                  color: '#666',
                  marginLeft: 6,
                }}>
                12
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="paper-plane-outline" size={iconSize} color="#666" />
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Regular',
                  color: '#666',
                  marginLeft: 6,
                }}>
                5
              </Text>
            </View>
          </View>

          {/* Post Caption */}
          <View
            style={{
              paddingHorizontal: responsivePadding,
              paddingVertical: 8,
            }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Regular',
                color: '#1a1a1a',
                lineHeight: 20,
              }}>
              <Text style={{ fontFamily: 'Poppins-Medium' }}>Liam Carter:</Text> The mountains are
              calling, and I must go! #adventure #nature #travel
            </Text>
          </View>

          {/* Add Comment Section */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: responsivePadding,
              paddingVertical: 12,
            }}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
              }}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                marginRight: 12,
              }}
            />
            <TextInput
              style={{
                flex: 1,
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Regular',
                color: '#999',
                paddingVertical: 8,
              }}
              placeholder="Add a comment..."
              placeholderTextColor="#999"
              value={commentText}
              onChangeText={setCommentText}
            />
            <TouchableOpacity style={{ marginLeft: 12 }}>
              <Ionicons name="camera-outline" size={iconSize} color="#007AFF" />
            </TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: 12 }}>
              <Ionicons name="happy-outline" size={iconSize} color="#007AFF" />
            </TouchableOpacity>
          </View>

          {/* Tags */}
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              paddingHorizontal: responsivePadding,
              paddingVertical: 8,
            }}>
            {['Travel', 'Adventure', 'Switzerland'].map((tag, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#E8F4FD',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 16,
                  marginRight: 8,
                  marginBottom: 4,
                }}>
                <Text
                  style={{
                    fontSize: getResponsiveFontSize(12),
                    fontFamily: 'Poppins-Regular',
                    color: '#007AFF',
                  }}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>

          {/* Location */}
          <View
            style={{
              paddingHorizontal: responsivePadding,
              paddingVertical: 8,
            }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Medium',
                color: '#1a1a1a',
                marginBottom: 4,
              }}>
              Location
            </Text>
            <Text
              style={{
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Regular',
                color: '#666',
              }}>
              Interlaken, Switzerland
            </Text>
          </View>

          {/* Action Buttons */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: responsivePadding,
              paddingVertical: 12,
            }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#f8f9fa',
                paddingHorizontal: 20,
                paddingVertical: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e9ecef',
                flex: 0.48,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Medium',
                  color: '#666',
                  textAlign: 'center',
                }}>
                Edit Media
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: '#f8f9fa',
                paddingHorizontal: 20,
                paddingVertical: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#e9ecef',
                flex: 0.48,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Medium',
                  color: '#666',
                  textAlign: 'center',
                }}>
                Edit Details
              </Text>
            </TouchableOpacity>
          </View>

          {/* Share Button */}
          <View
            style={{
              paddingHorizontal: responsivePadding,
              paddingTop: 8,
            }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#28a745',
                paddingVertical: 16,
                borderRadius: 8,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Medium',
                  color: 'white',
                }}>
                Share Post
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: responsivePadding * 2 }} />
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
