import React, { useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { useFonts } from 'expo-font';

const { width } = Dimensions.get('window');
const GREEN = '#008262';
const DARK_GREEN = '#003325';
const LIGHT_GRAY = '#003325';
const GRAY = '#222';
const BLACK = '#222';
const CARD_RADIUS = 32;
const FONT_FAMILY = 'Poppins-Regular';
const FONT_FAMILY_SEMI_BOLD = 'Poppins-SemiBold';

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute',
    top: 24,
    left: 16,
  },
  profileImageWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#fff',
  },
  card: {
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
  dragHandle: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 10,
  },
  dragBar: {
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  statBlock: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: 18,
    fontFamily: FONT_FAMILY,
  },
  statLabel: {
    fontSize: 12,
    color: GRAY,
    fontFamily: FONT_FAMILY,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 2,
  },
  aboutSection: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
});

interface ProfileScreenProps {
  userId?: string;
}

interface UserData {
  name: string;
  email: string;
  profileImage: string;
}

export default function PublicProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Info');
  const [showFollowersUI, setShowFollowersUI] = useState(false);
  const [showFollowingUI, setShowFollowingUI] = useState(false);
  const [showTripUI, setShowTripUI] = useState(false);

  // Initialize shared values at component level (not conditionally)
  const scrollY = useSharedValue(0);

  // Load fonts
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('../../assets/fonts/Poppins/Poppins-SemiBold.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  // Animated styles - always called at component level
  const headerHeight = useAnimatedStyle(() => {
    const clampedScrollY = Math.max(0, Math.min(scrollY.value, 50));
    const progress = clampedScrollY / 50;
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const height = 400 - (easedProgress * 80);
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
    const easedProgress = 1 - Math.pow(1 - progress, 2);
    const opacity = 1 - (easedProgress * 0.1);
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
    const easedProgress = 1 - Math.pow(1 - progress, 2.5);
    const translateY = -(easedProgress * 15);
    const scale = 1 - (easedProgress * 0.05);
    return {
      transform: [{
        translateY: withSpring(Math.max(-15, translateY), {
          damping: 15,
          stiffness: 150,
        }),
      }, {
        scale: withTiming(Math.max(0.95, scale), {
          duration: 150,
          easing: Easing.out(Easing.back(1.2)),
        }),
      }],
    };
  });

  const animatedCardStyle = useAnimatedStyle(() => ({
    // No transform needed for scroll-only animation
  }));

  // Mock data
  const mockFollowers = [{
    id: 1,
    name: 'Emily Tanaka',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/79.jpg',
  }, {
    id: 2,
    name: 'Lara gemini',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/80.jpg',
  }, {
    id: 3,
    name: 'Lehana Hesigi',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/81.jpg',
  }];

  const mockProfileViewers = [
    'https://randomuser.me/api/portraits/women/82.jpg',
    'https://randomuser.me/api/portraits/women/83.jpg',
    'https://randomuser.me/api/portraits/women/84.jpg'
  ];

  const mockFollowing = [{
    id: 1,
    name: 'Emily Tanaka',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/79.jpg',
  }, {
    id: 2,
    name: 'Lara gemini',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/80.jpg',
  }, {
    id: 3,
    name: 'Lehana Hesigi',
    location: 'Sydney, Australia',
    avatar: 'https://randomuser.me/api/portraits/women/81.jpg',
  }];

  const mockTrips = [{
    id: 1,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  }, {
    id: 2,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  }, {
    id: 3,
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
  }, {
    id: 4,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  }, {
    id: 5,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
  }];

  const mockMemory = {
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80',
    title: 'Paris, France',
    date: '12 Aug 2024',
    description: 'The City of Light offers iconic landmarks, romantic streets, rich history, and world-class cuisine – a timeless travel experience.',
  };

  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  // Handle navigation
  const handleGoBack = () => {
    router.back();
  };

  const handleGoHome = () => {
    router.push('/home/HomePage');
  };

  // Show loading while fonts are loading
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
      <View style={{ flex: 1, backgroundColor: LIGHT_GRAY }}>
        {/* Header with gradient overlay */}
        <Animated.View style={[{
          borderBottomLeftRadius: CARD_RADIUS,
          borderBottomRightRadius: CARD_RADIUS,
          overflow: 'hidden',
          position: 'relative',
        }, headerHeight, headerOpacity]}>
          <Image
              source={{ uri: 'https://randomuser.me/api/portraits/women/79.jpg' }}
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
              onPress={handleGoBack}
          >
            <Ionicons name="arrow-back" size={22} color={BLACK} />
          </TouchableOpacity>

          {/* Follow button */}
          <TouchableOpacity
              style={{
                position: 'absolute',
                top: 23,
                right: 16,
                backgroundColor: GREEN,
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                zIndex: 2,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 4,
                elevation: 3,
              }}
              onPress={() => Alert.alert('Follow button pressed')}
          >
            <Text style={{
              color: '#fff',
              fontWeight: '600',
              fontSize: 14,
              fontFamily: 'Poppins-Medium'
            }}>
              Follow
            </Text>
          </TouchableOpacity>

          <Animated.View style={[styles.profileImageWrapper, profileNameStyle]}>
            <Text style={{
              fontSize: 28,
              color: '#fff',
              fontFamily: FONT_FAMILY_SEMI_BOLD,
              letterSpacing: 0.2,
              marginTop: 60,
            }}>
              Emily Tanaka
            </Text>
            <Text style={{
              fontSize: 15,
              color: '#fff',
              opacity: 0.8,
              fontFamily: FONT_FAMILY,
              marginTop: 2
            }}>
              Sydney, Australia
            </Text>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 16,
              gap: 10
            }}>
              <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: GREEN,
                    borderRadius: 20,
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    marginRight: 8,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.08,
                    shadowRadius: 2,
                    elevation: 1,
                  }}
                  onPress={() => Alert.alert('Say, Hi pressed')}
              >
                <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" />
                <Text style={{
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: 15,
                  marginLeft: 6,
                  fontFamily: FONT_FAMILY
                }}>
                  Say, Hi
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                  style={{
                    backgroundColor: '#E6F6F2',
                    borderRadius: 20,
                    padding: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => Alert.alert('User icon pressed')}
              >
                <Feather name="user-plus" size={19} color={GREEN} />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>

        {/* Card with content */}
        <Animated.View style={[{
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
        }, animatedCardStyle]}>
          {/* Simple drag indicator */}
          <View style={{ alignItems: 'center', marginTop: 8, marginBottom: 10 }}>
            <View style={{ width: 48, height: 5, borderRadius: 3, backgroundColor: '#E0E0E0' }} />
          </View>

          <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 32 }}
              onScroll={(event) => {
                scrollY.value = event.nativeEvent.contentOffset.y;
              }}
              scrollEventThrottle={64}
          >
            {/* Stats with vertical dividers (interactive) */}
            <View style={{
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
                  }}
              >
                <Text style={{
                  fontSize: 18,
                  fontFamily: FONT_FAMILY_SEMI_BOLD,
                  color: showFollowersUI ? GREEN : GRAY
                }}>
                  5.3K
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: showFollowersUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showFollowersUI ? 'bold' : 'normal',
                }}>
                  Followers
                </Text>
              </TouchableOpacity>

              <View style={{ width: 1, height: 32, backgroundColor: '#E0E0E0', marginHorizontal: 2 }} />

              <TouchableOpacity
                  style={{ alignItems: 'center', flex: 1 }}
                  onPress={() => {
                    setShowFollowingUI(true);
                    setShowFollowersUI(false);
                    setShowTripUI(false);
                  }}
              >
                <Text style={{
                  fontSize: 18,
                  fontFamily: FONT_FAMILY_SEMI_BOLD,
                  color: showFollowingUI ? GREEN : GRAY
                }}>
                  2.8K
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: showFollowingUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showFollowingUI ? 'bold' : 'normal',
                }}>
                  Following
                </Text>
              </TouchableOpacity>

              <View style={{ width: 1, height: 32, backgroundColor: '#E0E0E0', marginHorizontal: 2 }} />

              <TouchableOpacity
                  style={{ alignItems: 'center', flex: 1 }}
                  onPress={() => {
                    setShowTripUI(true);
                    setShowFollowersUI(false);
                    setShowFollowingUI(false);
                  }}
              >
                <Text style={{
                  fontSize: 18,
                  fontFamily: FONT_FAMILY_SEMI_BOLD,
                  color: showTripUI ? GREEN : GRAY
                }}>
                  143
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: showTripUI ? GREEN : GRAY,
                  fontFamily: FONT_FAMILY,
                  fontWeight: showTripUI ? 'bold' : 'normal',
                }}>
                  Trip history
                </Text>
              </TouchableOpacity>
            </View>

            {/* UI switch logic */}
            {showFollowersUI ? (
                <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
                  {/* Back arrow */}
                  <TouchableOpacity
                      onPress={() => router.back()}
                      style={{ marginBottom: 20, flexDirection: 'row', alignItems: 'center' }}
                  >
                    <Ionicons name="arrow-back" size={24} color={GREEN} />
                    <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                      Back
                    </Text>
                  </TouchableOpacity>

                  {/* Section Title */}
                  <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 18, color: BLACK }}>
                    Followers
                  </Text>

                  {/* List */}
                  {mockFollowers.map((follower) => (
                      <View key={follower.id} style={{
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
                          <Text style={{ fontSize: 12, color: GRAY }}>
                            {follower.location}
                          </Text>
                        </View>
                        <TouchableOpacity
                            style={{
                              backgroundColor: GREEN,
                              borderRadius: 8,
                              paddingVertical: 8,
                              paddingHorizontal: 18
                            }}
                            onPress={() => Alert.alert('Follow back pressed')}
                        >
                          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>
                            Follow
                          </Text>
                        </TouchableOpacity>
                      </View>
                  ))}
                </View>
            ) : showFollowingUI ? (
                <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
                  {/* Back arrow */}
                  <TouchableOpacity
                      onPress={() => setShowFollowingUI(false)}
                      style={{ marginBottom: 20, flexDirection: 'row', alignItems: 'center' }}
                  >
                    <Ionicons name="arrow-back" size={24} color={GREEN} />
                    <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                      Back
                    </Text>
                  </TouchableOpacity>

                  {/* Section Title */}
                  <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 18, color: BLACK }}>
                    Following
                  </Text>

                  {/* List */}
                  {mockFollowing.map((user) => (
                      <View key={user.id} style={{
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
                          <Text style={{ fontSize: 12, color: GRAY }}>
                            {user.location}
                          </Text>
                        </View>
                        <TouchableOpacity
                            style={{
                              backgroundColor: GREEN,
                              borderRadius: 8,
                              paddingVertical: 8,
                              paddingHorizontal: 18,
                              marginRight: 8,
                            }}
                            onPress={() => Alert.alert('Message pressed')}
                        >
                          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>
                            Message
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{ padding: 8 }}
                            onPress={() => Alert.alert('More options pressed')}
                        >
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
                      style={{ marginBottom: 16, flexDirection: 'row', alignItems: 'center' }}
                  >
                    <Ionicons name="arrow-back" size={24} color={GREEN} />
                    <Text style={{ color: GREEN, fontWeight: '600', fontSize: 16, marginLeft: 6 }}>
                      Back
                    </Text>
                  </TouchableOpacity>

                  {/* Trip History Title */}
                  <Text style={{
                    fontWeight: 'bold',
                    fontSize: 18,
                    marginBottom: 16,
                    color: BLACK,
                    alignSelf: 'center'
                  }}>
                    Trip History
                  </Text>

                  {/* Search bar */}
                  <View style={{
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
                    <TouchableOpacity style={{
                      backgroundColor: GREEN,
                      borderRadius: 18,
                      paddingHorizontal: 18,
                      paddingVertical: 8,
                      marginLeft: 8,
                    }}>
                      <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>
                        Search
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* Horizontal scroll of trip images */}
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 18 }}>
                    {mockTrips.map(trip => (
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
                  <View style={{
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
                          borderTopRightRadius: 16
                        }}
                    />
                    <View style={{ padding: 12 }}>
                      <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 15, color: BLACK }}>
                          {mockMemory.title}
                        </Text>
                        <Feather name="bookmark" size={20} color={GREEN} />
                      </View>
                      <Text style={{ fontSize: 12, color: GRAY, marginBottom: 4 }}>
                        {mockMemory.date}
                      </Text>
                      <Text style={{ fontSize: 13, color: GRAY }}>
                        {mockMemory.description}
                      </Text>
                    </View>
                  </View>
                </View>
            ) : (
                <>
                  {/* Tabs */}
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    borderBottomWidth: 1,
                    borderBottomColor: '#E0E0E0',
                    marginHorizontal: 16,
                    marginTop: 8,
                  }}>
                    <TouchableOpacity
                        style={[{
                          flex: 1,
                          alignItems: 'center',
                          paddingBottom: 10,
                        }, activeTab === 'Info' && { backgroundColor: '#E6F6F2', borderRadius: 12 }]}
                        onPress={() => setActiveTab('Info')}
                    >
                      <Text style={[{
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      }, activeTab === 'Info' && { color: GREEN, fontWeight: '700' }]}>
                        Info
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[{
                          flex: 1,
                          alignItems: 'center',
                          paddingBottom: 10,
                        }, activeTab === 'Post' && { backgroundColor: '#E6F6F2', borderRadius: 12 }]}
                        onPress={() => setActiveTab('Post')}
                    >
                      <Text style={[{
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      }, activeTab === 'Post' && { color: GREEN, fontWeight: '700' }]}>
                        Post
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[{
                          flex: 1,
                          alignItems: 'center',
                          paddingBottom: 10,
                        }, activeTab === 'Gallery' && { backgroundColor: '#E6F6F2', borderRadius: 12 }]}
                        onPress={() => setActiveTab('Gallery')}
                    >
                      <Text style={[{
                        fontWeight: '600',
                        fontSize: 16,
                        fontFamily: FONT_FAMILY,
                        color: GRAY,
                      }, activeTab === 'Gallery' && { color: GREEN, fontWeight: '700' }]}>
                        Gallery
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* Tab Content */}
                  <View style={{ paddingHorizontal: 24, marginTop: 20 }}>
                    {activeTab === 'Info' && (
                        <View>
                          <Text style={{
                            fontSize: 16,
                            fontFamily: FONT_FAMILY_SEMI_BOLD,
                            color: BLACK,
                            marginBottom: 8,
                          }}>
                            About Emily
                          </Text>
                          <Text style={{
                            fontSize: 14,
                            fontFamily: FONT_FAMILY,
                            color: GRAY,
                            lineHeight: 20,
                            marginBottom: 16,
                          }}>
                            Travel enthusiast exploring the world one destination at a time.
                            Love capturing moments and sharing experiences with fellow wanderers.
                          </Text>

                          <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginBottom: 12,
                          }}>
                            <Ionicons name="location-outline" size={20} color={GREEN} />
                            <Text style={{
                              fontSize: 14,
                              fontFamily: FONT_FAMILY,
                              color: GRAY,
                              marginLeft: 8,
                            }}>
                              Sydney, Australia
                            </Text>
                          </View>

                          <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginBottom: 12,
                          }}>
                            <Ionicons name="calendar-outline" size={20} color={GREEN} />
                            <Text style={{
                              fontSize: 14,
                              fontFamily: FONT_FAMILY,
                              color: GRAY,
                              marginLeft: 8,
                            }}>
                              Joined August 2023
                            </Text>
                          </View>

                          <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginBottom: 20,
                          }}>
                            <Ionicons name="star-outline" size={20} color={GREEN} />
                            <Text style={{
                              fontSize: 14,
                              fontFamily: FONT_FAMILY,
                              color: GRAY,
                              marginLeft: 8,
                            }}>
                              4.8 Rating (127 reviews)
                            </Text>
                          </View>

                          {/* Profile Viewers */}
                          <Text style={{
                            fontSize: 16,
                            fontFamily: FONT_FAMILY_SEMI_BOLD,
                            color: BLACK,
                            marginBottom: 12,
                          }}>
                            Recent Profile Viewers
                          </Text>
                          <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}>
                            {mockProfileViewers.map((viewer, index) => (
                                <Image
                                    key={index}
                                    source={{ uri: viewer }}
                                    style={{
                                      width: 40,
                                      height: 40,
                                      borderRadius: 20,
                                      marginRight: -8,
                                      borderWidth: 2,
                                      borderColor: '#fff',
                                    }}
                                />
                            ))}
                            <TouchableOpacity onPress={()=>router.replace('profile/FollowersPage')}>
                            <Text style={{
                              fontSize: 14,
                              fontFamily: FONT_FAMILY,
                              color: GRAY,
                              marginLeft: 16,
                            }}>
                              +15 others
                            </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                    )}

                    {activeTab === 'Post' && (
                        <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                          <MaterialIcons name="post-add" size={64} color="#E0E0E0" />
                          <Text style={{
                            fontSize: 16,
                            fontFamily: FONT_FAMILY,
                            color: GRAY,
                            marginTop: 16,
                          }}>
                            No posts yet
                          </Text>
                        </View>
                    )}

                    {activeTab === 'Gallery' && (
                        <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                          <MaterialIcons name="photo-library" size={64} color="#E0E0E0" />
                          <Text style={{
                            fontSize: 16,
                            fontFamily: FONT_FAMILY,
                            color: GRAY,
                            marginTop: 16,
                          }}>
                            No photos yet
                          </Text>
                        </View>
                    )}
                  </View>
                </>
            )}
          </ScrollView>
        </Animated.View>
      </View>
  );
}