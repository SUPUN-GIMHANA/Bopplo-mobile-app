import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, ImageBackground, Platform, SafeAreaView, StatusBar, TouchableOpacity, View, Text, Alert } from 'react-native';

type DeviceType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type ResponsiveSizes = {
  padding: Record<DeviceType, number>;
  fontSize: Record<DeviceType, number>;
  headerHeight: Record<DeviceType, number>;
  buttonHeight: Record<DeviceType, number>;
  iconSize: Record<DeviceType, number>;
  activityIcon: Record<DeviceType, number>;
  spacing: Record<DeviceType, number>;
  borderRadius: Record<DeviceType, number>;
  notificationPadding: Record<DeviceType, number>;
};

interface NotificationItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle: string;
  time: string;
  type: 'travel' | 'social';
  isRead?: boolean;
  actionType?: 'flight' | 'hotel' | 'offer' | 'memory' | 'follow' | 'comment' | 'mention' | 'like' | 'feature';
}

const NotificationCard = ({
                            item,
                            responsiveSizes,
                            deviceType,
                            onPress,
                            onMenuPress
                          }: {
  item: NotificationItem;
  responsiveSizes: ResponsiveSizes;
  deviceType: DeviceType;
  onPress: (item: NotificationItem) => void;
  onMenuPress: (item: NotificationItem) => void;
}) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const activityIconSize = responsiveSizes.activityIcon[deviceType];
  const cardPadding = responsiveSizes.notificationPadding[deviceType];
  const borderRadius = responsiveSizes.borderRadius[deviceType];
  const spacing = responsiveSizes.spacing[deviceType];

  const getResponsiveFontSize = (baseSize: number): number => {
    return baseSize * responsiveSizes.fontSize[deviceType];
  };

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View
        style={{
          transform: [{ scale: scaleValue }],
          flexDirection: 'row',
          alignItems: 'flex-start',
          marginBottom: spacing,
          paddingHorizontal: cardPadding,
          paddingVertical: cardPadding * 0.6,
          backgroundColor: item.isRead ? 'transparent' : '#F8FAFC',
          borderRadius: borderRadius,
          marginHorizontal: responsiveSizes.padding[deviceType],
          borderLeftWidth: item.isRead ? 0 : Math.max(2, deviceType === 'xs' ? 2 : 3),
          borderLeftColor: item.isRead ? 'transparent' : '#0D9488',
        }}
      >
        <View
          style={{
            width: activityIconSize + (deviceType === 'xs' ? 6 : 8),
            height: activityIconSize + (deviceType === 'xs' ? 6 : 8),
            backgroundColor: item.iconBg,
            borderRadius: (activityIconSize + (deviceType === 'xs' ? 6 : 8)) / 2,
            marginRight: spacing * 0.75,
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Ionicons
            name={item.icon}
            size={activityIconSize * (deviceType === 'xs' ? 0.55 : 0.6)}
            color={item.iconColor}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: getResponsiveFontSize(deviceType === 'xs' ? 13 : 14),
              fontWeight: item.isRead ? '400' : '600',
              color: item.isRead ? '#6B7280' : '#1F2937',
              marginBottom: spacing * 0.25,
              lineHeight: getResponsiveFontSize(deviceType === 'xs' ? 18 : 20),
              fontFamily: 'Poppins-Medium'
            }}
            numberOfLines={deviceType === 'xs' ? 2 : undefined}
          >
            {item.title}
          </Text>
          <Text
            style={{
              fontSize: getResponsiveFontSize(deviceType === 'xs' ? 11 : 12),
              color: '#6B7280',
              marginBottom: spacing * 0.25,
              lineHeight: getResponsiveFontSize(deviceType === 'xs' ? 16 : 18),
              fontFamily: 'Poppins-Medium'
            }}
            numberOfLines={deviceType === 'xs' ? 2 : undefined}
          >
            {item.subtitle}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing * 0.1 }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(deviceType === 'xs' ? 10 : 11),
                color: '#9CA3AF',
                fontFamily: 'Poppins-Medium'
              }}
            >
              {item.time}
            </Text>
            {!item.isRead && (
              <View style={{
                width: deviceType === 'xs' ? 6 : 8,
                height: deviceType === 'xs' ? 6 : 8,
                borderRadius: deviceType === 'xs' ? 3 : 4,
                backgroundColor: '#0D9488',
                marginLeft: spacing * 0.5
              }} />
            )}
          </View>
        </View>
        <TouchableOpacity
          style={{
            padding: deviceType === 'xs' ? 6 : 8,
            marginLeft: spacing * 0.25
          }}
          onPress={() => onMenuPress(item)}
        >
          <Ionicons
            name="ellipsis-horizontal"
            size={deviceType === 'xs' ? 14 : 16}
            color="#9CA3AF"
          />
        </TouchableOpacity>
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function NotiScreen() {
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  const BREAKPOINTS = {
    xs: 320,   // Very small phones
    sm: 375,   // Small phones (iPhone SE, etc.)
    md: 414,   // Medium phones (iPhone 11, etc.)
    lg: 768,   // Large phones/small tablets
    xl: 1024,  // Tablets
    xxl: 1200  // Large tablets
  };

  const getDeviceType = (): DeviceType => {
    if (screenWidth < BREAKPOINTS.sm) return 'xs';
    if (screenWidth < BREAKPOINTS.md) return 'sm';
    if (screenWidth < BREAKPOINTS.lg) return 'md';
    if (screenWidth < BREAKPOINTS.xl) return 'lg';
    if (screenWidth < BREAKPOINTS.xxl) return 'xl';
    return 'xxl';
  };

  const deviceType = getDeviceType();
  const isTablet = deviceType === 'xl' || deviceType === 'xxl';
  const isSmallDevice = deviceType === 'xs' || deviceType === 'sm';

  const RESPONSIVE_SIZES: ResponsiveSizes = {
    // Padding values - more granular control
    padding: {
      xs: 12,    // Smaller padding for tiny screens
      sm: 16,    // Standard small phone padding
      md: 20,    // Medium phone padding
      lg: 24,    // Large phone padding
      xl: 32,    // Tablet padding
      xxl: 48    // Large tablet padding
    },
    // Font size multipliers
    fontSize: {
      xs: 0.8,   // Smaller text for tiny screens
      sm: 0.85,  // Slightly smaller for small phones
      md: 1,     // Base size for medium phones
      lg: 1.05,  // Slightly larger for large phones
      xl: 1.15,  // Larger for tablets
      xxl: 1.25  // Largest for big tablets
    },
    // Header heights - responsive to screen size
    headerHeight: {
      xs: 90,    // Compact header for small screens
      sm: 100,   // Standard small phone header
      md: 120,   // Medium phone header
      lg: 140,   // Large phone header
      xl: 160,   // Tablet header
      xxl: 180   // Large tablet header
    },
    // Button heights
    buttonHeight: {
      xs: 40,    // Smaller buttons for tiny screens
      sm: 44,    // Standard small button
      md: 48,    // Medium button
      lg: 52,    // Large button
      xl: 56,    // Tablet button
      xxl: 60    // Large tablet button
    },
    // Icon sizes
    iconSize: {
      xs: 14,    // Smaller icons
      sm: 16,    // Small icons
      md: 18,    // Medium icons
      lg: 20,    // Large icons
      xl: 22,    // Tablet icons
      xxl: 26    // Large tablet icons
    },
    // Activity/notification icon sizes
    activityIcon: {
      xs: 24,    // Compact activity icons
      sm: 28,    // Small activity icons
      md: 32,    // Medium activity icons
      lg: 36,    // Large activity icons
      xl: 40,    // Tablet activity icons
      xxl: 44    // Large tablet activity icons
    },
    // Spacing between elements
    spacing: {
      xs: 8,     // Tight spacing
      sm: 10,    // Small spacing
      md: 12,    // Medium spacing
      lg: 14,    // Large spacing
      xl: 16,    // Tablet spacing
      xxl: 20    // Large tablet spacing
    },
    // Border radius values
    borderRadius: {
      xs: 8,     // Smaller radius
      sm: 10,    // Small radius
      md: 12,    // Medium radius
      lg: 14,    // Large radius
      xl: 16,    // Tablet radius
      xxl: 18    // Large tablet radius
    },
    // Notification card padding
    notificationPadding: {
      xs: 12,    // Compact card padding
      sm: 14,    // Small card padding
      md: 16,    // Medium card padding
      lg: 18,    // Large card padding
      xl: 20,    // Tablet card padding
      xxl: 24    // Large tablet card padding
    }
  };

  const getResponsiveValue = (category: keyof ResponsiveSizes): number => {
    return RESPONSIVE_SIZES[category][deviceType];
  };

  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>('light-content');
  const [activeTab, setActiveTab] = useState<'travel' | 'social'>('travel');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const scrollY = useRef(new Animated.Value(0)).current;

  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = isSmallDevice ? 20 : 30;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');
  const spacing = getResponsiveValue('spacing');
  const borderRadius = getResponsiveValue('borderRadius');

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
      setStatusBarStyle(value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content');
    });

    return () => {
      scrollY.removeListener(listener);
    };
  }, [scrollY, SCROLL_THRESHOLD]);

  // Initialize notifications
  useEffect(() => {
    const initialNotifications: NotificationItem[] = [
      // Travel notifications
      {
        id: '1',
        icon: 'checkmark-circle',
        iconColor: '#10B981',
        iconBg: '#ECFDF5',
        title: 'Flight reminder - Australia to Sri Lanka',
        subtitle: 'Your flight departs at 5:30 PM from Terminal 2',
        time: '2 hrs ago',
        type: 'travel',
        isRead: false,
        actionType: 'flight'
      },
      {
        id: '2',
        icon: 'bed',
        iconColor: '#8B5CF6',
        iconBg: '#F3E8FF',
        title: 'Hotel booking confirmed: The Ritz, Paris',
        subtitle: 'Your check-in is on March 15 at 2:00 PM',
        time: '5 hrs ago',
        type: 'travel',
        isRead: false,
        actionType: 'hotel'
      },
      {
        id: '3',
        icon: 'pricetag',
        iconColor: '#F59E0B',
        iconBg: '#FEF3C7',
        title: 'Get 15% off your next hotel booking!',
        subtitle: 'Limited-time offer valid until April 30',
        time: 'Yesterday',
        type: 'travel',
        isRead: true,
        actionType: 'offer'
      },
      {
        id: '4',
        icon: 'airplane',
        iconColor: '#3B82F6',
        iconBg: '#DBEAFE',
        title: 'Your Rome trip: 1 year ago today!',
        subtitle: 'Relive your adventure — view your trip album',
        time: '1 week ago',
        type: 'travel',
        isRead: true,
        actionType: 'memory'
      },
      // Social notifications
      {
        id: '5',
        icon: 'person-add',
        iconColor: '#10B981',
        iconBg: '#ECFDF5',
        title: 'Anna started following you',
        subtitle: 'Connect and explore their travel stories',
        time: '3 hrs ago',
        type: 'social',
        isRead: false,
        actionType: 'follow'
      },
      {
        id: '6',
        icon: 'chatbubble',
        iconColor: '#3B82F6',
        iconBg: '#DBEAFE',
        title: 'Alex commented on your Rome trip photo',
        subtitle: 'Stunning view! Which lookout was this taken from?',
        time: '5 hrs ago',
        type: 'social',
        isRead: false,
        actionType: 'comment'
      },
      {
        id: '7',
        icon: 'at',
        iconColor: '#8B5CF6',
        iconBg: '#F3E8FF',
        title: 'James mentioned you in a post',
        subtitle: '@Anna gave great tips for Paris!',
        time: 'Yesterday',
        type: 'social',
        isRead: true,
        actionType: 'mention'
      },
      {
        id: '8',
        icon: 'heart',
        iconColor: '#EF4444',
        iconBg: '#FEE2E2',
        title: 'Your Paris trip post received 25 likes',
        subtitle: 'Your travel diary is inspiring others!',
        time: 'Yesterday',
        type: 'social',
        isRead: true,
        actionType: 'like'
      },
      {
        id: '9',
        icon: 'star',
        iconColor: '#F59E0B',
        iconBg: '#FEF3C7',
        title: 'Your travel tip for Tokyo was featured!',
        subtitle: 'See it in the community highlights section',
        time: '3 days ago',
        type: 'social',
        isRead: true,
        actionType: 'feature'
      }
    ];
    setNotifications(initialNotifications);
  }, []);

  if (!fontsLoaded && !fontError) {
    return null; // Or a loading screen
  }

  const getResponsiveFontSize = (baseSize: number): number => {
    return baseSize * getResponsiveValue('fontSize');
  };

  const titleColor = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)'],
    extrapolate: 'clamp',
  });

  const handleNotificationPress = (item: NotificationItem) => {
    // Mark as read
    setNotifications(prev => prev.map(notification =>
      notification.id === item.id
        ? { ...notification, isRead: true }
        : notification
    ));

    // Handle different action types
    switch (item.actionType) {
      case 'flight':
        Alert.alert(
          'Flight Details',
          'Opening flight information and check-in options...',
          [
            { text: 'Check-in', onPress: () => console.log('Check-in pressed') },
            { text: 'View Details', onPress: () => console.log('View details pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'hotel':
        Alert.alert(
          'Hotel Booking',
          'Opening hotel booking details...',
          [
            { text: 'Modify Booking', onPress: () => console.log('Modify booking pressed') },
            { text: 'View Booking', onPress: () => console.log('View booking pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'offer':
        Alert.alert(
          'Special Offer',
          'Redirecting to booking page with discount applied...',
          [
            { text: 'Book Now', onPress: () => console.log('Book now pressed') },
            { text: 'Later', style: 'cancel' }
          ]
        );
        break;
      case 'memory':
        Alert.alert(
          'Travel Memory',
          'Opening your Rome trip album...',
          [
            { text: 'View Album', onPress: () => console.log('View album pressed') },
            { text: 'Share', onPress: () => console.log('Share pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'follow':
        Alert.alert(
          'New Follower',
          'Anna started following you. View their profile?',
          [
            { text: 'View Profile', onPress: () => console.log('View profile pressed') },
            { text: 'Follow Back', onPress: () => console.log('Follow back pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'comment':
        Alert.alert(
          'New Comment',
          'Alex commented on your photo. View and reply?',
          [
            { text: 'View Comment', onPress: () => console.log('View comment pressed') },
            { text: 'Reply', onPress: () => console.log('Reply pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'mention':
        Alert.alert(
          'You Were Mentioned',
          'James mentioned you in a post. View the post?',
          [
            { text: 'View Post', onPress: () => console.log('View post pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'like':
        Alert.alert(
          'Post Liked',
          'Your Paris trip post received 25 likes! View post?',
          [
            { text: 'View Post', onPress: () => console.log('View post pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      case 'feature':
        Alert.alert(
          'Featured Content',
          'Your travel tip was featured! View in highlights?',
          [
            { text: 'View Highlights', onPress: () => console.log('View highlights pressed') },
            { text: 'Share', onPress: () => console.log('Share pressed') },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        break;
      default:
        Alert.alert('Notification', `Opened: ${item.title}`);
    }
  };

  const handleMenuPress = (item: NotificationItem) => {
    Alert.alert(
      'Notification Options',
      `Options for: ${item.title}`,
      [
        {
          text: item.isRead ? 'Mark as Unread' : 'Mark as Read',
          onPress: () => {
            setNotifications(prev => prev.map(notification =>
              notification.id === item.id
                ? { ...notification, isRead: !notification.isRead }
                : notification
            ));
          }
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setNotifications(prev => prev.filter(notification => notification.id !== item.id));
          }
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const filteredNotifications = notifications.filter(item => item.type === activeTab);

  const todayNotifications = filteredNotifications.filter(item =>
    item.time.includes('hrs ago') || item.time.includes('min ago')
  );

  const yesterdayNotifications = filteredNotifications.filter(item =>
    item.time.includes('Yesterday') || item.time.includes('days ago') || item.time.includes('week ago')
  );

  const unreadCount = notifications.filter(item => !item.isRead).length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />
      {/* Header */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, height: HEADER_HEIGHT }}>
        <Animated.View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, opacity: headerImageOpacity }}>
          <ImageBackground
            source={require('../../assets/images/7 2.png')}
            style={{ width: '100%', height: '100%' }}
            imageStyle={{
              borderBottomLeftRadius: borderRadius + 10,
              borderBottomRightRadius: borderRadius + 10,
              resizeMode: 'cover'
            }}
          >
            <View style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              borderBottomLeftRadius: borderRadius + 10,
              borderBottomRightRadius: borderRadius + 10
            }} />
          </ImageBackground>
        </Animated.View>

        <Animated.View style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'white',
          borderBottomLeftRadius: borderRadius + 10,
          borderBottomRightRadius: borderRadius + 10,
          opacity: headerOverlayOpacity
        }} />

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: responsivePadding,
          paddingTop: Platform.OS === 'ios' ?
            (isSmallDevice ? 36 : 44) + (responsivePadding * 0.75) :
            (responsivePadding * 0.75) + 20,
          height: HEADER_HEIGHT
        }}>
          <TouchableOpacity style={{ padding: isSmallDevice ? 8 : 12 }}>
            <Ionicons name="menu" size={iconSize + 4}
                      color={statusBarStyle === 'light-content' ? 'white' : 'black'} />
          </TouchableOpacity>
          <Animated.Text
            style={{
              fontSize: getResponsiveFontSize(isSmallDevice ? 20 : 24),
              fontFamily: fontsLoaded ? 'Playwrite_US_Modern-Regular' : 'System',
              letterSpacing: 0.5,
              color: titleColor,
            }}
            numberOfLines={1}
          >
            Bopplo
          </Animated.Text>
          <TouchableOpacity style={{ padding: isSmallDevice ? 8 : 12 }}>
            <View>
              <Ionicons
                name="notifications-outline"
                size={iconSize + 4}
                color={statusBarStyle === 'light-content' ? 'white' : 'black'}
              />
              {unreadCount > 0 && (
                <View style={{
                  position: 'absolute',
                  top: isSmallDevice ? 6 : 8,
                  right: isSmallDevice ? 6 : 8,
                  backgroundColor: '#EF4444',
                  borderRadius: isSmallDevice ? 8 : 10,
                  minWidth: isSmallDevice ? 16 : 20,
                  height: isSmallDevice ? 16 : 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: isSmallDevice ? 3 : 4
                }}>
                  <Text style={{
                    color: 'white',
                    fontSize: isSmallDevice ? 8 : 10,
                    fontWeight: '600',
                    fontFamily: 'Poppins-Medium'
                  }}>
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: HEADER_HEIGHT + (isSmallDevice ? 12 : 20),
          paddingBottom: isTablet ? 40 : 20
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={!isSmallDevice}
      >
        {/* Title */}
        <Text
          style={{
            textAlign: 'center',
            fontWeight: '600',
            color: '#1F2937',
            marginBottom: spacing * 2,
            fontSize: getResponsiveFontSize(isSmallDevice ? 20 : 24),
            fontFamily: 'Poppins-Medium',
            paddingHorizontal: responsivePadding
          }}
          numberOfLines={1}
        >
          Notifications
        </Text>

        {/* Tab Buttons */}
        <View style={{
          marginHorizontal: responsivePadding,
          marginBottom: spacing * 2,
          maxWidth: isTablet ? 400 : '100%',
          alignSelf: isTablet ? 'center' : 'stretch'
        }}>
          <View style={{
            flexDirection: 'row',
            backgroundColor: '#F3F4F6',
            borderRadius: borderRadius * 2,
            padding: isSmallDevice ? 3 : 4
          }}>
            <TouchableOpacity
              onPress={() => setActiveTab('travel')}
              style={{
                flex: 1,
                paddingVertical: isSmallDevice ? 10 : 12,
                borderRadius: borderRadius * 1.75,
                alignItems: 'center',
                backgroundColor: activeTab === 'travel' ? 'white' : 'transparent',
                shadowColor: activeTab === 'travel' ? '#000' : 'transparent',
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: activeTab === 'travel' ? 0.1 : 0,
                shadowRadius: 2,
                elevation: activeTab === 'travel' ? 2 : 0,
              }}
            >
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 14 : 16),
                  fontWeight: activeTab === 'travel' ? '600' : '400',
                  color: activeTab === 'travel' ? '#0D9488' : '#6B7280',
                  fontFamily: 'Poppins-Medium'
                }}
              >
                Travel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: isSmallDevice ? 10 : 12,
                borderRadius: borderRadius * 1.75,
                alignItems: 'center',
                backgroundColor: activeTab === 'social' ? 'white' : 'transparent',
                shadowColor: activeTab === 'social' ? '#000' : 'transparent',
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: activeTab === 'social' ? 0.1 : 0,
                shadowRadius: 2,
                elevation: activeTab === 'social' ? 2 : 0,
              }}
              onPress={() => setActiveTab('social')}
            >
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 14 : 16),
                  fontWeight: activeTab === 'social' ? '600' : '400',
                  color: activeTab === 'social' ? '#0D9488' : '#6B7280',
                  fontFamily: 'Poppins-Medium'
                }}
              >
                Social
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notifications List */}
        <View style={{
          maxWidth: isTablet ? 600 : '100%',
          alignSelf: isTablet ? 'center' : 'stretch',
          width: isTablet ? '100%' : undefined
        }}>
          {/* Today Section */}
          {todayNotifications.length > 0 && (
            <View>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 16 : 18),
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: spacing,
                  marginHorizontal: responsivePadding,
                  fontFamily: 'Poppins-Medium'
                }}
              >
                Today
              </Text>
              {todayNotifications.map((item) => (
                <NotificationCard
                  key={item.id}
                  item={item}
                  responsiveSizes={RESPONSIVE_SIZES}
                  deviceType={deviceType}
                  onPress={handleNotificationPress}
                  onMenuPress={handleMenuPress}
                />
              ))}
            </View>
          )}

          {/* Earlier Section */}
          {yesterdayNotifications.length > 0 && (
            <View style={{ marginTop: todayNotifications.length > 0 ? spacing * 2 : 0 }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 16 : 18),
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: spacing,
                  marginHorizontal: responsivePadding,
                  fontFamily: 'Poppins-Medium'
                }}
              >
                Earlier
              </Text>
              {yesterdayNotifications.map((item) => (
                <NotificationCard
                  key={item.id}
                  item={item}
                  responsiveSizes={RESPONSIVE_SIZES}
                  deviceType={deviceType}
                  onPress={handleNotificationPress}
                  onMenuPress={handleMenuPress}
                />
              ))}
            </View>
          )}

          {/* Empty State */}
          {filteredNotifications.length === 0 && (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: spacing * 4,
              paddingHorizontal: responsivePadding
            }}>
              <Ionicons
                name="notifications-off-outline"
                size={isSmallDevice ? 48 : 64}
                color="#D1D5DB"
                style={{ marginBottom: spacing * 2 }}
              />
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 16 : 18),
                  fontWeight: '600',
                  color: '#6B7280',
                  textAlign: 'center',
                  marginBottom: spacing,
                  fontFamily: 'Poppins-Medium'
                }}
              >
                No {activeTab} notifications
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(isSmallDevice ? 14 : 16),
                  color: '#9CA3AF',
                  textAlign: 'center',
                  lineHeight: getResponsiveFontSize(isSmallDevice ? 20 : 24),
                  fontFamily: 'Poppins-Medium'
                }}
              >
                When you have new {activeTab} updates, they&#39;ll appear here.
              </Text>
            </View>
          )}
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}