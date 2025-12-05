import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  PixelRatio,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { BlurView } from 'expo-blur';

import CustomBottomBar from './CustomBottomBar';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // adjust the path if needed

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Enhanced responsive design system
type DeviceType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type DeviceCategory = 'phone' | 'tablet';

const BREAKPOINTS = {
  xs: 320, // iPhone SE (1st gen), very small Android
  sm: 375, // iPhone SE (2nd/3rd gen), iPhone 12 mini
  md: 390, // iPhone 12/13/14 Pro, most Android phones
  lg: 414, // iPhone 12/13/14 Pro Max, large Android phones
  xl: 768, // iPad mini, small tablets
  xxl: 1024, // iPad, large tablets
};

const getDeviceType = (): DeviceType => {
  if (screenWidth <= BREAKPOINTS.xs) return 'xs';
  if (screenWidth <= BREAKPOINTS.sm) return 'sm';
  if (screenWidth <= BREAKPOINTS.md) return 'md';
  if (screenWidth <= BREAKPOINTS.lg) return 'lg';
  if (screenWidth <= BREAKPOINTS.xl) return 'xl';
  return 'xxl';
};

const getDeviceCategory = (): DeviceCategory => {
  return screenWidth >= BREAKPOINTS.xl ? 'tablet' : 'phone';
};

const deviceType = getDeviceType();
const deviceCategory = getDeviceCategory();
const isTablet = deviceCategory === 'tablet';
const pixelRatio = PixelRatio.get();

// Responsive sizing system
const getResponsiveValue = (
  category: 'padding' | 'fontSize' | 'headerHeight' | 'iconSize' | 'spacing' | 'borderRadius'
): number => {
  const RESPONSIVE_SIZES = {
    padding: {
      xs: Math.max(14, screenWidth * 0.032),
      sm: Math.max(14, screenWidth * 0.037),
      md: Math.max(16, screenWidth * 0.041),
      lg: Math.max(18, screenWidth * 0.043),
      xl: Math.max(24, screenWidth * 0.031),
      xxl: Math.max(32, screenWidth * 0.031),
    },
    fontSize: {
      xs: 0.85,
      sm: 0.9,
      md: 1.0,
      lg: 1.05,
      xl: 1.1,
      xxl: 1.2,
    },
    headerHeight: {
      xs: Math.max(90, screenHeight * 0.23),
      sm: Math.max(95, screenHeight * 0.23),
      md: Math.max(100, screenHeight * 0.23),
      lg: Math.max(105, screenHeight * 0.23),
      xl: Math.max(110, screenHeight * 0.23),
      xxl: Math.max(120, screenHeight * 0.23),
    },
    iconSize: {
      // Reduced icon sizes by approximately 25-30%
      xs: Math.max(16, 16 * pixelRatio * 0.4),
      sm: Math.max(18, 18 * pixelRatio * 0.4),
      md: Math.max(20, 20 * pixelRatio * 0.4),
      lg: Math.max(22, 22 * pixelRatio * 0.4),
      xl: Math.max(24, 24 * pixelRatio * 0.4),
      xxl: Math.max(26, 26 * pixelRatio * 0.4),
    },
    spacing: {
      xs: Math.max(10, screenWidth * 0.024),
      sm: Math.max(10, screenWidth * 0.027),
      md: Math.max(12, screenWidth * 0.031),
      lg: Math.max(14, screenWidth * 0.034),
      xl: Math.max(16, screenWidth * 0.021),
      xxl: Math.max(20, screenWidth * 0.0195),
    },
    borderRadius: {
      xs: Math.max(8, screenWidth * 0.021),
      sm: Math.max(10, screenWidth * 0.027),
      md: Math.max(12, screenWidth * 0.031),
      lg: Math.max(14, screenWidth * 0.034),
      xl: Math.max(16, screenWidth * 0.021),
      xxl: Math.max(18, screenWidth * 0.018),
    },
  };

  return RESPONSIVE_SIZES[category][deviceType];
};

