import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ImageBackground,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

// Define your navigation stack types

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

export default function PostScreenUI() {
  const router = useRouter();
  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');

  const [toggleStates, setToggleStates] = useState({
    commenting: true,
    shareToMap: true,
    tripJournal: true,
    allowComments: true,
    showLikes: true,
    shareToOtherPlatforms: true,
  });

  const [showMediaModal, setShowMediaModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Original');
  const [selectedImages, setSelectedImages] = useState([
    'https://images.unsplash.com/photo-1518229944878-487fa9eddd37?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1518229944878-487fa9eddd37?w=400&h=300&fit=crop',
  ]);
  // const [currentAdjustment, setCurrentAdjustment] = useState('Crop & Rotate');
  const [selectedAudience, setSelectedAudience] = useState('Public');
  const [showPopup, setShowPopup] = useState(false);
  const [postText, setPostText] = useState('');
  const [hashtagText, setHashtagText] = useState('');
  const [locationText, setLocationText] = useState('');
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>(
    'light-content'
  );

  const openImagePicker = async () => {
    try {
      // Request permission to access media library
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        alert('Permission to access camera roll is required!');
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        allowsMultipleSelection: true,
        selectionLimit: 5, // Limit to 5 images
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets) {
        // Update selected images with the new ones
        const imageUris = result.assets.map((asset) => asset.uri);
        setSelectedImages(imageUris);

        // Open the media modal for editing
        setShowMediaModal(true);
      }
    } catch (error) {
      console.error('Error picking images:', error);
      alert('Error selecting images. Please try again.');
    }
  };

  // Navigation handlers
  const handleBackPress = () => {
    router.replace('/homepage/HomePage');
  };

  const handleNotificationPress = () => {
    router.replace('common/NotiScreen');
  };

  const handleNextPress = () => {
    // Navigate to next screen or submit post
    console.log('Post submitted with data:', {
      text: postText,
      hashtags: hashtagText,
      location: locationText,
      audience: selectedAudience,
      toggleStates,
      images: selectedImages,
    });

    // Example: Navigate to home after posting
    // navigation.navigate('PostScreenUI2');
    router.replace('post/PostScreenUI2');
  };

  const handleProfilePress = () => {
    // navigation.navigate('ProfileScreen');
    router.replace('profile/ProfileScreen');
  };

  // Listen to scroll changes and update status bar
  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle = value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      setStatusBarStyle(newStyle);
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY, statusBarStyle]);

  // Handle font loading error
  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Create animated values for header transition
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

  const toggleSwitch = (key: keyof typeof toggleStates) => {
    setToggleStates((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const audienceOptions = [
    {
      id: 'public',
      label: 'Public',
      icon: 'globe-outline',
      description: 'Anyone can see this post',
    },
    {
      id: 'friends',
      label: 'Friends Only',
      icon: 'people-outline',
      description: 'Only your friends can see this post',
    },
    {
      id: 'private',
      label: 'Private',
      icon: 'lock-closed-outline',
      description: 'Only you can see this post',
    },
  ];

  const handleAudienceSelect = (audience: { label: React.SetStateAction<string> }) => {
    setSelectedAudience(audience.label);
    setShowPopup(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />
      <View className="absolute left-0 right-0 top-0 z-10" style={{ height: HEADER_HEIGHT }}>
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
            className="h-full w-full"
            imageStyle={{
              borderBottomLeftRadius: 22,
              borderBottomRightRadius: 22,
              resizeMode: 'cover',
            }}>
            <View className="flex-1 rounded-b-[22px] bg-black/50" />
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
          className="flex-row items-center justify-between"
          style={{
            paddingHorizontal: responsivePadding,
            paddingTop: Platform.OS === 'ios' ? 44 + responsivePadding : responsivePadding + 20,
          }}>
          <TouchableOpacity className="p-3" onPress={handleBackPress}>
            <Ionicons
              name="arrow-back"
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

          <TouchableOpacity className="p-3" onPress={handleNotificationPress}>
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
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: HEADER_HEIGHT + 20,
          paddingBottom: 100,
        }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}>
        <View style={{ paddingHorizontal: responsivePadding }}>
          {/* Post Header */}
          <View style={{ marginBottom: 24 }}>
            <Text
              className="text-center"
              style={{
                fontSize: getResponsiveFontSize(24),
                fontFamily: 'Poppins-Medium',
                color: '#1f2937',
                marginBottom: 12,
              }}>
              New Post
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              <TouchableOpacity
                onPress={handleProfilePress}
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#0daa2f',
                  borderRadius: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: getResponsiveFontSize(16),
                    fontFamily: 'Poppins-Medium',
                  }}>
                  J
                </Text>
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', gap: 16 }}>
                <TouchableOpacity
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderWidth: 1,
                    borderColor: 'green',
                    borderRadius: 8,
                  }}>
                  <Text
                    style={{
                      color: 'green',
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Medium',
                    }}>
                    Post
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderWidth: 1,
                    borderColor: '#d1d5db',
                    borderRadius: 8,
                  }}>
                  <Text
                    style={{
                      color: '#6b7280',
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Regular',
                    }}>
                    Story
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderWidth: 1,
                    borderColor: '#d1d5db',
                    borderRadius: 8,
                  }}>
                  <Text
                    style={{
                      color: '#6b7280',
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Regular',
                    }}>
                    Reel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderWidth: 1,
                    borderColor: '#d1d5db',
                    borderRadius: 8,
                  }}>
                  <Text
                    style={{
                      color: '#6b7280',
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Regular',
                    }}>
                    Live
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Add Media Section */}
          <View style={{ marginBottom: 24 }}>
            <View
              style={{
                borderWidth: 2,
                borderColor: '#d1d5db',
                borderStyle: 'dashed',
                borderRadius: 12,
                padding: 32,
                alignItems: 'center',
                backgroundColor: '#f9fafb',
              }}>
              <Ionicons
                name="image-outline"
                size={48}
                color="#9ca3af"
                style={{ marginBottom: 16 }}
              />
              <Text
                style={{
                  fontSize: getResponsiveFontSize(18),
                  fontFamily: 'Poppins-Medium',
                  color: '#374151',
                  marginBottom: 8,
                }}>
                Add photos or videos
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(14),
                  fontFamily: 'Poppins-Regular',
                  color: '#6b7280',
                  textAlign: 'center',
                  marginBottom: 16,
                }}>
                Tap to select from photos or use camera
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#059669',
                  paddingHorizontal: 24,
                  paddingVertical: 12,
                  borderRadius: 8,
                }}
                onPress={openImagePicker}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: getResponsiveFontSize(16),
                    fontFamily: 'Poppins-Medium',
                  }}>
                  Add Media
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Post Content */}
          <View style={{ marginBottom: 24 }}>
            <TextInput
              style={{
                backgroundColor: '#f9fafb',
                borderRadius: 12,
                padding: 16,
                minHeight: 120,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Regular',
                color: '#374151',
                lineHeight: 24,
                textAlignVertical: 'top',
              }}
              multiline
              placeholder="What's on your mind?"
              placeholderTextColor="#9ca3af"
              value={postText}
              onChangeText={setPostText}
            />
          </View>

          {/* Add hashtags */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Medium',
                color: '#374151',
                marginBottom: 8,
              }}>
              Add hashtags
            </Text>
            <TextInput
              style={{
                backgroundColor: '#f9fafb',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 12,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Regular',
                color: '#374151',
              }}
              placeholder="#"
              placeholderTextColor="#9ca3af"
              value={hashtagText}
              onChangeText={setHashtagText}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Tag friends
              </Text>
              <Ionicons name="chevron-forward" size={iconSize} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Location */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(14),
                fontFamily: 'Poppins-Medium',
                color: '#374151',
                marginBottom: 12,
              }}>
              Add Location
            </Text>
            <TextInput
              style={{
                backgroundColor: '#f9fafb',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 12,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Regular',
                color: '#374151',
              }}
              placeholder="Add location"
              placeholderTextColor="#9ca3af"
              value={locationText}
              onChangeText={setLocationText}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            {/* Turn off commenting */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Turn off commenting
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('commenting')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.commenting ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.commenting ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* Share to map */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Share to map
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('shareToMap')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.shareToMap ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.shareToMap ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* Save to trip journal */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Save to trip journal
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('tripJournal')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.tripJournal ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.tripJournal ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* Allow Comments */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Allow Comments
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('allowComments')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.allowComments ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.allowComments ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* Show Likes */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Show Likes
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('showLikes')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.showLikes ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.showLikes ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>

            {/* Share to Other Platforms */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 12,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Share to Other Platforms
              </Text>
              <TouchableOpacity
                onPress={() => toggleSwitch('shareToOtherPlatforms')}
                style={{
                  width: 50,
                  height: 30,
                  borderRadius: 15,
                  backgroundColor: toggleStates.shareToOtherPlatforms ? '#059669' : '#e5e7eb',
                  justifyContent: 'center',
                  paddingHorizontal: 2,
                }}>
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: 'white',
                    alignSelf: toggleStates.shareToOtherPlatforms ? 'flex-end' : 'flex-start',
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Items */}
          <View style={{ marginBottom: 24 }}>
            {/* Poll */}
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
              }}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: '#059669',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                <Ionicons name="bar-chart-outline" size={iconSize} color="white" />
              </View>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Add Poll
              </Text>
            </TouchableOpacity>

            {/* GIF */}
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
              }}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: '#059669',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                <Ionicons name="search" size={iconSize} color="white" />
              </View>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Add GIF
              </Text>
            </TouchableOpacity>

            {/* Feeling/Activity */}
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
              }}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: '#059669',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                <Ionicons name="happy-outline" size={iconSize} color="white" />
              </View>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Regular',
                  color: '#374151',
                }}>
                Feeling/Activity
              </Text>
            </TouchableOpacity>
          </View>

          {/* Audience Selection */}
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: getResponsiveFontSize(16),
                fontFamily: 'Poppins-Medium',
                color: '#374151',
                marginBottom: 12,
              }}>
              Who can see this?
            </Text>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#f9fafb',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderWidth: 1,
                borderColor: '#e5e7eb',
              }}
              onPress={() => setShowPopup(true)}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons
                  name={
                    selectedAudience === 'Public'
                      ? 'globe-outline'
                      : selectedAudience === 'Friends Only'
                        ? 'people-outline'
                        : 'lock-closed-outline'
                  }
                  size={iconSize}
                  color="#059669"
                  style={{ marginRight: 12 }}
                />
                <Text
                  style={{
                    fontSize: getResponsiveFontSize(16),
                    fontFamily: 'Poppins-Regular',
                    color: '#374151',
                  }}>
                  {selectedAudience}
                </Text>
              </View>
              <Ionicons name="chevron-down" size={iconSize} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Bottom Action Bar */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'white',
          paddingHorizontal: responsivePadding,
          paddingVertical: 16,
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: Platform.OS === 'ios' ? 34 : 16,
        }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#059669',
            paddingVertical: 16,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={handleNextPress}>
          <Text
            style={{
              color: 'white',
              fontSize: getResponsiveFontSize(18),
              fontFamily: 'Poppins-Medium',
            }}>
            Post
          </Text>
        </TouchableOpacity>
      </View>

      {/* Audience Selection Modal */}
      <Modal
        visible={showPopup}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPopup(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 16,
              padding: 24,
              width: '100%',
              maxWidth: 400,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}>
              <Text
                style={{
                  fontSize: getResponsiveFontSize(20),
                  fontFamily: 'Poppins-Medium',
                  color: '#374151',
                }}>
                Select Audience
              </Text>
              <TouchableOpacity onPress={() => setShowPopup(false)}>
                <Ionicons name="close" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {audienceOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 16,
                  paddingHorizontal: 12,
                  borderRadius: 8,
                  backgroundColor: selectedAudience === option.label ? '#f0fdf4' : 'transparent',
                }}
                onPress={() => handleAudienceSelect(option)}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: selectedAudience === option.label ? '#059669' : '#f3f4f6',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}>
                  <Ionicons
                    name={option.icon as any}
                    size={20}
                    color={selectedAudience === option.label ? 'white' : '#6b7280'}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: getResponsiveFontSize(16),
                      fontFamily: 'Poppins-Medium',
                      color: '#374151',
                      marginBottom: 4,
                    }}>
                    {option.label}
                  </Text>
                  <Text
                    style={{
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Regular',
                      color: '#6b7280',
                    }}>
                    {option.description}
                  </Text>
                </View>
                {selectedAudience === option.label && (
                  <Ionicons name="checkmark-circle" size={24} color="#059669" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Media Modal */}
      <Modal
        visible={showMediaModal}
        transparent={false}
        animationType="slide"
        onRequestClose={() => setShowMediaModal(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 20,
              paddingVertical: 16,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}>
            <TouchableOpacity onPress={() => setShowMediaModal(false)}>
              <Ionicons name="close" size={28} color="white" />
            </TouchableOpacity>
            <Text
              style={{
                color: 'white',
                fontSize: getResponsiveFontSize(18),
                fontFamily: 'Poppins-Medium',
              }}>
              Edit Media
            </Text>
            <TouchableOpacity onPress={() => setShowMediaModal(false)}>
              <Text
                style={{
                  color: '#059669',
                  fontSize: getResponsiveFontSize(16),
                  fontFamily: 'Poppins-Medium',
                }}>
                Done
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={{ flex: 1 }}>
            {selectedImages.map((imageUri, index) => (
              <View key={index} style={{ width: screenWidth, flex: 1, justifyContent: 'center' }}>
                <Image
                  source={{ uri: imageUri }}
                  style={{
                    width: screenWidth,
                    height: screenWidth,
                    resizeMode: 'cover',
                  }}
                />
              </View>
            ))}
          </ScrollView>

          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 16,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {['Original', 'Vivid', 'Dramatic', 'Bright', 'Warm', 'Cool'].map((filter) => (
                <TouchableOpacity
                  key={filter}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor:
                      selectedFilter === filter ? '#059669' : 'rgba(255, 255, 255, 0.2)',
                    marginRight: 12,
                  }}
                  onPress={() => setSelectedFilter(filter)}>
                  <Text
                    style={{
                      color: 'white',
                      fontSize: getResponsiveFontSize(14),
                      fontFamily: 'Poppins-Regular',
                    }}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
