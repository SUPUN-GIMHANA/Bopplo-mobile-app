import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useFonts } from 'expo-font';

const GREEN = '#008262';
const DARK_GREEN = '#003325';
const LIGHT_GRAY = '#003325';
const GRAY = '#222';
const BLACK = '#222';
const CARD_RADIUS = 32;
const FONT_FAMILY = 'Poppins-Regular';
const FONT_FAMILY_SEMI_BOLD = 'Poppins-SemiBold';

export default function ProfileScreen() {
  const [confirmOn, setConfirmOn] = useState(false);
  const [profileImage, setProfileImage] = useState(
    'https://randomuser.me/api/portraits/women/79.jpg'
  );
  const [userName, setUserName] = useState('Emily Tanaka');
  const [showNameModal, setShowNameModal] = useState(false);
  const [tempName, setTempName] = useState('');
  const [activeTab, setActiveTab] = useState('Info');
  const [posts, setPosts] = useState([
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
  ]);
  const [reels, setReels] = useState([
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  ]);
  const [aboutText, setAboutText] = useState(
    'Emily shares cultural insights, travel tips, and beautiful photography from her adventures in Asia, South America, and Europe.'
  );
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [tempAbout, setTempAbout] = useState('');
  const [followersModalVisible, setFollowersModalVisible] = useState(false);
  const [showFollowersUI, setShowFollowersUI] = useState(false);
  const [showFollowingUI, setShowFollowingUI] = useState(false);
  const [showTripUI, setShowTripUI] = useState(false);
  const router = useRouter();
  const scrollY = useSharedValue(0);

  const headerHeight = useAnimatedStyle(() => {
    const clampedScrollY = Math.max(0, Math.min(scrollY.value, 50));
    const progress = clampedScrollY / 50;
    // Smooth easing curve
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const height = 400 - easedProgress * 80;
    return {
      height: withTiming(Math.max(320, height), {
        duration: 100,
        easing: Easing.out(Easing.cubic),
      }),
    };
  });

  const headerOpacity = useAnimatedStyle(() => {
    const clampedScrollY = Math.max(0, Math.min(scrollY.value, 40));
    const progress = clampedScrollY / 40;
    // Smooth easing curve
    const easedProgress = 1 - Math.pow(1 - progress, 2);
    const opacity = 1 - easedProgress * 0.1;
    return {
      opacity: withTiming(Math.max(0.9, opacity), {
        duration: 100,
        easing: Easing.out(Easing.quad),
      }),
    };
  });

  const profileNameStyle = useAnimatedStyle(() => {
    const clampedScrollY = Math.max(0, Math.min(scrollY.value, 45));
    const progress = clampedScrollY / 45;
    // Smooth easing curve
    const easedProgress = 1 - Math.pow(1 - progress, 2.5);
    const translateY = -(easedProgress * 15);
    const scale = 1 - easedProgress * 0.05;
    return {
      transform: [
        {
          translateY: withSpring(Math.max(-15, translateY), {
            damping: 15,
            stiffness: 150,
          }),
        },
        {
          scale: withTiming(Math.max(0.95, scale), {
            duration: 150,
            easing: Easing.out(Easing.back(1.2)),
          }),
        },
      ],
    };
  });

  // Mock data for followers and profile viewers
  const mockFollowers = [
    {
      id: 1,
      name: 'Emily Tanaka',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/79.jpg',
    },
    {
      id: 2,
      name: 'Lara gemini',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/80.jpg',
    },
    {
      id: 3,
      name: 'Lehana Hesigi',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/81.jpg',
    },
  ];
  const mockProfileViewers = [
    'https://randomuser.me/api/portraits/women/82.jpg',
    'https://randomuser.me/api/portraits/women/83.jpg',
    'https://randomuser.me/api/portraits/women/84.jpg',
  ];
  const mockFollowing = [
    {
      id: 1,
      name: 'Emily Tanaka',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/79.jpg',
    },
    {
      id: 2,
      name: 'Lara gemini',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/80.jpg',
    },
    {
      id: 3,
      name: 'Lehana Hesigi',
      location: 'Sydney, Australia',
      avatar: 'https://randomuser.me/api/portraits/women/81.jpg',
    },
  ];
  const mockTrips = [
    {
      id: 1,
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      image:
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 5,
      image:
        'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    },
  ];
  const mockMemory = {
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80',
    title: 'Paris, France',
    date: '12 Aug 2024',
    description:
      'The City of Light offers iconic landmarks, romantic streets, rich history, and world-class cuisine – a timeless travel experience.',
  };

  const pickImage = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    // Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    // Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Sorry, we need camera permissions to make this work!');
      return;
    }

    // Launch camera
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const showImagePickerOptions = () => {
    Alert.alert('Change Profile Picture', 'Choose an option', [
      {
        text: 'Take Photo',
        onPress: takePhoto,
      },
      {
        text: 'Choose from Gallery',
        onPress: pickImage,
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  const handleNameEdit = () => {
    setTempName(userName);
    setShowNameModal(true);
  };

  const saveName = () => {
    if (tempName.trim()) {
      setUserName(tempName.trim());
      setShowNameModal(false);
    } else {
      Alert.alert('Error', 'Name cannot be empty');
    }
  };

  const cancelNameEdit = () => {
    setShowNameModal(false);
    setTempName('');
  };

  const addPost = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets[0]) {
      setPosts([result.assets[0].uri, ...posts]);
    }
  };

  const addReel = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets[0]) {
      setReels([result.assets[0].uri, ...reels]);
    }
  };

  const handleAboutEdit = () => {
    setTempAbout(aboutText);
    setShowAboutModal(true);
  };

  const saveAbout = () => {
    setAboutText(tempAbout);
    setShowAboutModal(false);
  };

  const cancelAboutEdit = () => {
    setShowAboutModal(false);
    setTempAbout('');
  };

  // Card with drag handle and content
  const translateY = useSharedValue(0);
  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startY = translateY.value;
    },
    onActive: (event, ctx) => {
      let newY = ctx.startY + event.translationY;
      // Limit drag range (e.g., -60 to 60)
      if (newY < -60) newY = -60;
      if (newY > 60) newY = 60;
      translateY.value = newY;
    },
    onEnd: () => {
      translateY.value = withSpring(0);
    },
  });
  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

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
    return null; // Or a loading screen
  }

  return (
    <View style={{ flex: 1, backgroundColor: LIGHT_GRAY }}>
      {/* Header with gradient overlay */}
      <Animated.View
        style={[
          {
            borderBottomLeftRadius: CARD_RADIUS,
            borderBottomRightRadius: CARD_RADIUS,
            overflow: 'hidden',
            position: 'relative',
          },
          headerHeight,
          headerOpacity,
        ]}>
        <Image
          source={{ uri: profileImage }}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'rgba(27, 27, 27, 0.5)', 'rgba(0, 95, 73, 0.7)']}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        />
        <TouchableOpacity
          style={{
            position: 'absolute',
            top: 24,
            left: 16,
            zIndex: 2,
            backgroundColor: 'rgba(255,255,255,0.7)',
            borderRadius: 20,
            padding: 6,
          }}
          onPress={() => router.replace('/homepage/HomePage')}>
          <Ionicons name="arrow-back" size={22} color={BLACK} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            position: 'absolute',
            top: 24,
            right: 16,
            backgroundColor: '#fff',
            padding: 8,
            borderRadius: 20,
            zIndex: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.12,
            shadowRadius: 4,
            elevation: 3,
          }}
          onPress={showImagePickerOptions}>
          <Feather name="edit-2" size={18} color={GREEN} />
        </TouchableOpacity>
        <Animated.View
          style={[
            { position: 'absolute', bottom: 36, width: '100%', alignItems: 'center' },
            profileNameStyle,
          ]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <Text
              style={{
                fontSize: 28,
                color: '#fff',
                fontFamily: FONT_FAMILY_SEMI_BOLD,
                letterSpacing: 0.2,
              }}>
              {userName}
            </Text>
            <TouchableOpacity onPress={handleNameEdit} style={{ marginLeft: 8 }}>
              <Feather name="edit-2" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              fontSize: 15,
              color: '#fff',
              opacity: 0.8,
              fontFamily: FONT_FAMILY,
              marginTop: 2,
            }}>
            Sydney, Australia
          </Text>
          <View style={{ flexDirection: 'row', marginTop: 80 }}></View>
        </Animated.View>
      </Animated.View>

      {/* Name Edit Modal */}
      <Modal
        visible={showNameModal}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelNameEdit}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 24,
              width: '80%',
              maxWidth: 300,
            }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 16,
                textAlign: 'center',
                color: BLACK,
              }}>
              Edit Name
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#E0E0E0',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                marginBottom: 20,
                color: BLACK,
              }}
              value={tempName}
              onChangeText={setTempName}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              autoFocus={true}
              maxLength={50}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: GRAY,
                  marginRight: 8,
                }}
                onPress={cancelNameEdit}>
                <Text style={{ textAlign: 'center', color: GRAY, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  backgroundColor: GREEN,
                  marginLeft: 8,
                }}
                onPress={saveName}>
                <Text style={{ textAlign: 'center', color: '#fff', fontWeight: '600' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* About Edit Modal */}
      <Modal
        visible={showAboutModal}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelAboutEdit}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 24,
              width: '80%',
              maxWidth: 320,
            }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 16,
                textAlign: 'center',
                color: BLACK,
              }}>
              Edit About
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#E0E0E0',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                marginBottom: 20,
                color: BLACK,
                minHeight: 80,
                textAlignVertical: 'top',
              }}
              value={tempAbout}
              onChangeText={setTempAbout}
              placeholder="Write something about yourself..."
              placeholderTextColor="#999"
              multiline
              maxLength={400}
              autoFocus={true}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: GRAY,
                  marginRight: 8,
                }}
                onPress={cancelAboutEdit}>
                <Text style={{ textAlign: 'center', color: GRAY, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 8,
                  backgroundColor: GREEN,
                  marginLeft: 8,
                }}
                onPress={saveAbout}>
                <Text style={{ textAlign: 'center', color: '#fff', fontWeight: '600' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Card with drag handle and content */}
      <Animated.View
        style={[
          {
            flex: 1,
            marginTop: -80,
            backgroundColor: '#fff',
            borderTopLeftRadius: CARD_RADIUS,
            borderTopRightRadius: CARD_RADIUS,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 8,
            paddingBottom: 0,
          },
          animatedCardStyle,
        ]}>
        {/* Drag handle */}
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={{ alignItems: 'center', marginTop: 8, marginBottom: 10 }}>
            <View style={{ width: 48, height: 5, borderRadius: 3, backgroundColor: '#E0E0E0' }} />
          </Animated.View>
        </PanGestureHandler>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 32 }}
          onScroll={(event) => {
            const offsetY = event.nativeEvent.contentOffset.y;
            // Clamp scroll value to prevent vibration at maximum scroll
            const clampedOffsetY = Math.max(0, Math.min(offsetY, 60));
            scrollY.value = withTiming(clampedOffsetY, {
              duration: 50,
              easing: Easing.out(Easing.quad),
            });
          }}
          scrollEventThrottle={8}>
          {/* Stats with vertical dividers (switch row) - always visible */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginTop: 8,
              marginBottom: 8,
              alignItems: 'center',
            }}>
            <TouchableOpacity
              style={{ alignItems: 'center', flex: 1 }}
              onPress={() => {
                setShowFollowersUI(true);
                setShowFollowingUI(false);
                setShowTripUI(false);
              }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  fontFamily: FONT_FAMILY,
                  color: showFollowersUI ? GREEN : GRAY,
                }}>
                5.3 K
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: showFollowersUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showFollowersUI ? 'bold' : 'normal',
                }}>
                Followers
              </Text>
            </TouchableOpacity>
            <View
              style={{ width: 1, height: 32, backgroundColor: '#E0E0E0', marginHorizontal: 2 }}
            />
            <TouchableOpacity
              style={{ alignItems: 'center', flex: 1 }}
              onPress={() => {
                setShowFollowingUI(true);
                setShowFollowersUI(false);
                setShowTripUI(false);
              }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  fontFamily: FONT_FAMILY,
                  color: showFollowingUI ? GREEN : GRAY,
                }}>
                2.8 K
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: showFollowingUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showFollowingUI ? 'bold' : 'normal',
                }}>
                Following
              </Text>
            </TouchableOpacity>
            <View
              style={{ width: 1, height: 32, backgroundColor: '#E0E0E0', marginHorizontal: 2 }}
            />
            <TouchableOpacity
              style={{ alignItems: 'center', flex: 1 }}
              onPress={() => {
                setShowTripUI(true);
                setShowFollowersUI(false);
                setShowFollowingUI(false);
              }}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  fontFamily: FONT_FAMILY,
                  color: showTripUI ? GREEN : GRAY,
                }}>
                143
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: showTripUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showTripUI ? 'bold' : 'normal',
                }}>
                Trip history
              </Text>
            </TouchableOpacity>
          </View>

          {/* UI switch logic - only back button and custom content change */}
          {showFollowersUI ? (
            <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
              {/* Back arrow */}
              <TouchableOpacity
                onPress={() => setShowFollowersUI(false)}
                style={{ marginBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="arrow-back" size={24} color={GREEN} />
                <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                  Back
                </Text>
              </TouchableOpacity>
              {/* Section Title */}
              <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 18, color: BLACK }}>
                New followers
              </Text>
              {/* List */}
              {mockFollowers.map((follower) => (
                <View
                  key={follower.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 18,
                    backgroundColor: '#F6FBF9',
                    borderRadius: 16,
                    padding: 14,
                  }}>
                  <Image
                    source={{ uri: follower.avatar }}
                    style={{ width: 48, height: 48, borderRadius: 24, marginRight: 14 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 15, color: BLACK }}>
                      {follower.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: GRAY }}>{follower.location}</Text>
                  </View>
                  <TouchableOpacity style={{ marginRight: 8 }} onPress={() => {}}>
                    <Feather name="trash-2" size={20} color={GREEN} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      backgroundColor: GREEN,
                      borderRadius: 8,
                      paddingVertical: 8,
                      paddingHorizontal: 18,
                    }}
                    onPress={() => {}}>
                    <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>Accept</Text>
                  </TouchableOpacity>
                </View>
              ))}
              {/* Profile viewers */}
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 16,
                  marginTop: 28,
                  marginBottom: 12,
                  color: BLACK,
                }}>
                Profile viewers
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                {mockProfileViewers.map((uri, idx) => (
                  <Image
                    key={idx}
                    source={{ uri }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      borderWidth: 2,
                      borderColor: '#fff',
                      marginRight: -10,
                      zIndex: 3 - idx,
                    }}
                  />
                ))}
                <Text style={{ marginLeft: 18, fontSize: 16, color: GRAY, fontWeight: '600' }}>
                  21 profile views
                </Text>
              </View>
              <TouchableOpacity
                style={{
                  backgroundColor: '#BFE7DB',
                  borderRadius: 8,
                  paddingVertical: 10,
                  alignItems: 'center',
                  marginBottom: 12,
                }}
                onPress={() => {}}>
                <Text style={{ color: GREEN, fontWeight: '700', fontSize: 15 }}>
                  See who&apos;s looking
                </Text>
              </TouchableOpacity>
            </View>
          ) : showFollowingUI ? (
            <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
              {/* Back arrow */}
              <TouchableOpacity
                onPress={() => setShowFollowingUI(false)}
                style={{ marginBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="arrow-back" size={24} color={GREEN} />
                <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                  Back
                </Text>
              </TouchableOpacity>
              {/* Section Title */}
              <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 18, color: BLACK }}>
                Top Followings
              </Text>
              {/* List */}
              {mockFollowing.map((user) => (
                <View
                  key={user.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 18,
                    backgroundColor: '#F6FBF9',
                    borderRadius: 16,
                    padding: 14,
                  }}>
                  <Image
                    source={{ uri: user.avatar }}
                    style={{ width: 48, height: 48, borderRadius: 24, marginRight: 14 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 15, color: BLACK }}>
                      {user.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: GRAY }}>{user.location}</Text>
                  </View>
                  <TouchableOpacity
                    style={{
                      backgroundColor: GREEN,
                      borderRadius: 8,
                      paddingVertical: 8,
                      paddingHorizontal: 18,
                      marginRight: 8,
                    }}
                    onPress={() => {}}>
                    <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>Message</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={{ padding: 8 }} onPress={() => {}}>
                    <Feather name="more-vertical" size={22} color={GRAY} />
                  </TouchableOpacity>
                </View>
              ))}
              {/* Sort by row */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 28 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 15, color: GRAY, marginRight: 8 }}>
                  Sort by
                </Text>
                <Feather name="arrow-up" size={18} color={GRAY} />
                <Feather name="arrow-down" size={18} color={GRAY} style={{ marginLeft: -6 }} />
              </View>
            </View>
          ) : showTripUI ? (
            <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
              {/* Back arrow */}
              <TouchableOpacity
                onPress={() => setShowTripUI(false)}
                style={{ marginBottom: 16, flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="arrow-back" size={24} color={GREEN} />
                <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                  Back
                </Text>
              </TouchableOpacity>
              {/* My Trip History Title */}
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  marginBottom: 16,
                  color: BLACK,
                  alignSelf: 'center',
                }}>
                My Trip History
              </Text>
              {/* Search bar */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: GREEN,
                  borderRadius: 24,
                  paddingHorizontal: 12,
                  marginBottom: 18,
                }}>
                <Feather name="search" size={20} color={GRAY} style={{ marginRight: 8 }} />
                <TextInput
                  placeholder="Search here"
                  placeholderTextColor={GRAY}
                  style={{ flex: 1, fontSize: 15, color: BLACK, paddingVertical: 8 }}
                />
                <TouchableOpacity
                  style={{
                    backgroundColor: GREEN,
                    borderRadius: 18,
                    paddingHorizontal: 18,
                    paddingVertical: 8,
                    marginLeft: 8,
                  }}>
                  <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>Search</Text>
                </TouchableOpacity>
              </View>
              {/* Horizontal scroll of trip images */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginBottom: 18 }}>
                {mockTrips.map((trip) => (
                  <Image
                    key={trip.id}
                    source={{ uri: trip.image }}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 30,
                      marginRight: 12,
                      borderWidth: 2,
                      borderColor: GREEN,
                    }}
                  />
                ))}
              </ScrollView>
              {/* Memories section */}
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10, color: BLACK }}>
                Memories
              </Text>
              <View
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: GREEN,
                  marginBottom: 18,
                }}>
                <Image
                  source={{ uri: mockMemory.image }}
                  style={{
                    width: '100%',
                    height: 120,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                  }}
                />
                <View style={{ padding: 12 }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 15, color: BLACK }}>
                      {mockMemory.title}
                    </Text>
                    <Feather name="bookmark" size={20} color={GREEN} />
                  </View>
                  <Text style={{ fontSize: 12, color: GRAY, marginBottom: 4 }}>
                    {mockMemory.date}
                  </Text>
                  <Text style={{ fontSize: 13, color: GRAY }}>{mockMemory.description}</Text>
                </View>
              </View>
              {/* Add New Trip history form */}
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10, color: BLACK }}>
                Add New Trip history
              </Text>
              <Text style={{ fontWeight: '600', fontSize: 14, color: BLACK, marginBottom: 4 }}>
                Location
              </Text>
              <TouchableOpacity
                style={{
                  borderWidth: 1,
                  borderColor: GREEN,
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                }}>
                <Text style={{ color: GRAY, fontSize: 15 }}>Select location</Text>
              </TouchableOpacity>
              <Text style={{ fontWeight: '600', fontSize: 14, color: BLACK, marginBottom: 4 }}>
                Description
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: GREEN,
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                  minHeight: 48,
                  fontSize: 15,
                  color: BLACK,
                }}
                placeholder="Type here more ...."
                placeholderTextColor={GRAY}
                multiline
              />
              <Text style={{ fontWeight: '600', fontSize: 14, color: BLACK, marginBottom: 4 }}>
                Description
              </Text>
              <TouchableOpacity
                style={{
                  borderWidth: 1,
                  borderColor: GREEN,
                  borderRadius: 8,
                  padding: 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}>
                <Text style={{ color: GRAY, fontSize: 15 }}>Upload image jpg or png</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {/* Tabs */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  borderBottomWidth: 1,
                  borderBottomColor: '#E0E0E0',
                  marginHorizontal: 16,
                  marginTop: 8,
                }}>
                <TouchableOpacity
                  style={[
                    {
                      flex: 1,
                      alignItems: 'center',
                      paddingBottom: 10,
                    },
                    activeTab === 'Info' && { backgroundColor: '#E6F6F2', borderRadius: 12 },
                  ]}
                  onPress={() => setActiveTab('Info')}>
                  <Text
                    style={[
                      {
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      },
                      activeTab === 'Info' && { color: GREEN, fontWeight: '700' },
                    ]}>
                    Info
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    {
                      flex: 1,
                      alignItems: 'center',
                      paddingBottom: 10,
                    },
                    activeTab === 'Post' && { backgroundColor: '#E6F6F2', borderRadius: 12 },
                  ]}
                  onPress={() => setActiveTab('Post')}>
                  <Text
                    style={[
                      {
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      },
                      activeTab === 'Post' && { color: GREEN, fontWeight: '700' },
                    ]}>
                    Post
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    {
                      flex: 1,
                      alignItems: 'center',
                      paddingBottom: 10,
                    },
                    activeTab === 'Reels' && { backgroundColor: '#E6F6F2', borderRadius: 12 },
                  ]}
                  onPress={() => setActiveTab('Reels')}>
                  <Text
                    style={[
                      {
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      },
                      activeTab === 'Reels' && { color: GREEN, fontWeight: '700' },
                    ]}>
                    Reels
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Tab Content */}
              {activeTab === 'Info' && (
                <>
                  {/* About */}
                  <View style={{ paddingHorizontal: 24, marginTop: 20 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                      <Text
                        style={{ fontSize: 16, fontFamily: FONT_FAMILY_SEMI_BOLD, color: BLACK }}>
                        About
                      </Text>
                      <TouchableOpacity onPress={handleAboutEdit} style={{ marginLeft: 8 }}>
                        <Feather name="edit-2" size={16} color={GREEN} />
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={{
                        color: BLACK,
                        fontSize: 14,
                        marginBottom: 16,
                        fontFamily: FONT_FAMILY,
                        lineHeight: 20,
                      }}>
                      {aboutText}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 16,
                      }}>
                      {/* Travel buddies */}
                      <View>
                        <Text
                          style={{
                            marginBottom: 14,
                            fontSize: 14,
                            fontFamily: FONT_FAMILY_SEMI_BOLD,
                            color: BLACK,
                          }}>
                          Travel buddies
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Image
                            source={{ uri: 'https://randomuser.me/api/portraits/women/45.jpg' }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              marginRight: -10,
                              zIndex: 3,
                            }}
                          />
                          <Image
                            source={{ uri: 'https://randomuser.me/api/portraits/women/46.jpg' }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              marginRight: -10,
                              zIndex: 2,
                            }}
                          />
                          <Image
                            source={{ uri: 'https://randomuser.me/api/portraits/men/47.jpg' }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              zIndex: 1,
                            }}
                          />
                          <TouchableOpacity
                            style={{
                              marginLeft: 12,
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: GREEN,
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: '#fff',
                            }}
                            onPress={() => Alert.alert('Add travel buddy button pressed')}>
                            <Ionicons name="add" size={20} color={GREEN} />
                          </TouchableOpacity>
                        </View>
                      </View>
                      {/* Save Locations */}
                      <View>
                        <Text
                          style={{
                            marginBottom: 14,
                            fontSize: 14,
                            fontFamily: FONT_FAMILY_SEMI_BOLD,
                            color: BLACK,
                          }}>
                          Save Locations
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Image
                            source={{
                              uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=40&h=40',
                            }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              marginRight: -10,
                              zIndex: 3,
                            }}
                          />
                          <Image
                            source={{
                              uri: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=40&h=40',
                            }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              marginRight: -10,
                              zIndex: 2,
                            }}
                          />
                          <Image
                            source={{
                              uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=facearea&w=40&h=40',
                            }}
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 18,
                              borderWidth: 2,
                              borderColor: '#fff',
                              zIndex: 1,
                            }}
                          />
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Contact me */}
                  <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
                    <Text
                      style={{
                        marginBottom: 14,
                        fontSize: 18,
                        fontFamily: FONT_FAMILY_SEMI_BOLD,
                        color: BLACK,
                      }}>
                      Contact me
                    </Text>
                    {/* Email row */}
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginBottom: 16,
                        justifyContent: 'space-between',
                      }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                        <MaterialIcons name="email" size={22} color={BLACK} />
                        <Text
                          style={{
                            marginLeft: 8,
                            color: BLACK,
                            fontSize: 14,
                            fontFamily: FONT_FAMILY,
                            opacity: 0.7,
                          }}>
                          {' '}
                          Verify your email address
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={{
                          borderWidth: 0,
                          borderColor: '#B7B7B7',
                          borderRadius: 0,
                          padding: 0,
                          marginLeft: 8,
                        }}
                        onPress={() => Alert.alert('Edit phone button pressed')}>
                        <Feather name="edit-2" size={16} color={BLACK} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={{
                          backgroundColor: '#FFE6E6',
                          borderRadius: 16,
                          paddingHorizontal: 16,
                          paddingVertical: 6,
                          marginLeft: 8,
                        }}
                        onPress={() => router.replace('verifyemail/VerifyEmailAddress')}>
                        <Text
                          style={{
                            color: '#FF4D4F',
                            fontSize: 13,
                            fontFamily: FONT_FAMILY,
                            fontWeight: '600',
                          }}>
                          verify email
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {/* Phone row */}
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginBottom: 16,
                        justifyContent: 'space-between',
                      }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                        <MaterialIcons
                          name="phone"
                          size={22}
                          color={BLACK}
                          style={{
                            borderWidth: 0,
                            borderColor: '#B7B7B7',
                            borderRadius: 8,
                            padding: 2,
                            marginRight: 8,
                          }}
                        />
                        <Text style={{ color: BLACK, fontSize: 16, fontFamily: FONT_FAMILY }}>
                          +94 76 234 564
                        </Text>
                      </View>
                      {/* Add email row */}
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                        }}>
                        <TouchableOpacity
                          style={{
                            backgroundColor: '#fff',
                            borderWidth: 1,
                            borderColor: GRAY,
                            borderRadius: 16,
                            paddingHorizontal: 12,
                            paddingVertical: 6,
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}
                          onPress={() => Alert.alert('Add email button pressed')}>
                          <Text
                            style={{
                              color: GRAY,
                              fontSize: 13,
                              marginRight: 4,
                              fontFamily: FONT_FAMILY,
                            }}>
                            Add email
                          </Text>
                          <Feather name="plus" size={14} color={GREEN} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* Confirm Button */}
                  <View
                    style={{
                      paddingHorizontal: 16,
                      marginBottom: -90,
                      zIndex: 2,
                      position: 'relative',
                      opacity: 0.9,
                    }}>
                    <LinearGradient
                      colors={[GREEN, DARK_GREEN]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{
                        width: '100%',
                        paddingVertical: 16,
                        borderRadius: 12,
                        alignItems: 'center',
                        justifyContent: 'center',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 2,
                        opacity: confirmOn ? 1 : 1,
                      }}>
                      <TouchableOpacity
                        style={{ width: '100%', alignItems: 'center' }}
                        onPress={() => {
                          router.replace('homepage/HomePage');
                        }}
                        activeOpacity={0.8}>
                        <Text
                          style={{
                            color: '#fff',
                            fontSize: 18,
                            fontWeight: 'bold',
                            fontFamily: FONT_FAMILY,
                          }}>
                          Confirm
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                </>
              )}
              {activeTab === 'Post' && (
                <View style={{ marginTop: 24 }}>
                  <TouchableOpacity
                    onPress={addPost}
                    style={{
                      alignSelf: 'flex-end',
                      marginRight: 24,
                      marginBottom: 12,
                      backgroundColor: GREEN,
                      borderRadius: 20,
                      padding: 8,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Ionicons name="add" size={20} color="#fff" />
                    <Text style={{ color: '#fff', fontWeight: '600', marginLeft: 6 }}>
                      Add Post
                    </Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: 16,
                    }}>
                    {posts.map((uri, idx) => (
                      <Image
                        key={idx}
                        source={{ uri }}
                        style={{
                          width: 140,
                          height: 140,
                          borderRadius: 16,
                          marginBottom: 16,
                        }}
                      />
                    ))}
                  </View>
                </View>
              )}
              {activeTab === 'Reels' && (
                <View style={{ marginTop: 24 }}>
                  <TouchableOpacity
                    onPress={addReel}
                    style={{
                      alignSelf: 'flex-end',
                      marginRight: 24,
                      marginBottom: 12,
                      backgroundColor: GREEN,
                      borderRadius: 20,
                      padding: 8,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Ionicons name="add" size={20} color="#fff" />
                    <Text style={{ color: '#fff', fontWeight: '600', marginLeft: 6 }}>
                      Add Reel
                    </Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: 16,
                    }}>
                    {reels.length === 0 ? (
                      <Text style={{ color: GRAY, fontSize: 16 }}>No reels yet.</Text>
                    ) : (
                      reels.map((uri, idx) => (
                        <Image
                          key={idx}
                          source={{ uri }}
                          style={{ width: 140, height: 140, borderRadius: 16, marginBottom: 16 }}
                        />
                      ))
                    )}
                  </View>
                </View>
              )}

              {/* Bottom illustration (optional, faint) */}
              <View
                style={{
                  alignItems: 'center',
                  marginTop: 20,
                  marginBottom: 20,
                  opacity: 0.4,
                  zIndex: 1,
                  position: 'relative',
                  paddingHorizontal: 16,
                }}>
                <Image
                  source={require('../../assets/images/footerimg.png')}
                  style={{ width: '100%', height: 200, resizeMode: 'contain' }}
                />
              </View>
            </>
          )}
        </ScrollView>
      </Animated.View>

      {/* Followers Modal */}
      <Modal
        visible={followersModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setFollowersModalVisible(true)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', justifyContent: 'flex-end' }}>
          <View
            style={{
              backgroundColor: '#fff',
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              padding: 24,
              minHeight: '70%',
            }}>
            <TouchableOpacity
              onPress={() => setFollowersModalVisible(true)}
              style={{ position: 'absolute', right: 18, top: 18, zIndex: 2 }}>
              <Feather name="x" size={28} color={GREEN} />
            </TouchableOpacity>
            <View style={{ alignItems: 'center', marginBottom: 18 }}>
              <View
                style={{
                  width: 48,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: '#E0E0E0',
                  marginBottom: 12,
                }}
              />
              <Text style={{ fontWeight: 'bold', fontSize: 22, color: BLACK }}>Followers</Text>
            </View>
            {/* Stats row in modal */}
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 18, fontFamily: FONT_FAMILY }}>
                  5.3 K
                </Text>
                <Text style={{ fontSize: 12, color: GRAY, fontFamily: FONT_FAMILY }}>
                  Followers
                </Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 18, fontFamily: FONT_FAMILY }}>
                  2.8 K
                </Text>
                <Text style={{ fontSize: 12, color: GRAY, fontFamily: FONT_FAMILY }}>
                  Following
                </Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 18, fontFamily: FONT_FAMILY }}>
                  143
                </Text>
                <Text style={{ fontSize: 12, color: GRAY, fontFamily: FONT_FAMILY }}>
                  Trip history
                </Text>
              </View>
            </View>
            {/* New followers */}
            <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 12, color: BLACK }}>
              New followers
            </Text>
            {mockFollowers.map((follower) => (
              <View
                key={follower.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 16,
                  backgroundColor: '#F6FBF9',
                  borderRadius: 16,
                  padding: 12,
                }}>
                <Image
                  source={{ uri: follower.avatar }}
                  style={{ width: 48, height: 48, borderRadius: 24, marginRight: 12 }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 15, color: BLACK }}>
                    {follower.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: GRAY }}>{follower.location}</Text>
                </View>
                <TouchableOpacity style={{ marginRight: 8 }} onPress={() => {}}>
                  <Feather name="trash-2" size={20} color={GREEN} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    backgroundColor: GREEN,
                    borderRadius: 8,
                    paddingVertical: 8,
                    paddingHorizontal: 18,
                  }}>
                  <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>Accept</Text>
                </TouchableOpacity>
              </View>
            ))}
            {/* Profile viewers */}
            <Text
              style={{
                fontWeight: 'bold',
                fontSize: 16,
                marginTop: 24,
                marginBottom: 12,
                color: BLACK,
              }}>
              Profile viewers
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              {mockProfileViewers.map((uri, idx) => (
                <Image
                  key={idx}
                  source={{ uri }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    borderWidth: 2,
                    borderColor: '#fff',
                    marginRight: -10,
                    zIndex: 3 - idx,
                  }}
                />
              ))}
              <Text style={{ marginLeft: 18, fontSize: 16, color: GRAY, fontWeight: '600' }}>
                21 profile views
              </Text>
            </View>
            <TouchableOpacity
              style={{
                backgroundColor: '#BFE7DB',
                borderRadius: 8,
                paddingVertical: 10,
                alignItems: 'center',
                marginBottom: 12,
              }}
              onPress={() => {
                router.replace('profile/FollowersPage');
              }}>
              <Text style={{ color: GREEN, fontWeight: '700', fontSize: 15 }}>
                See who&apos;s looking
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
