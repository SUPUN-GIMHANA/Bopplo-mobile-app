import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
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
  TextInput,
  GestureResponderEvent,
  PixelRatio
} from 'react-native';

// Enhanced type definitions
type DeviceType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type DeviceCategory = 'phone' | 'tablet';
type ResponsiveSizes = {
  padding: Record<DeviceType, number>;
  fontSize: Record<DeviceType, number>;
  headerHeight: Record<DeviceType, number>;
  buttonHeight: Record<DeviceType, number>;
  iconSize: Record<DeviceType, number>;
  activityIcon: Record<DeviceType, number>;
  spacing: Record<DeviceType, number>;
  borderRadius: Record<DeviceType, number>;
};

export default function AIQuestionsUI() {
  const router = useRouter();
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
  const pixelRatio = PixelRatio.get();
  const fontScale = PixelRatio.getFontScale();

  // Enhanced breakpoints covering all devices
  const BREAKPOINTS = {
    xs: 320,   // iPhone SE (1st gen), very small Android
    sm: 375,   // iPhone SE (2nd/3rd gen), iPhone 12 mini
    md: 390,   // iPhone 12/13/14 Pro, most Android phones
    lg: 414,   // iPhone 12/13/14 Pro Max, large Android phones
    xl: 768,   // iPad mini, small tablets
    xxl: 1024  // iPad, large tablets
  };

  // Device category detection
  const getDeviceCategory = (): DeviceCategory => {
    return screenWidth >= BREAKPOINTS.xl ? 'tablet' : 'phone';
  };

  const getDeviceType = (): DeviceType => {
    if (screenWidth <= BREAKPOINTS.xs) return 'xs';
    if (screenWidth <= BREAKPOINTS.sm) return 'sm';
    if (screenWidth <= BREAKPOINTS.md) return 'md';
    if (screenWidth <= BREAKPOINTS.lg) return 'lg';
    if (screenWidth <= BREAKPOINTS.xl) return 'xl';
    return 'xxl';
  };

  const deviceType = getDeviceType();
  const deviceCategory = getDeviceCategory();
  const isTablet = deviceCategory === 'tablet';

  // Responsive sizing with device-specific adjustments
  const RESPONSIVE_SIZES: ResponsiveSizes = {
    // Padding values - adjusted for different screen densities
    padding: {
      xs: Math.max(14, screenWidth * 0.032),
      sm: Math.max(14, screenWidth * 0.037),
      md: Math.max(16, screenWidth * 0.041),
      lg: Math.max(18, screenWidth * 0.043),
      xl: Math.max(24, screenWidth * 0.031),
      xxl: Math.max(32, screenWidth * 0.031)
    },
    // Font size multipliers adjusted for font scale
    fontSize: {
      xs: Math.max(0.8, 0.85 / fontScale),
      sm: Math.max(0.85, 0.9 / fontScale),
      md: Math.max(0.9, 1.0 / fontScale),
      lg: Math.max(0.95, 1.05 / fontScale),
      xl: Math.max(1.0, 1.1 / fontScale),
      xxl: Math.max(1.1, 1.2 / fontScale)
    },
    // Header heights - proportional to screen height
    headerHeight: {
      xs: Math.max(90, screenHeight * 0.12),
      sm: Math.max(100, screenHeight * 0.13),
      md: Math.max(110, screenHeight * 0.14),
      lg: Math.max(120, screenHeight * 0.15),
      xl: Math.max(140, screenHeight * 0.16),
      xxl: Math.max(160, screenHeight * 0.17)
    },
    // Button heights - touch-friendly for all devices
    buttonHeight: {
      xs: Math.max(40, screenHeight * 0.05),
      sm: Math.max(44, screenHeight * 0.055),
      md: Math.max(48, screenHeight * 0.06),
      lg: Math.max(50, screenHeight * 0.062),
      xl: Math.max(54, screenHeight * 0.065),
      xxl: Math.max(58, screenHeight * 0.068)
    },
    // Icon sizes - scaled with pixel ratio
    iconSize: {
      xs: Math.max(16, 18 * pixelRatio * 0.5),
      sm: Math.max(18, 20 * pixelRatio * 0.5),
      md: Math.max(20, 22 * pixelRatio * 0.5),
      lg: Math.max(22, 24 * pixelRatio * 0.5),
      xl: Math.max(24, 26 * pixelRatio * 0.5),
      xxl: Math.max(26, 28 * pixelRatio * 0.5)
    },
    // Activity icon sizes
    activityIcon: {
      xs: Math.max(28, screenWidth * 0.07),
      sm: Math.max(32, screenWidth * 0.08),
      md: Math.max(36, screenWidth * 0.09),
      lg: Math.max(40, screenWidth * 0.096),
      xl: Math.max(44, screenWidth * 0.057),
      xxl: Math.max(48, screenWidth * 0.047)
    },
    // Spacing values
    spacing: {
      xs: Math.max(10, screenWidth * 0.024),
      sm: Math.max(10, screenWidth * 0.027),
      md: Math.max(12, screenWidth * 0.031),
      lg: Math.max(14, screenWidth * 0.034),
      xl: Math.max(16, screenWidth * 0.021),
      xxl: Math.max(20, screenWidth * 0.0195)
    },
    // Border radius values
    borderRadius: {
      xs: Math.max(8, screenWidth * 0.021),
      sm: Math.max(10, screenWidth * 0.027),
      md: Math.max(12, screenWidth * 0.031),
      lg: Math.max(14, screenWidth * 0.034),
      xl: Math.max(16, screenWidth * 0.021),
      xxl: Math.max(18, screenWidth * 0.018)
    }
  };

  const getResponsiveValue = (category: keyof ResponsiveSizes): number => {
    return RESPONSIVE_SIZES[category][deviceType];
  };

  // Safe area adjustments for different devices
  const getSafeAreaTop = (): number => {
    if (Platform.OS === 'ios') {
      // iPhone X and newer have different safe area tops
      if (screenHeight >= 812) return 44; // iPhone X and newer
      return 20; // iPhone 8 and older
    }
    return StatusBar.currentHeight || 0;
  };

  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const buttonHeight = getResponsiveValue('buttonHeight');
  const iconSize = getResponsiveValue('iconSize');
  const activityIconSize = getResponsiveValue('activityIcon');
  const spacing = getResponsiveValue('spacing');
  const borderRadius = getResponsiveValue('borderRadius');
  const safeAreaTop = getSafeAreaTop();

  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>('light-content');

  // State for form inputs
  const [destination, setDestination] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('');
  const [tripDuration, setTripDuration] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);

  const headerOverlayOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  // Animated values for header transition
  const headerImageOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const getResponsiveFontSize = (baseSize: number): number => {
    const scaledSize = baseSize * getResponsiveValue('fontSize');
    return Math.max(12, scaledSize); // Minimum font size for readability
  };

  const titleColor = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)'],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle: 'light-content' | 'dark-content' = value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      if (newStyle !== statusBarStyle) {
        setStatusBarStyle(newStyle);
      }
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY, statusBarStyle]);

  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  // Data arrays
  const quickDestinations = ['Paris', 'Tokyo', 'New York', 'London', 'Rome'];
  const interestCategories = ['Adventure', 'Food', 'History & Culture', 'Shopping', 'Nature', 'Relaxation'];
  const vibeOptions = ['Chill', 'Balanced', 'Packed'];

  const toggleSelection = (
    item: string,
    selectedArray: string[],
    setSelectedArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selectedArray.includes(item)) {
      setSelectedArray(selectedArray.filter(selected => selected !== item));
    } else {
      setSelectedArray([...selectedArray, item]);
    }
  };

  const renderChipButton = (
    title: string,
    isSelected: boolean,
    onPress: (event: GestureResponderEvent) => void
  ) => (
    <TouchableOpacity
      key={title}
      onPress={onPress}
      style={{
        backgroundColor: isSelected ? '#10b981' : '#f3f4f6',
        paddingHorizontal: Math.max(12, responsivePadding * 0.75),
        paddingVertical: Math.max(8, spacing * 0.67),
        borderRadius: borderRadius * 2,
        marginRight: spacing,
        marginBottom: spacing,
        minHeight: buttonHeight * 0.75,
        justifyContent: 'center',
        alignItems: 'center',
        // Enhanced touch target for better accessibility
        minWidth: isTablet ? 120 : 80,
      }}
    >
      <Text
        style={{
          color: isSelected ? '#ffffff' : '#374151',
          fontSize: getResponsiveFontSize(isTablet ? 15 : 14),
          fontFamily: fontsLoaded ? 'Poppins-Regular' : 'System',
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  const renderTextInput = (
    placeholder: string,
    value: string,
    onChangeText: (text: string) => void
  ) => (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={{
        marginBottom: spacing * 1.5,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#f9fafb',
        borderRadius: borderRadius * 1.5,
        paddingHorizontal: responsivePadding,
        paddingVertical: Math.max(12, responsivePadding * 0.75),
        fontSize: getResponsiveFontSize(isTablet ? 17 : 16),
        fontFamily: fontsLoaded ? 'Poppins-Regular' : 'System',
        minHeight: buttonHeight,
        // Better text input styling for different platforms
        ...(Platform.OS === 'ios' ? {} : { textAlignVertical: 'center' }),
      }}
      placeholderTextColor="#9ca3af"
      multiline={false}
      returnKeyType="done"
    />
  );

  const renderActionButton = (
    title: string,
    isPrimary: boolean = false,
    style?: object
  ) => (
    <TouchableOpacity
      style={{
        backgroundColor: isPrimary ? undefined : 'rgba(255, 255, 255, 0.95)',
        borderWidth: isPrimary ? 0 : 1,
        borderColor: isPrimary ? 'transparent' : '#10b981',
        borderRadius: borderRadius * 1.5,
        height: buttonHeight,
        paddingHorizontal: responsivePadding * 0.75,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        overflow: 'hidden',
        ...style
      }}
    >
      {isPrimary && title === 'Save Plan' && (
        <LinearGradient
          colors={['#059669', '#047857', '#065f46']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
      )}
      {isPrimary && title !== 'Save Plan' && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: '#10b981',
        }} />
      )}
      <Text
        style={{
          color: isPrimary ? '#ffffff' : '#10b981',
          fontSize: getResponsiveFontSize(isTablet ? 15 : 14),
          fontFamily: fontsLoaded ? (isPrimary ? 'Poppins-Medium' : 'Poppins-Regular') : 'System',
          fontWeight: isPrimary ? '600' : '500',
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />

      {/* Header */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: HEADER_HEIGHT,
        zIndex: 10,
      }}>
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            opacity: headerImageOpacity,
          }}
        >
          <ImageBackground
            source={require('../../assets/images/7 2.png')}
            style={{
              width: '100%',
              height: '100%',
            }}
            imageStyle={{
              borderBottomLeftRadius: borderRadius * 1.8,
              borderBottomRightRadius: borderRadius * 1.8,
              resizeMode: 'cover'
            }}
          >
            <View style={{
              flex: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              borderBottomLeftRadius: borderRadius * 1.8,
              borderBottomRightRadius: borderRadius * 1.8,
            }} />
          </ImageBackground>
        </Animated.View>

        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#ffffff',
            borderBottomLeftRadius: borderRadius * 1.8,
            borderBottomRightRadius: borderRadius * 1.8,
            opacity: headerOverlayOpacity,
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: responsivePadding,
            paddingTop: safeAreaTop + spacing,
            height: HEADER_HEIGHT,
          }}
        >
          <TouchableOpacity
            style={{
              padding: spacing * 0.75,
              minWidth: 44,
              minHeight: 44,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons
              name="menu"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>

          <Animated.Text
            style={{
              fontSize: getResponsiveFontSize(isTablet ? 28 : 24),
              fontFamily: fontsLoaded ? 'Playwrite_US_Modern-Regular' : 'System',
              letterSpacing: 0.5,
              color: titleColor,
            }}
          >
            Bopplo
          </Animated.Text>

          <TouchableOpacity
            style={{
              padding: spacing * 0.75,
              minWidth: 44,
              minHeight: 44,
              justifyContent: 'center',
              alignItems: 'center',
            }} onPress={() => router.replace('common/NotiScreen')}
          >
            <Ionicons
              name="notifications-outline"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <Animated.ScrollView
        style={{
          flex: 1,
          backgroundColor: '#ffffff',
          marginTop: HEADER_HEIGHT - 20,
        }}
        contentContainerStyle={{
          paddingBottom: responsivePadding * 2,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={{
          backgroundColor: '#ffffff',
          borderTopLeftRadius: borderRadius * 1.8,
          borderTopRightRadius: borderRadius * 1.8,
        }}>
          <View style={{ padding: responsivePadding }}>
            <Text
              style={{
                marginBottom: spacing * 2,
                textAlign: 'center',
                color: '#1f2937',
                fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                fontSize: getResponsiveFontSize(isTablet ? 22 : 20),
                lineHeight: getResponsiveFontSize(isTablet ? 30 : 28),
              }}
            >
              Let our AI plan your perfect trip based on your preferences!
            </Text>

            {/* AI Questions Section */}
            <View style={{ marginBottom: spacing * 2 }}>
              <Text
                style={{
                  marginBottom: spacing * 1.5,
                  color: '#374151',
                  fontSize: getResponsiveFontSize(isTablet ? 20 : 18),
                  fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                }}
              >
                AI Questions
              </Text>

              {renderTextInput('Where do you want to go?', destination, setDestination)}

              <View style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginBottom: spacing * 1.5,
              }}>
                {quickDestinations.map((dest) =>
                  renderChipButton(
                    dest,
                    selectedDestinations.includes(dest),
                    () => toggleSelection(dest, selectedDestinations, setSelectedDestinations)
                  )
                )}
              </View>

              {renderTextInput('When are you going?', dateRange, setDateRange)}
              {renderTextInput('How long is your trip?', tripDuration, setTripDuration)}
              {renderTextInput("What's your budget?", budget, setBudget)}

              <View style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginBottom: spacing * 1.5,
              }}>
                {interestCategories.map((interest) =>
                  renderChipButton(
                    interest,
                    selectedInterests.includes(interest),
                    () => toggleSelection(interest, selectedInterests, setSelectedInterests)
                  )
                )}
              </View>

              <View style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginBottom: spacing * 2,
              }}>
                {vibeOptions.map((vibe) =>
                  renderChipButton(
                    vibe,
                    selectedVibes.includes(vibe),
                    () => toggleSelection(vibe, selectedVibes, setSelectedVibes)
                  )
                )}
              </View>
            </View>

            {/* AI Suggested Plan Section */}
            <View style={{ marginBottom: spacing * 2 }}>
              <Text
                style={{
                  marginBottom: spacing * 1.5,
                  color: '#374151',
                  fontSize: getResponsiveFontSize(isTablet ? 20 : 18),
                  fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                }}
              >
                AI Suggested Plan
              </Text>

              <View style={{
                marginBottom: spacing * 1.5,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                backgroundColor: '#f9fafb',
                borderRadius: borderRadius * 2,
                padding: responsivePadding,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  marginBottom: spacing * 1.5,
                }}>
                  <View
                    style={{
                      width: activityIconSize,
                      height: activityIconSize,
                      backgroundColor: '#10b981',
                      borderRadius: borderRadius,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: spacing * 0.25,
                      marginRight: spacing * 1.5,
                    }}
                  >
                    <Ionicons name="location" size={activityIconSize * 0.5} color="white" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        marginBottom: spacing * 0.5,
                        color: '#374151',
                        fontSize: getResponsiveFontSize(isTablet ? 17 : 16),
                        fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                      }}
                    >
                      Paris Itinerary
                    </Text>
                    <Text
                      style={{
                        color: '#6b7280',
                        fontSize: getResponsiveFontSize(isTablet ? 15 : 14),
                        fontFamily: fontsLoaded ? 'Poppins-Regular' : 'System',
                        lineHeight: getResponsiveFontSize(isTablet ? 22 : 20),
                      }}
                    >
                      Explore the City of Light. Explore immersive dining at a 3-star restaurant inspired by the Seine River. All in your budget.
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    height: Math.max(120, screenHeight * (isTablet ? 0.18 : 0.15)),
                    borderRadius: borderRadius * 1.5,
                    overflow: 'hidden',
                  }}
                >
                  <ImageBackground
                    source={require('../../assets/images/Paris, France 2.png')}
                    style={{
                      width: '100%',
                      height: '100%',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    imageStyle={{
                      resizeMode: 'cover'
                    }}
                  />
                </View>
              </View>
            </View>

            {/* Budget Overview Section */}
            <View style={{ marginBottom: spacing * 2 }}>
              <Text
                style={{
                  marginBottom: spacing * 1.5,
                  color: '#374151',
                  fontSize: getResponsiveFontSize(isTablet ? 20 : 18),
                  fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                }}
              >
                Budget Overview
              </Text>

              <View style={{
                borderWidth: 1,
                borderColor: '#e5e7eb',
                backgroundColor: '#f9fafb',
                borderRadius: borderRadius * 2,
                padding: responsivePadding,
              }}>
                <Text
                  style={{
                    marginBottom: spacing * 0.5,
                    color: '#6b7280',
                    fontSize: getResponsiveFontSize(isTablet ? 15 : 14),
                    fontFamily: fontsLoaded ? 'Poppins-Regular' : 'System',
                  }}
                >
                  Estimated Total Cost
                </Text>
                <Text
                  style={{
                    color: '#374151',
                    fontSize: getResponsiveFontSize(isTablet ? 36 : 32),
                    fontFamily: fontsLoaded ? 'Poppins-Medium' : 'System',
                  }}
                >
                  $2,500
                </Text>
              </View>
            </View>

            {/* Action Buttons Section */}
            <View style={{ marginBottom: spacing * 2 }}>
              <ImageBackground
                source={require('../../assets/images/eb1c3561-a558-4895-8466-bdc0d6f33983_removalai_preview 1.png')}
                style={{
                  width: '101%',
                  height: Math.max(200, screenHeight * (isTablet ? 0.28 : 0.25)),
                  overflow: 'hidden',
                }}
                imageStyle={{
                  resizeMode: 'contain'
                }}
              >
                <View style={{
                  flex: 1,
                  justifyContent: 'flex-end',
                  padding: responsivePadding,
                }}>
                  <View style={{
                    flexDirection: isTablet || deviceType === 'lg' ? 'row' : 'column',
                    justifyContent: 'space-between',
                    marginBottom: spacing,
                  }}>
                    {[
                      { title: 'Save Plan', isPrimary: true },
                      { title: 'Edit Plan', isPrimary: false },
                      { title: 'Share Plan', isPrimary: false }
                    ].map((button, index) => (
                      <View
                        key={button.title}
                        style={{
                          flex: isTablet || deviceType === 'lg' ? 1 : undefined,
                          width: isTablet || deviceType === 'lg' ? undefined : '100%',
                          marginHorizontal: isTablet || deviceType === 'lg' ? (index === 1 ? spacing * 0.75 : 0) : 0,
                          marginVertical: isTablet || deviceType === 'lg' ? 0 : spacing * 0.5,
                        }}
                      >
                        {renderActionButton(button.title, button.isPrimary)}
                      </View>
                    ))}
                  </View>

                  {renderActionButton('Export as PDF', false, {
                    width: '100%'
                  })}
                </View>
              </ImageBackground>
            </View>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
