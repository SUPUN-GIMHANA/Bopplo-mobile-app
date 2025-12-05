import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useFonts } from 'expo-font';

const FONT_FAMILY = 'Poppins-Regular';
const FONT_FAMILY_SEMI_BOLD = 'Poppins-SemiBold';

// Device type constants
const DEVICE_TYPES = {
  SMALL_PHONE: 'small_phone',
  MEDIUM_PHONE: 'medium_phone',
  LARGE_PHONE: 'large_phone',
  SMALL_TABLET: 'small_tablet',
  LARGE_TABLET: 'large_tablet',
} as const;

type DeviceType = (typeof DEVICE_TYPES)[keyof typeof DEVICE_TYPES];

export default function SettingsUI() {
  const [notifications, setNotifications] = useState({
    tripReminders: true,
    newFollowerAlerts: false,
    commentsLikes: false,
    bookingConfirmations: true,
  });

  const [notificationExpanded, setNotificationExpanded] = useState(false);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  // Enhanced device detection
  const deviceInfo = useMemo(() => {
    const { width, height } = dimensions;
    const aspectRatio = height / width;
    const isLandscape = width > height;
    const screenSize = Math.sqrt(width * width + height * height);

    let deviceType: DeviceType;
    let isTablet = false;

    if (width < 350) {
      deviceType = DEVICE_TYPES.SMALL_PHONE;
    } else if (width < 400) {
      deviceType = DEVICE_TYPES.MEDIUM_PHONE;
    } else if (width < 500) {
      deviceType = DEVICE_TYPES.LARGE_PHONE;
    } else if (width < 800) {
      deviceType = DEVICE_TYPES.SMALL_TABLET;
      isTablet = true;
    } else {
      deviceType = DEVICE_TYPES.LARGE_TABLET;
      isTablet = true;
    }

    return {
      width,
      height,
      aspectRatio,
      isLandscape,
      screenSize,
      deviceType,
      isTablet,
      isSmallDevice: deviceType === DEVICE_TYPES.SMALL_PHONE,
      isMediumDevice: deviceType === DEVICE_TYPES.MEDIUM_PHONE,
      isLargeDevice: deviceType === DEVICE_TYPES.LARGE_PHONE,
      isSmallTablet: deviceType === DEVICE_TYPES.SMALL_TABLET,
      isLargeTablet: deviceType === DEVICE_TYPES.LARGE_TABLET,
    };
  }, [dimensions]);

  // Enhanced scaling functions
  const scalingFunctions = useMemo(() => {
    const baseWidth = 375; // iPhone X base width
    const baseHeight = 812; // iPhone X base height
    const { width, height, deviceType, isTablet } = deviceInfo;

    const getScaleFactor = () => {
      switch (deviceType) {
        case DEVICE_TYPES.SMALL_PHONE:
          return 0.85;
        case DEVICE_TYPES.MEDIUM_PHONE:
          return 0.95;
        case DEVICE_TYPES.LARGE_PHONE:
          return 1.05;
        case DEVICE_TYPES.SMALL_TABLET:
          return 1.3;
        case DEVICE_TYPES.LARGE_TABLET:
          return 1.5;
        default:
          return 1;
      }
    };

    const scaleFactor = getScaleFactor();

    const scale = (size: number): number => {
      const ratio = width / baseWidth;
      return size * ratio * scaleFactor;
    };

    const moderateScale = (size: number, factor = 0.5): number => {
      return size + (scale(size) - size) * factor;
    };

    const verticalScale = (size: number): number => {
      return (height / baseHeight) * size * (isTablet ? 1.2 : 1);
    };

    const fontScale = (size: number): number => {
      const maxFontScale = Platform.OS === 'ios' ? 1.3 : 1.2;
      const minFontScale = 0.8;
      const calculatedScale = moderateScale(size, 0.3);
      return Math.max(minFontScale * size, Math.min(maxFontScale * size, calculatedScale));
    };

    return { scale, moderateScale, verticalScale, fontScale };
  }, [deviceInfo]);

  // Enhanced responsive values
  const responsive = useMemo(() => {
    const { scale, moderateScale, verticalScale, fontScale } = scalingFunctions;
    const { isLandscape, isTablet, isSmallDevice, height, width } = deviceInfo;

    return {
      // Layout dimensions
      containerHorizontal: scale(20),
      containerVertical: verticalScale(20),
      itemPadding: scale(16),
      sectionSpacing: verticalScale(24),

      // Font sizes with better scaling
      titleSize: fontScale(isTablet ? 36 : 30),
      subtitleSize: fontScale(isTablet ? 20 : 18),
      sectionTitleSize: fontScale(isTablet ? 28 : 24),
      itemTextSize: fontScale(isTablet ? 18 : 16),
      subItemTextSize: fontScale(isTablet ? 17 : 15),

      // Icon sizes
      settingsIconSize: moderateScale(isTablet ? 30 : 26),
      arrowIconSize: moderateScale(isTablet ? 24 : 20),
      buttonIconSize: moderateScale(isTablet ? 20 : 18),
      peopleIconSize: moderateScale(isTablet ? 26 : 22),

      // Heights and dimensions
      headerHeight: (() => {
        if (isLandscape) return height * 0.45;
        if (isTablet) return height * 0.4;
        if (isSmallDevice) return Math.max(height * 0.32, 240);
        return height * 0.35;
      })(),
      itemMinHeight: verticalScale(isTablet ? 56 : 48),
      buttonHeight: verticalScale(isTablet ? 50 : 44),

      // Border radius
      buttonRadius: scale(isTablet ? 28 : 25),
      cardRadius: scale(isTablet ? 16 : 12),
      containerRadius: scale(isTablet ? 28 : 24),

      // Spacing
      profileBottomSpacing: verticalScale(isTablet ? 32 : 24),
      buttonSpacing: scale(isTablet ? 16 : 12),
      switchScale: isTablet ? 1.2 : isSmallDevice ? 0.9 : 1.0,

      // Button layout
      buttonLayout: {
        flexDirection: isSmallDevice || (isLandscape && !isTablet) ? 'column' : 'row',
        buttonWidth: isSmallDevice ? '85%' : isTablet ? scale(150) : scale(120),
      },

      // Content layout
      maxContentWidth: isTablet ? Math.min(width * 0.8, 600) : width,
      footerHeight: (() => {
        if (isTablet) return Math.min(height * 0.2, 400);
        if (isSmallDevice) return Math.max(height * 0.12, 90);
        return Math.max(height * 0.15, 80);
      })(),
    };
  }, [scalingFunctions, deviceInfo]);

  type NotificationKey = keyof typeof notifications;

  const toggleNotification = useCallback((key: NotificationKey) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  type SettingsItemProps = {
    title: string;
    onPress: () => void;
    showArrow?: boolean;
    isLogout?: boolean;
  };

  const SettingsItem: React.FC<SettingsItemProps> = React.memo(
    ({ title, onPress, showArrow = true, isLogout = false }) => {
      return (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: responsive.containerHorizontal,
            paddingVertical: responsive.itemPadding,
            minHeight: responsive.itemMinHeight,
            maxWidth: responsive.maxContentWidth,
            alignSelf: 'center',
            width: '100%',
          }}
          onPress={onPress}
          activeOpacity={0.7}>
          <Text
            style={{
              fontSize: responsive.itemTextSize,
              fontWeight: '500',
              color: isLogout ? '#EF4444' : '#111827',
              flex: 1,
              fontFamily: FONT_FAMILY_SEMI_BOLD,
            }}>
            {title}
          </Text>
          {showArrow && !isLogout && (
            <Ionicons name="chevron-forward" size={responsive.arrowIconSize} color="#9CA3AF" />
          )}
        </TouchableOpacity>
      );
    }
  );

  type NotificationItemProps = {
    title: string;
    value: boolean;
    onToggle: () => void;
  };

  const NotificationItem: React.FC<NotificationItemProps> = React.memo(
    ({ title, value, onToggle }) => (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: responsive.containerHorizontal + scalingFunctions.scale(8),
          paddingVertical: responsive.itemPadding - scalingFunctions.scale(2),
          minHeight: responsive.itemMinHeight - scalingFunctions.scale(4),
        }}>
        <Text
          style={{
            fontSize: responsive.subItemTextSize,
            color: '#374151',
            flex: 1,
            marginRight: scalingFunctions.scale(12),
            fontFamily: fontsLoaded ? FONT_FAMILY : 'System',
          }}>
          {title}
        </Text>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#E5E7EB', true: '#10B981' }}
          thumbColor="#FFFFFF"
          style={{
            transform: [{ scaleX: responsive.switchScale }, { scaleY: responsive.switchScale }],
          }}
        />
      </View>
    )
  );

  const Separator = React.memo(() => (
    <View
      style={{
        height: 1,
        backgroundColor: '#F3F4F6',
        marginHorizontal: responsive.containerHorizontal,
        maxWidth: responsive.maxContentWidth,
        alignSelf: 'center',
        width: '100%',
      }}
    />
  ));

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('../../assets/fonts/Poppins/Poppins-SemiBold.ttf'),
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
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: 'white',
      }}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
        }}>
        {/* Header with Profile */}
        <View
          style={{
            position: 'relative',
            height: responsive.headerHeight,
            width: '100%',
            maxWidth: responsive.maxContentWidth,
          }}>
          <Image
            source={require('../../assets/images/Madisons_Footsteps-1-2-1440x1922 1.png')}
            style={{
              width: '100%',
              height: '100%',
            }}
            resizeMode="cover"
          />

          {/* Gradient Overlay */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
            }}
          />

          {/* Profile Section */}
          <View
            style={{
              position: 'absolute',
              bottom: responsive.profileBottomSpacing,
              left: responsive.containerHorizontal,
              right: responsive.containerHorizontal,
              alignItems: 'center',
            }}>
            {/* Name and Settings */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: responsive.sectionSpacing,
                width: '100%',
              }}>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text
                  style={{
                    fontSize: responsive.titleSize,
                    color: 'white',
                    textAlign: 'center',
                    textShadowColor: 'rgba(0, 0, 0, 0.5)',
                    textShadowOffset: { width: 0, height: 1 },
                    textShadowRadius: 2,
                    marginBottom: scalingFunctions.scale(4),
                    fontFamily: FONT_FAMILY_SEMI_BOLD,
                  }}>
                  Emily Tanaka
                </Text>
                <Text
                  style={{
                    fontSize: responsive.subtitleSize,
                    color: 'rgba(255, 255, 255, 0.9)',
                    textAlign: 'center',
                    textShadowColor: 'rgba(0, 0, 0, 0.3)',
                    textShadowOffset: { width: 0, height: 1 },
                    textShadowRadius: 1,
                    fontFamily: FONT_FAMILY,
                  }}>
                  Sydney, Australia
                </Text>
              </View>

              {/* Settings Button */}
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: responsive.buttonHeight,
                  height: responsive.buttonHeight,
                  borderRadius: responsive.buttonHeight / 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                }}
                activeOpacity={0.7}>
                <Ionicons
                  name="settings-outline"
                  size={responsive.settingsIconSize}
                  color="white"
                />
              </TouchableOpacity>
            </View>

            {/* Action Buttons */}
            <View
              style={{
                flexDirection: responsive.buttonLayout.flexDirection as 'row' | 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: responsive.buttonSpacing,
                width: '100%',
              }}>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: scalingFunctions.scale(20),
                  paddingVertical: scalingFunctions.scale(12),
                  borderRadius: responsive.buttonRadius,
                  backgroundColor: '#10B981',
                  minHeight: responsive.buttonHeight,
                  minWidth:
                    typeof responsive.buttonLayout.buttonWidth === 'string'
                      ? parseFloat(responsive.buttonLayout.buttonWidth)
                      : scalingFunctions.scale(responsive.buttonLayout.buttonWidth),
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                }}
                activeOpacity={0.8}>
                <Ionicons
                  name="chatbubble-outline"
                  size={responsive.buttonIconSize}
                  color="white"
                />
                <Text
                  style={{
                    marginLeft: scalingFunctions.scale(8),
                    fontSize: responsive.itemTextSize,
                    color: 'white',
                    fontFamily: FONT_FAMILY_SEMI_BOLD,
                  }}>
                  Say Hi
                </Text>
              </TouchableOpacity>

              <BlurView
                style={{
                  borderRadius: responsive.buttonRadius,
                  overflow: 'hidden',
                }}
                intensity={10}
                tint="light">
                <TouchableOpacity
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: responsive.buttonHeight,
                    height: responsive.buttonHeight,
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }}
                  activeOpacity={0.8}>
                  <Ionicons name="people-outline" size={responsive.peopleIconSize} color="white" />
                </TouchableOpacity>
              </BlurView>
            </View>
          </View>
        </View>

        {/* Settings Content */}
        <BlurView
          style={{
            flex: 1,
            width: '100%',
            maxWidth: responsive.maxContentWidth,
            marginTop: -responsive.containerRadius,
            borderTopLeftRadius: responsive.containerRadius,
            borderTopRightRadius: responsive.containerRadius,
            overflow: 'hidden',
            minHeight: deviceInfo.height * 0.6,
          }}
          intensity={20}
          tint="light">
          <View
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              flex: 1,
              borderTopLeftRadius: responsive.containerRadius,
              borderTopRightRadius: responsive.containerRadius,
              paddingTop: responsive.sectionSpacing,
            }}>
            <Text
              style={{
                fontSize: responsive.sectionTitleSize,
                textAlign: 'center',
                color: '#111827',
                marginBottom: responsive.sectionSpacing,
                paddingHorizontal: responsive.containerHorizontal,
                fontFamily: FONT_FAMILY_SEMI_BOLD,
              }}>
              Settings
            </Text>

            {/* Settings Items */}
            <View style={{ flex: 1 }}>
              <SettingsItem
                title="Account Settings"
                onPress={() => console.log('Account Settings pressed')}
              />
              <Separator />

              <SettingsItem
                title="Travel Preference"
                onPress={() => console.log('Travel Preference pressed')}
              />
              <Separator />

              {/* Expandable Notification Settings */}
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: responsive.containerHorizontal,
                  paddingVertical: responsive.itemPadding,
                  minHeight: responsive.itemMinHeight,
                  maxWidth: responsive.maxContentWidth,
                  alignSelf: 'center',
                  width: '100%',
                }}
                onPress={() => setNotificationExpanded(!notificationExpanded)}
                activeOpacity={0.7}>
                <Text
                  style={{
                    fontSize: responsive.itemTextSize,
                    fontWeight: '500',
                    color: '#111827',
                    flex: 1,
                    fontFamily: FONT_FAMILY_SEMI_BOLD,
                  }}>
                  Notification Settings
                </Text>
                <Ionicons
                  name={notificationExpanded ? 'chevron-up' : 'chevron-down'}
                  size={responsive.arrowIconSize}
                  color="#9CA3AF"
                />
              </TouchableOpacity>

              {notificationExpanded && (
                <View
                  style={{
                    width: '100%',
                    paddingHorizontal: responsive.containerHorizontal,
                    marginBottom: responsive.itemPadding,
                  }}>
                  <View
                    style={{
                      borderRadius: responsive.cardRadius,
                      overflow: 'hidden',
                      backgroundColor: 'rgba(249, 250, 251, 0.9)',
                      borderWidth: 1,
                      borderColor: 'rgba(229, 231, 235, 0.5)',
                    }}>
                    <NotificationItem
                      title="Trip reminders"
                      value={notifications.tripReminders}
                      onToggle={() => toggleNotification('tripReminders')}
                    />
                    <View
                      style={{
                        height: 1,
                        backgroundColor: 'rgba(229, 231, 235, 0.8)',
                        marginHorizontal: scalingFunctions.scale(16),
                      }}
                    />
                    <NotificationItem
                      title="New follower alerts"
                      value={notifications.newFollowerAlerts}
                      onToggle={() => toggleNotification('newFollowerAlerts')}
                    />
                    <View
                      style={{
                        height: 1,
                        backgroundColor: 'rgba(229, 231, 235, 0.8)',
                        marginHorizontal: scalingFunctions.scale(16),
                      }}
                    />
                    <NotificationItem
                      title="Comments & likes"
                      value={notifications.commentsLikes}
                      onToggle={() => toggleNotification('commentsLikes')}
                    />
                    <View
                      style={{
                        height: 1,
                        backgroundColor: 'rgba(229, 231, 235, 0.8)',
                        marginHorizontal: scalingFunctions.scale(16),
                      }}
                    />
                    <NotificationItem
                      title="Booking confirmations"
                      value={notifications.bookingConfirmations}
                      onToggle={() => toggleNotification('bookingConfirmations')}
                    />
                  </View>
                </View>
              )}

              <Separator />
              <SettingsItem
                title="Privacy & Security"
                onPress={() => console.log('Privacy & Security pressed')}
              />
              <Separator />

              <SettingsItem
                title="App Settings"
                onPress={() => console.log('App Settings pressed')}
              />
              <Separator />

              <SettingsItem
                title="Help & Support"
                onPress={() => console.log('Help & Support pressed')}
              />
              <Separator />

              <SettingsItem
                title="Log out"
                onPress={() => console.log('Log out pressed')}
                showArrow={false}
                isLogout={true}
              />
            </View>
          </View>
        </BlurView>

        {/* Footer Image */}
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            height: responsive.footerHeight,
            width: '100%',
            maxWidth: responsive.maxContentWidth,
          }}>
          <Image
            source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
            style={{
              width: '120%',
              height: '110%',
            }}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