// Safe area adjustments
const getSafeAreaTop = (): number => {
  if (Platform.OS === 'ios') {
    if (screenHeight >= 812) return 44; // iPhone X and newer
    return 20; // iPhone 8 and older
  }
  return StatusBar.currentHeight || 0;
};

export default function HomePage() {
  const router = useRouter();
  const [expandedPosts, setExpandedPosts] = useState<{ [key: number]: boolean }>({});
  const [savedPosts, setSavedPosts] = useState<{ [key: number]: boolean }>({});
  const [likedPosts, setLikedPosts] = useState<{ [key: number]: boolean }>({});
  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>(
    'light-content'
  );

  // Responsive values
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 90;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');
  const spacing = getResponsiveValue('spacing');
  const borderRadius = getResponsiveValue('borderRadius');
  const safeAreaTop = getSafeAreaTop();
  const isSmallDevice = deviceType === 'xs' || deviceType === 'sm';

  const scrollY = useRef(new Animated.Value(0)).current;

  // Header animation interpolations
  const headerOverlayOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const headerImageOpacity = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const titleColor = scrollY.interpolate({
    inputRange: [0, SCROLL_THRESHOLD],
    outputRange: ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)'],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, -80],
    extrapolate: 'clamp',
  });

  // Status bar style management
  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle: 'light-content' | 'dark-content' =
        value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      if (newStyle !== statusBarStyle) {
        setStatusBarStyle(newStyle);
      }
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY, statusBarStyle]);

  const getResponsiveFontSize = (baseSize: number): number => {
    const scaledSize = baseSize * getResponsiveValue('fontSize');
    return Math.max(12, scaledSize);
  };

  const handleDoubleTap = (postId: number) => {
    if (!likedPosts[postId]) {
      toggleLike(postId);

      animations[postId].setValue(0);
      Animated.sequence([
        Animated.timing(animations[postId], {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(animations[postId], {
          toValue: 0,
          duration: 300,
          delay: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const lastTap = React.useRef<{ [key: number]: number }>({});

  const handleImageDoubleTap = (postId: number) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;

    if (lastTap.current[postId] && now - lastTap.current[postId] < DOUBLE_PRESS_DELAY) {
      handleDoubleTap(postId);
    } else {
      lastTap.current[postId] = now;
    }
  };

  const posts = [
    {
      id: 0,
      name: 'Supun Gimhana',
      time: '12 min ago',
      postHead: 'Keep moving forward 🚀',
      text: "Sometimes in life, we find ourselves unsure of where we're going, questioning our choices, and feeling lost. But being lost in the right direction means that even without a clear map, we're still moving forward — learning, growing, and discovering new parts of ourselves along the way. It's about trusting the journey...",
      image: [
        require('assets/images/Homepage/p3.jpg'),
        require('assets/images/Homepage/p7.jpg'),
        require('assets/images/Homepage/p6.jpg'),
        require('assets/images/Homepage/p10.jpg'),
      ],
      profile: require('assets/images/Homepage/image3.png'),
    },
    {
      id: 1,
      name: 'Sunet Navoda',
      time: '20 min ago',
      postHead: 'Embrace the unknown  🌍✨ ',
      text: 'Every day is a new opportunity to grow, learn, and chase our dreams. Challenges shape us into stronger individuals. Embrace the unknown and find beauty in becoming.',
      image: [
        require('assets/images/Homepage/p5.jpg'),
        require('assets/images/Homepage/p7.jpg'),
        require('assets/images/Homepage/p4.jpg'),
      ],
      profile: require('assets/images/Homepage/image2.png'),
    },
    {
      id: 2,
      name: 'Kavindu Kalhara',
      time: '31 min ago',
      postHead: 'Step by step, success is built 🛤️',
      text: "Success isn't about always knowing the way, but about continuing forward with courage and passion. You don't have to see the whole path—just take the next step.",
      image: [
        require('assets/images/Homepage/p4.jpg'),
        require('assets/images/Homepage/p5.jpg'),
        require('assets/images/Homepage/p5.jpg'),
        require('assets/images/Homepage/p3.jpg'),
      ],
      profile: require('assets/images/Homepage/image6.png'),
    },
  ];

  const [animations] = useState<Record<number, Animated.Value>>(() =>
    posts.reduce(
      (acc, post) => {
        acc[post.id] = new Animated.Value(0);
        return acc;
      },
      {} as Record<number, Animated.Value>
    )
  );

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Poppins-Bold': require('../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  const toggleSave = (postId: number) => {
    setSavedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const getTrimmedText = (text: string, wordLimit: number) => {
    const words = text.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : text;
  };

  const [menuVisible, setMenuVisible] = useState<{ [key: number]: boolean }>({});

  const toggleMenu = (postId: number) => {
    setMenuVisible((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});

  const handleMenuSelect = (postId: number, action: string) => {
    console.log(action);
    setMenuVisible((prev) => ({ ...prev, [postId]: false }));
  };

  const [selectedImage, setSelectedImage] = useState<{ image: any; postId: number } | null>(null);
  const handleImagePress = (postId: number, image: any) => {
    setSelectedImage({ image, postId });
  };

  const [chatPostId, setChatPostId] = useState<number | null>(null);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />

      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: HEADER_HEIGHT,
          zIndex: 10,
        }}>
        {/* Background Image Layer */}
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            opacity: headerImageOpacity,
            transform: [{ translateY: headerTranslateY }],
          }}>
          <Image
            source={require('assets/images/Homepage/nineArch.jpg')}
            style={{
              width: '100%',
              height: '100%',
              borderBottomLeftRadius: borderRadius * 1.8,
              borderBottomRightRadius: borderRadius * 1.8,
            }}
          />
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              borderBottomLeftRadius: borderRadius * 1.8,
              borderBottomRightRadius: borderRadius * 1.8,
            }}
          />
        </Animated.View>

        {/* White Overlay for Scroll */}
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

        {/* Header Content */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: responsivePadding,
            paddingTop: safeAreaTop + spacing,
            height: HEADER_HEIGHT * 0.6,
            zIndex: 5,
          }}>
          <TouchableOpacity
            style={{
              padding: spacing * 0.5,
              minWidth: 40,
              minHeight: 40,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Ionicons
              name="menu"
              size={iconSize}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>

          <Animated.View style={{ alignItems: 'center' }}>
            <Animated.Text
              style={{
                fontSize: getResponsiveFontSize(isSmallDevice ? 19 : 22),
                fontFamily: fontsLoaded ? 'Playwrite_US_Modern-Regular' : 'System',
                letterSpacing: 0.5,
                color: titleColor,
              }}
              numberOfLines={1}>
              Bopplo
            </Animated.Text>
          </Animated.View>

          <TouchableOpacity
            style={{
              padding: spacing * 0.5,
              minWidth: 40,
              minHeight: 40,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => {
              router.replace('/common/NotiScreen');
            }}>
            <Ionicons
              name="notifications-outline"
              size={iconSize}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>

        {/* Profile Section - Hidden when scrolling */}
        <Animated.View
          style={{
            position: 'absolute',
            bottom: spacing * 0.75,
            left: responsivePadding,
            flexDirection: 'row',
            alignItems: 'center',
            zIndex: 8, // transform: [{ translateY: profileTranslateY }],
            // opacity: profileOpacity,
          }}>
          <LinearGradient
            colors={['#32de84', '#008080', '#EE82EE']}
            style={{
              padding: 3,
              borderRadius: 50,
            }}>
            <View
              style={{
                width: isTablet ? 60 : 50,
                height: isTablet ? 60 : 50,
                borderRadius: 50,
                overflow: 'hidden',
                backgroundColor: '#000',
              }}>
              <Image
                source={require('assets/images/Homepage/image2.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 50,
                }}
              />
            </View>
          </LinearGradient>

          <View style={{ marginLeft: spacing * 1.2 }}>
            <Text
              style={{
                color: statusBarStyle === 'light-content' ? 'white' : 'black',
                fontSize: getResponsiveFontSize(isTablet ? 16 : 14),
                fontFamily: 'Poppins-Bold',
              }}>
              Supun Gimhana
            </Text>
            <Text
              style={{
                color: statusBarStyle === 'light-content' ? 'white' : 'black',
                fontSize: getResponsiveFontSize(isTablet ? 12 : 10),
                marginTop: 2,
                fontFamily: 'Poppins-Medium',
              }}>
              Sydney, Sri Lanka
            </Text>
          </View>
        </Animated.View>
      </View>

      {/* Main Content with proper margin */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          backgroundColor: 'transparent',
          marginTop: HEADER_HEIGHT - 25,
        }}
        contentContainerStyle={styles.scrollViewContent}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}>
        {/* Stories Section */}
        <View style={styles.story}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.storys}>
              <View style={styles.imageWrapper}>
                <Image
                  source={require('assets/images/Homepage/image1.png')}
                  style={styles.storyImage}
                />
                <View style={styles.overlayIconWrapper}>
                  <Image
                    source={require('assets/images/Homepage/plus.png')}
                    style={styles.overlayIcon}
                  />
                </View>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image2.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>Supun Gimhana</Text>
                <LinearGradient colors={['#006241', '#8FBC8B']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image2.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image3.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>kavindu kalhara</Text>
                <LinearGradient colors={['black', 'white']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image3.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image4.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>Pasindu Gimshan</Text>
                <LinearGradient colors={['black', 'white']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image4.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image5.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>Supun Gimhana</Text>
                <LinearGradient colors={['black', 'white']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image2.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image6.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>Supun Gimhana</Text>
                <LinearGradient colors={['black', 'white']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image6.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>

              <View style={styles.storyWrapper}>
                <Image
                  source={require('assets/images/Homepage/image2.png')}
                  style={styles.storyImage}
                />
                <Text style={styles.storyName}>Supun Gimhana</Text>
                <LinearGradient colors={['black', 'white']} style={styles.gradientBackground}>
                  <View style={styles.storyBackground}>
                    <Image
                      source={require('assets/images/Homepage/image3.png')}
                      style={styles.storyProfile}
                    />
                  </View>
                </LinearGradient>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Posts Section */}
        {posts.map((post) => (
          <View key={post.id} style={styles.post}>
            <View style={styles.postContainer}>
              {/* Post Image Section */}
              <TouchableWithoutFeedback onPress={() => handleImageDoubleTap(post.id)}>
                <View style={styles.postImageContainer}>
                  <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={(e) => {
                      const index = Math.round(
                        e.nativeEvent.contentOffset.x / (screenWidth * 0.95)
                      );
                      setCurrentImageIndex((prev) => ({ ...prev, [post.id]: index }));
                    }}
                    scrollEventThrottle={16}>
                    {Array.isArray(post.image) ? (
                      post.image.map((img, index) => (
                        <TouchableWithoutFeedback
                          key={index}
                          onPress={() => handleImagePress(post.id, img)}>
                          <Image source={img} style={styles.postImage} />
                        </TouchableWithoutFeedback>
                      ))
                    ) : (
                      <TouchableWithoutFeedback
                        onPress={() => handleImagePress(post.id, post.image)}>
                        <Image source={post.image} style={styles.postImage} />
                      </TouchableWithoutFeedback>
                    )}
                  </ScrollView>

                  {/* Heart Animation Overlay */}
                  <Animated.View
                    style={[
                      styles.heartOverlay,
                      {
                        opacity: animations[post.id],
                        transform: [
                          {
                            scale: animations[post.id].interpolate({
                              inputRange: [0, 1],
                              outputRange: [0.8, 1.2],
                            }),
                          },
                        ],
                      },
                    ]}>
                    <Image
                      source={require('assets/images/Homepage/hart.png')}
                      style={[styles.heartIcon, { tintColor: 'red' }]}
                    />
                  </Animated.View>

                  {/* Action Buttons - Keep these on the image */}
                  <View style={styles.actionButtonsContainer}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => toggleLike(post.id)}>
                      <Image
                        source={require('assets/images/Homepage/hart.png')}
                        style={[
                          styles.actionIcon,
                          { tintColor: likedPosts[post.id] ? 'red' : '#fff' },
                        ]}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => setChatPostId(post.id)}>
                      <Image
                        source={require('assets/images/Homepage/chat.png')}
                        style={styles.actionIcon}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                      <Image
                        source={require('assets/images/Homepage/send.png')}
                        style={styles.actionIcon}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => toggleSave(post.id)}>
                      <Image
                        source={require('assets/images/Homepage/save.png')}
                        style={[
                          styles.actionIcon,
                          { tintColor: savedPosts[post.id] ? 'yellow' : '#fff' },
                        ]}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Image Counter - Keep this on the image */}
                  <View style={styles.imageCounter}>
                    <Text style={styles.imageCountText}>
                      {(currentImageIndex[post.id] || 0) + 1}/{post.image.length}
                    </Text>
                  </View>

                  {/* Post Content - Keep this on the image */}
                  <View style={styles.postContent}>
                    <Text style={styles.postHead}>{post.postHead}</Text>
                    <Text style={styles.postParagraph}>
                      {expandedPosts[post.id] ? post.text : getTrimmedText(post.text, 10)}{' '}
                      <Text
                        style={styles.seeMore}
                        onPress={() => {
                          setSelectedImage({ image: post.image[0], postId: post.id });
                          setExpandedPosts((prev) => ({ ...prev, [post.id]: true }));
                        }}>
                        see more ▼
                      </Text>
                    </Text>
                  </View>
                </View>
              </TouchableWithoutFeedback>

              {/* Profile and Name Section - NOW POSITIONED BELOW THE IMAGE */}
              <View style={styles.profileSection}>
                <LinearGradient
                  colors={['#32de84', '#008080', '#EE82EE']}
                  style={styles.profileGradient}>
                  <View style={styles.profileImageContainer}>
                    <Image source={post.profile} style={styles.profileImage} />
                  </View>
                </LinearGradient>

                <View style={styles.nameSection}>
                  <Text style={styles.nameText}>{post.name}</Text>
                  <Text style={styles.postTime}>{post.time}</Text>
                </View>

                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followText}>Follow</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => toggleMenu(post.id)} style={styles.menuButton}>
                  <Image
                    source={require('assets/images/Homepage/menu.png')}
                    style={styles.menuIcon}
                  />
                </TouchableOpacity>

                {menuVisible[post.id] && (
                  <View style={styles.menuContainer}>
                    <TouchableOpacity
                      style={styles.menuItem}
                      onPress={() => handleMenuSelect(post.id, 'Not Interested')}>
                      <Text style={styles.menuItemText}>Not Interested</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.menuItem}
                      onPress={() => handleMenuSelect(post.id, 'Hide Post')}>
                      <Text style={styles.menuItemText}>Hide post</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.menuItem, { borderBottomWidth: 0 }]}
                      onPress={() => handleMenuSelect(post.id, 'Report Post')}>
                      <Text style={styles.menuItemText}>Report post</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          </View>
        ))}
      </Animated.ScrollView>

      {/* Fullscreen Image Modal */}
      {selectedImage &&
        (() => {
          const post = posts.find((p) => p.id === selectedImage.postId);
          if (!post) return null;

          return (
            <View style={styles.fullscreenOverlay}>
              <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />

              <View style={styles.closeButtonContainer}>
                <TouchableOpacity onPress={() => setSelectedImage(null)} style={styles.closeButton}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              <Image source={selectedImage.image} style={styles.fullscreenImage} />

              <View style={styles.fullscreenActions}>
                <TouchableOpacity
                  style={styles.fullscreenActionButton}
                  onPress={() => toggleLike(selectedImage.postId)}>
                  <Image
                    source={require('assets/images/Homepage/hart.png')}
                    style={[
                      styles.fullscreenActionIcon,
                      { tintColor: likedPosts[selectedImage.postId] ? 'red' : '#fff' },
                    ]}
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.fullscreenActionButton}>
                  <Image
                    source={require('assets/images/Homepage/chat.png')}
                    style={styles.fullscreenActionIcon}
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.fullscreenActionButton}>
                  <Image
                    source={require('assets/images/Homepage/send.png')}
                    style={styles.fullscreenActionIcon}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.fullscreenActionButton}
                  onPress={() => toggleSave(selectedImage.postId)}>
                  <Image
                    source={require('assets/images/Homepage/save.png')}
                    style={[
                      styles.fullscreenActionIcon,
                      { tintColor: savedPosts[selectedImage.postId] ? 'yellow' : '#fff' },
                    ]}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.fullscreenContentBox}>
                <ScrollView
                  style={{ maxHeight: screenHeight * 0.29 }}
                  showsVerticalScrollIndicator={true}>
                  <View style={styles.fullscreenContent}>
                    <Text style={styles.postHead}>{post.postHead}</Text>
                    <Text style={styles.postParagraph}>
                      {expandedPosts[post.id] ? post.text : getTrimmedText(post.text, 10)}{' '}
                      <Text
                        style={styles.seeMore}
                        onPress={() =>
                          setExpandedPosts((prev) => ({
                            ...prev,
                            [post.id]: !prev[post.id],
                          }))
                        }>
                        {expandedPosts[post.id] ? 'see less ▲' : 'see more ▼'}
                      </Text>
                    </Text>
                  </View>
                </ScrollView>
              </View>
            </View>
          );
        })()}

      {/* Chat Modal */}
      {chatPostId !== null &&
        (() => {
          const post = posts.find((p) => p.id === chatPostId);
          if (!post) return null;

          return (
            <View style={styles.chatOverlay}>
              <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />

              <ScrollView style={styles.chatList}>
                <View style={styles.commentItem}>
                  <Image source={post.profile} style={styles.commentAvatar} />
                  <View style={styles.commentContent}>
                    <Text style={styles.commentAuthor}>{post.name}</Text>
                    <Text style={styles.commentText}>{post.postHead}</Text>
                  </View>
                </View>
              </ScrollView>

              <View style={styles.chatInputContainer}>
                <TextInput
                  placeholder="Add a comment"
                  placeholderTextColor="#ccc"
                  style={styles.chatInput}
                />
                <TouchableOpacity style={styles.chatSendButton}>
                  <Ionicons name="send" size={iconSize} style={styles.chatSendIcon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setChatPostId(null)}>
                  <Ionicons name="close" size={iconSize} style={styles.chatCloseButton} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })()}

      <CustomBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative',
    zIndex: 1,
  },

  scrollViewContent: {
    backgroundColor: 'transparent',
    paddingBottom: 100,
  },

  // Stories Section
  story: {
    marginTop: 30,
    marginHorizontal: 10,
    zIndex: 2,
  },

  storys: {
    flexDirection: 'row',
    gap: 6,
  },

  imageWrapper: {
    position: 'relative',
    width: 110,
    height: 190,
    justifyContent: 'center',
    alignItems: 'center',
  },

  storyImage: {
    width: 110,
    height: 190,
    borderRadius: 12,
  },

  overlayIconWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlayIcon: {
    width: 35,
    height: 35,
    tintColor: 'white',
  },

  storyWrapper: {
    position: 'relative',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },

  gradientBackground: {
    position: 'absolute',
    padding: 3,
    borderRadius: 50,
    margin: 6,
  },

  storyBackground: {
    width: 35,
    height: 35,
    borderRadius: 50,
    overflow: 'hidden',
  },

  storyProfile: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },

  storyName: {
    position: 'absolute',
    margin: 2,
    width: 70,
    height: 40,
    top: 8,
    left: 8,
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-Bold',
  },

  // Posts Section
  post: {
    alignItems: 'center',
    marginTop: 4, // Reduced from 8 to 4
    marginBottom: 12, // Reduced from 40 to 25
  },

  postContainer: {
    width: '95%',
    backgroundColor: 'transparent',
  },

  postImageContainer: {
    width: '100%',
    height: screenHeight * 0.47,
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
  },

  postImage: {
    width: screenWidth * 0.95,
    height: screenHeight * 0.47,
    resizeMode: 'cover',
  },

  heartOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heartIcon: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },

  // Profile Section
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    position: 'absolute',
    top: 1,
    marginTop: -3, // Small margin from image
  },

  profileGradient: {
    padding: 3,
    borderRadius: 50,
  },

  profileImageContainer: {
    width: 55,
    height: 55,
    borderRadius: 50,
    overflow: 'hidden',
  },

  profileImage: {
    width: '100%',
    height: '100%',
  },

  nameSection: {
    flex: 1,
    marginLeft: 12,
  },

  nameText: {
    color: 'white', // Changed from 'black' to 'white'
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-Bold', // Add text shadow for better visibility
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  postTime: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.9)', // Slightly transparent white
    fontWeight: '500',
    fontFamily: 'Poppins-Regular',
    marginTop: 2, // Add text shadow for better visibility
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  followButton: {
    backgroundColor: 'rgb(26, 91, 230)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 10,
  },

  followText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },

  menuButton: {
    padding: 8,
  },

  menuIcon: {
    width: 16,
    height: 16,
  },

  menuContainer: {
    position: 'absolute',
    top: 50,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 10,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 120,
  },

  menuItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },

  menuItemText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },

  // Action Buttons
  actionButtonsContainer: {
    position: 'absolute',
    right: 15,
    top: '18%',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 30,
    paddingVertical: 6, // Reduced from 10 to 6
    paddingHorizontal: 5,
    alignItems: 'center',
  },

  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 20,
    marginVertical: 3, // Reduced from 5 to 3
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },

  // Image Counter
  imageCounter: {
    position: 'absolute',
    top: 10,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },

  imageCountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },

  // Post Content
  postContent: {
    position: 'absolute',
    bottom: 7,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 12,
    marginTop: 0,
  },

  postHead: {
    fontSize: 16,
    color: 'white',
    fontFamily: 'Poppins-Bold',
    marginBottom: 9,
  },

  postParagraph: {
    fontWeight: '600',
    fontSize: 14,
    color: 'white',
    fontFamily: 'Poppins-Regular',
  },

  seeMore: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },

  // Fullscreen Modal
  fullscreenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  closeButtonContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1001,
  },

  closeButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },

  closeText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  fullscreenImage: {
    width: '90%',
    height: '60%',
    resizeMode: 'cover',
    borderRadius: 16,
  },

  fullscreenActions: {
    position: 'absolute',
    bottom: '28%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },

  fullscreenActionButton: {
    width: 45,
    height: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullscreenActionIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  fullscreenContentBox: {
    position: 'absolute',
    bottom: 45,
    width: '90%',
    maxHeight: screenHeight * 0.25,
    borderRadius: 10,
    backgroundColor: 'rgba(87, 87, 87, 0.47)',
  },

  fullscreenContent: {
    padding: 15,
  },

  // Chat Modal
  chatOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    justifyContent: 'flex-end',
  },

  chatList: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 50,
  },

  commentItem: {
    flexDirection: 'row',
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: 8,
  },

  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  commentContent: {
    flex: 1,
  },

  commentAuthor: {
    color: '#fff',
    fontWeight: '600',
  },

  commentText: {
    color: '#fff',
  },

  chatInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },

  chatInput: {
    flex: 1,
    color: '#fff',
    borderColor: '#444',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },

  chatSendButton: {
    padding: 10,
  },

  chatSendIcon: {
    width: 24,
    height: 24,
    color: 'white',
  },

  chatCloseButton: {
    padding: 10,
    marginLeft: 5,
    color: 'white',
    fontSize: 24,
  },
});
