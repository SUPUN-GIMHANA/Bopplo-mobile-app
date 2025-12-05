import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Dimensions,
  SafeAreaView,
  Platform,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';

const { width, height } = Dimensions.get('window');

const RESPONSIVE_SIZES = {
  // Padding values
  padding: {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
    xxl: 40
  },
  // Font sizes - now properly responsive
  fontSize: {
    xs: {
      title: 20,
      subtitle: 14,
      body: 14,
      small: 12,
      chat: 14,
      name: 16,
      role: 12,
    },
    sm: {
      title: 22,
      subtitle: 15,
      body: 15,
      small: 13,
      chat: 15,
      name: 17,
      role: 13,
    },
    md: {
      title: 24,
      subtitle: 16,
      body: 16,
      small: 14,
      chat: 16,
      name: 18,
      role: 14,
    },
    lg: {
      title: 26,
      subtitle: 17,
      body: 17,
      small: 15,
      chat: 17,
      name: 19,
      role: 15,
    },
    xl: {
      title: 28,
      subtitle: 18,
      body: 18,
      small: 16,
      chat: 18,
      name: 20,
      role: 16,
    },
    xxl: {
      title: 30,
      subtitle: 19,
      body: 19,
      small: 17,
      chat: 19,
      name: 21,
      role: 17,
    }
  },
  // Header heights
  headerHeight: {
    xs: 100,
    sm: 120,
    md: 140,
    lg: 160,
    xl: 180,
    xxl: 200
  },
  // Button heights
  buttonHeight: {
    xs: 44,
    sm: 48,
    md: 52,
    lg: 56,
    xl: 60,
    xxl: 64
  },
  // Icon sizes
  iconSize: {
    xs: 16,
    sm: 18,
    md: 20,
    lg: 22,
    xl: 24,
    xxl: 28
  },
  // Activity item sizes
  activityIcon: {
    xs: 28,
    sm: 32,
    md: 36,
    lg: 40,
    xl: 44,
    xxl: 48
  },
  // Profile sizes
  profileImage: {
    xs: 40,
    sm: 45,
    md: 50,
    lg: 55,
    xl: 60,
    xxl: 65
  },
  // Chat container heights
  chatMaxHeight: {
    xs: height * 0.65,
    sm: height * 0.67,
    md: height * 0.7,
    lg: height * 0.72,
    xl: height * 0.75,
    xxl: height * 0.77
  },
  // Message container heights
  messageMaxHeight: {
    xs: 120,
    sm: 135,
    md: 150,
    lg: 165,
    xl: 180,
    xxl: 200
  },
  // Quick actions height
  quickActionsHeight: {
    xs: 150,
    sm: 170,
    md: 200,
    lg: 220,
    xl: 240,
    xxl: 260
  },
  // Border radius
  borderRadius: {
    xs: 16,
    sm: 18,
    md: 20,
    lg: 22,
    xl: 24,
    xxl: 26
  }
};

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Enhanced responsive breakpoints with more granular control
const BREAKPOINTS = {
  xs: 320,   // Very small phones
  sm: 375,   // Small phones (iPhone SE, etc.)
  md: 414,   // Medium phones (iPhone 11, etc.)
  lg: 768,   // Large phones/small tablets
  xl: 1024,  // Tablets
  xxl: 1200  // Large tablets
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

const getResponsiveValue = <T extends keyof typeof RESPONSIVE_SIZES>(
  category: T
): typeof RESPONSIVE_SIZES[T][keyof typeof RESPONSIVE_SIZES[T]] => {
  return RESPONSIVE_SIZES[category][deviceType as keyof typeof RESPONSIVE_SIZES[T]];
};

// Helper function to get responsive font sizes
const getResponsiveFontSize = (type: keyof typeof RESPONSIVE_SIZES.fontSize.xs) => {
  return RESPONSIVE_SIZES.fontSize[deviceType][type];
};

export type StatusBarStyle = 'default' | 'light-content' | 'dark-content';

export default function TravelAssistantUI() {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Ask anything about your trip. I'm listening!",
      isUser: false,
    }
  ]);
  const [statusBarStyle, setStatusBarStyle] = useState<StatusBarStyle>('light-content');

  // Animated values for header transitions
  const headerImageOpacity = useState(new Animated.Value(1))[0];
  const headerOverlayOpacity = useState(new Animated.Value(0))[0];
  const scrollY = useRef(new Animated.Value(0)).current;

  // Get responsive values
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');
  const profileImageSize = getResponsiveValue('profileImage');
  const borderRadius = getResponsiveValue('borderRadius');

  const titleColor = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)'],
    extrapolate: 'clamp',
  });

  const quickActions = [
    "Plan my next trip",
    "Book a hotel",
    "Show my upcoming trips",
    "Find popular destinations",
    "Connect me to a local guide"
  ];

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputText,
        isUser: true,
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const handleQuickAction = (action: string) => {
    const newMessage = {
      id: messages.length + 1,
      text: action,
      isUser: true,
    };
    setMessages([...messages, newMessage]);
  };

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  // Handle font loading error
  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  // Listen to scroll changes and update status bar
  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle: StatusBarStyle = value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      setStatusBarStyle(newStyle);
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY, statusBarStyle]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Create responsive styles inside the component
  const responsiveStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
    },
    absoluteHeader: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      height: HEADER_HEIGHT,
    },
    headerBackground: {
      width: '100%',
      height: '100%',
    },
    headerImageOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      borderBottomLeftRadius: borderRadius,
      borderBottomRightRadius: borderRadius,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: responsivePadding,
      paddingTop: Platform.OS === 'ios' ? 44 + responsivePadding : responsivePadding + 20,
    },
    headerButton: {
      padding: responsivePadding * 0.4,
    },
    headerTitle: {
      fontSize: getResponsiveFontSize('title'),
      letterSpacing: 0.5,
      fontFamily: 'Playwrite_US_Modern-Regular',
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'space-between',
      paddingTop: HEADER_HEIGHT,
    },
    backgroundImage: {
      flex: 1,
      width: width,
      height: height,
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    profileSection: {
      paddingHorizontal: responsivePadding,
      paddingTop: responsivePadding,
    },
    profileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: borderRadius,
      padding: responsivePadding * 0.75,
    },
    profileImage: {
      width: profileImageSize,
      height: profileImageSize,
      borderRadius: profileImageSize / 2,
      backgroundColor: '#FF6B6B',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: responsivePadding * 0.75,
    },
    profileInitial: {
      color: 'white',
      fontSize: getResponsiveFontSize('name'),
      fontWeight: 'bold',
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      color: 'white',
      fontSize: getResponsiveFontSize('name'),
      fontWeight: '600',
      fontFamily: fontsLoaded ? 'Poppins-Medium' : undefined,
    },
    profileRole: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: getResponsiveFontSize('role'),
      marginTop: 2,
      fontFamily: fontsLoaded ? 'Poppins-Regular' : undefined,
    },
    voiceButton: {
      width: profileImageSize * 0.8,
      height: 0.8 * profileImageSize,
      borderRadius: (0.8 * profileImageSize) / 2,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    chatContainer: {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderTopLeftRadius: 10 + borderRadius,
      borderTopRightRadius: borderRadius + 10,
      paddingTop: responsivePadding,
      paddingHorizontal: responsivePadding,
      paddingBottom: responsivePadding,
      maxHeight: getResponsiveValue('chatMaxHeight'),
    },
    chatHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 0.4 * responsivePadding,
    },
    chatTitle: {
      fontSize: getResponsiveFontSize('body'),
      fontWeight: '600',
      color: '#333',
      marginLeft: 0.4 * responsivePadding,
      fontFamily: fontsLoaded ? 'Poppins-Medium' : undefined,
    },
    chatSubtitle: {
      color: '#666',
      fontFamily: fontsLoaded ? 'Poppins-Regular' : undefined,
      fontSize: getResponsiveFontSize('small'),
      lineHeight: getResponsiveFontSize('small') * 1.4,
      marginBottom: responsivePadding,
    },
    messagesContainer: {
      maxHeight: getResponsiveValue('messageMaxHeight'),
      marginBottom: responsivePadding,
    },
    messageContainer: {
      marginBottom: responsivePadding * 0.5,
      maxWidth: deviceType === 'xs' ? '85%' : '80%',
    },
    userMessage: {
      alignSelf: 'flex-end',
      backgroundColor: '#007AFF',
      borderRadius: borderRadius * 0.9,
      paddingHorizontal: responsivePadding * 0.75,
      paddingVertical: responsivePadding * 0.5,
    },
    assistantMessage: {
      alignSelf: 'flex-start',
      backgroundColor: '#F0F0F0',
      borderRadius: borderRadius * 0.9,
      paddingHorizontal: responsivePadding * 0.75,
      paddingVertical: responsivePadding * 0.5,
    },
    messageText: {
      fontSize: getResponsiveFontSize('chat'),
      lineHeight: getResponsiveFontSize('chat') * 1.25,
      fontFamily: fontsLoaded ? 'Poppins-Regular' : undefined,
    },
    userMessageText: {
      color: 'white',
    },
    assistantMessageText: {
      color: '#333',
    },
    quickActionsContainer: {
      maxHeight: getResponsiveValue('quickActionsHeight'),
      marginBottom: responsivePadding,
    },
    quickActionButton: {
      backgroundColor: '#F8F9FA',
      borderRadius: borderRadius + 5,
      paddingHorizontal: responsivePadding,
      paddingVertical: responsivePadding * 0.75,
      marginBottom: responsivePadding * 0.5,
      borderWidth: 1,
      borderColor: '#E9ECEF',
    },
    quickActionText: {
      fontSize: getResponsiveFontSize('body'),
      color: '#333',
      textAlign: 'center',
      fontFamily: fontsLoaded ? 'Poppins-Regular' : undefined,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F8F9FA',
      borderRadius: borderRadius + 5,
      paddingHorizontal: responsivePadding * 0.75,
      paddingVertical: responsivePadding * 0.5,
      borderWidth: 1,
      borderColor: '#E9ECEF',
      minHeight: getResponsiveValue('buttonHeight'),
    },
    micButton: {
      marginRight: responsivePadding * 0.5,
      padding: responsivePadding * 0.25,
    },
    textInput: {
      flex: 1,
      fontSize: getResponsiveFontSize('body'),
      color: '#333',
      maxHeight: 100,
      fontFamily: fontsLoaded ? 'Poppins-Regular' : undefined,
    },
    sendButton: {
      marginLeft: responsivePadding * 0.5,
      padding: responsivePadding * 0.25,
    },
  });

  return (
    <SafeAreaView style={responsiveStyles.container}>
      {/* Dynamic Status Bar */}
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />

      {/* Animated Header */}
      <View style={responsiveStyles.absoluteHeader}>
        {/* Background Image */}
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: headerImageOpacity
          }}
        >
          <ImageBackground
            source={require('../../assets/images/7 2.png')}
            style={responsiveStyles.headerBackground}
            imageStyle={{
              borderBottomLeftRadius: borderRadius,
              borderBottomRightRadius: borderRadius,
              resizeMode: 'cover'
            }}
          >
            <View style={responsiveStyles.headerImageOverlay} />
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
            borderBottomLeftRadius: borderRadius,
            borderBottomRightRadius: borderRadius,
            opacity: headerOverlayOpacity
          }}
        />

        {/* Header Content */}
        <View style={responsiveStyles.headerContent}>
          <TouchableOpacity style={responsiveStyles.headerButton}>
            <Ionicons
              name="menu"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
          <Animated.Text
            style={[
              responsiveStyles.headerTitle,
              { color: titleColor }
            ]}
          >
            Bopplo
          </Animated.Text>
          <TouchableOpacity style={responsiveStyles.headerButton}>
            <Ionicons
              name="notifications-outline"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Background Image with Overlay */}
      <ImageBackground
        source={require('../../assets/images/7 2.png')}
        style={responsiveStyles.backgroundImage}
        blurRadius={2}
      >
        <View style={responsiveStyles.overlay} />

        {/* Content with top padding for header */}
        <View style={responsiveStyles.contentContainer}>

          {/* Profile Section - Positioned over background */}
          <View style={responsiveStyles.profileSection}>
            <View style={responsiveStyles.profileContainer}>
              <View style={responsiveStyles.profileImage}>
                <Text style={responsiveStyles.profileInitial}>E</Text>
              </View>
              <View style={responsiveStyles.profileInfo}>
                <Text style={responsiveStyles.profileName}>Emily Tanaka</Text>
                <Text style={responsiveStyles.profileRole}>Sydney, Australia</Text>
              </View>
              <TouchableOpacity style={responsiveStyles.voiceButton}>
                <Ionicons name="mic" size={iconSize} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Chat Interface - Bottom sheet style */}
          <View style={responsiveStyles.chatContainer}>
            <View style={responsiveStyles.chatHeader}>
              <Ionicons name="chatbubble-outline" size={iconSize} color="#666" />
              <Text style={responsiveStyles.chatTitle}>Talk to Travel Assistant</Text>
            </View>

            <Text style={responsiveStyles.chatSubtitle}>
              Your trusted guide to planning and exploring your next adventure
            </Text>

            {/* Messages */}
            <ScrollView style={responsiveStyles.messagesContainer} showsVerticalScrollIndicator={false}>
              {messages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    responsiveStyles.messageContainer,
                    message.isUser ? responsiveStyles.userMessage : responsiveStyles.assistantMessage
                  ]}
                >
                  <Text style={[
                    responsiveStyles.messageText,
                    message.isUser ? responsiveStyles.userMessageText : responsiveStyles.assistantMessageText
                  ]}>
                    {message.text}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* Quick Actions */}
            <ScrollView style={responsiveStyles.quickActionsContainer} showsVerticalScrollIndicator={false}>
              {quickActions.map((action, index) => (
                <TouchableOpacity
                  key={index}
                  style={responsiveStyles.quickActionButton}
                  onPress={() => handleQuickAction(action)}
                >
                  <Text style={responsiveStyles.quickActionText}>{action}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Input Bar */}
            <View style={responsiveStyles.inputContainer}>
              <TouchableOpacity style={responsiveStyles.micButton}>
                <Ionicons name="mic" size={iconSize} color="#666" />
              </TouchableOpacity>
              <TextInput
                style={responsiveStyles.textInput}
                placeholder="Write your question here..."
                placeholderTextColor="#999"
                value={inputText}
                onChangeText={setInputText}
                multiline
              />
              <TouchableOpacity
                style={responsiveStyles.sendButton}
                onPress={handleSendMessage}
              >
                <Ionicons name="close" size={iconSize} color="#666" />
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}