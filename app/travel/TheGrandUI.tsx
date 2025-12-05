import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  ImageBackground,
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// Type definitions
type DeviceType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type ResponsiveSizes = {
  padding: Record<DeviceType, number>;
  fontSize: Record<DeviceType, number>;
  headerHeight: Record<DeviceType, number>;
  buttonHeight: Record<DeviceType, number>;
  iconSize: Record<DeviceType, number>;
  activityIcon: Record<DeviceType, number>;
};

export default function TheGrandUI() {
  const router = useRouter();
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

  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>(
    'light-content'
  );
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState('2');

  const RESPONSIVE_SIZES: ResponsiveSizes = {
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

  const getDeviceType = (): DeviceType => {
    if (screenWidth < BREAKPOINTS.sm) return 'xs';
    if (screenWidth < BREAKPOINTS.md) return 'sm';
    if (screenWidth < BREAKPOINTS.lg) return 'md';
    if (screenWidth < BREAKPOINTS.xl) return 'lg';
    if (screenWidth < BREAKPOINTS.xxl) return 'xl';
    return 'xxl';
  };

  const deviceType = getDeviceType();

  const getResponsiveValue = (category: keyof ResponsiveSizes): number => {
    return RESPONSIVE_SIZES[category][deviceType];
  };

  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = getResponsiveValue('headerHeight');
  const SCROLL_THRESHOLD = 30;
  const responsivePadding = getResponsiveValue('padding');
  const iconSize = getResponsiveValue('iconSize');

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

  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      setStatusBarStyle(value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content');
    });
    return () => scrollY.removeListener(listener);
  }, [scrollY]);

  if (!fontsLoaded && !fontError) {
    return null; // Or a loading screen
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

  const handleBooking = () => {
    if (!checkInDate || !checkOutDate || !guests) {
      Alert.alert('Error', 'Please fill in all booking details');
      return;
    }
    Alert.alert(
      'Booking Confirmed',
      `Your booking for ${guests} guests from ${checkInDate} to ${checkOutDate} has been confirmed!`
    );
  };

  const keyFeatures = [
    { icon: 'bed', label: 'Deluxe King Room' },
    {
      icon: 'restaurant',
      label: 'Breakfast Included',
    },
    { icon: 'water', label: 'Outdoor Pool' },
    { icon: 'wifi', label: 'Free Wi-Fi' },
    {
      icon: 'car',
      label: 'Free Parking',
    },
    { icon: 'paw', label: 'Pet-Friendly' },
  ];

  const amenities = [
    { icon: 'wifi', label: 'Free WiFi' },
    { icon: 'car', label: 'Parking' },
    {
      icon: 'restaurant',
      label: 'Restaurant',
    },
    { icon: 'fitness', label: 'Gym' },
    { icon: 'water', label: 'Pool' },
    { icon: 'bed', label: 'Room Service' },
  ];

  const reviews = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      comment: 'Absolutely amazing stay! The service was exceptional and the rooms were spotless.',
      date: '2 days ago',
    },
    {
      name: 'Mike Chen',
      rating: 4,
      comment: 'Great location and friendly staff. The pool area was particularly nice.',
      date: '1 week ago',
    },
    {
      name: 'Emma Wilson',
      rating: 5,
      comment: 'Perfect for a weekend getaway. Will definitely be coming back!',
      date: '2 weeks ago',
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Ionicons
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={14}
        color="#FFD700"
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle={statusBarStyle} backgroundColor="transparent" translucent />

      <View className="absolute left-0 right-0 top-0 z-10" style={{ height: HEADER_HEIGHT }}>
        <Animated.View className="absolute inset-0" style={{ opacity: headerImageOpacity }}>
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
        <Animated.View
          className="absolute inset-0 rounded-b-[22px] bg-white"
          style={{ opacity: headerOverlayOpacity }}
        />
        <View
          className="flex-row items-center justify-between"
          style={{
            paddingHorizontal: responsivePadding,
            paddingTop: Platform.OS === 'ios' ? 44 + responsivePadding : responsivePadding + 20,
            height: HEADER_HEIGHT,
          }}>
          <TouchableOpacity className="p-3">
            <Ionicons
              name="menu"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>

          <Animated.Text
            className="text-2xl font-normal tracking-wide"
            style={{
              fontFamily: fontsLoaded ? 'Playwrite_US_Modern-Regular' : 'System',
              color: titleColor,
            }}>
            Bopplo
          </Animated.Text>

          <TouchableOpacity className="p-3" onPress={() => router.replace('common/NotiScreen')}>
            <Ionicons
              name="notifications-outline"
              size={iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.ScrollView
        className="flex-1 bg-white"
        style={{ marginTop: HEADER_HEIGHT - 20 }}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: responsivePadding,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        scrollEventThrottle={16}>
        {/* Hotel Image */}
        <View className="mb-10 mt-8 px-4">
          <View className="h-48 w-full overflow-hidden rounded-xl bg-gray-100">
            <ImageBackground
              source={require('../../assets/images/112518665 2.png')}
              className="h-full w-full justify-start"
              imageStyle={{
                resizeMode: 'cover',
                borderRadius: 12,
              }}
            />
          </View>
        </View>

        {/* Hotel Info */}
        <View className="mb-6 px-4">
          <Text
            className="mb-2 text-3xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            The Grand Majestic Hotel
          </Text>

          <View className="mb-2 flex-row items-center">
            <View className="mr-2 flex-row">{renderStars(5)}</View>
            <Text className="text-sm text-gray-600" style={{ fontFamily: 'Poppins-Regular' }}>
              4.8 (1,234 reviews)
            </Text>
            <Text className="text-sm text-gray-600" style={{ fontFamily: 'Poppins-Regular' }}>
              • 2.5 miles from city center
            </Text>
          </View>

          <Text
            className="mb-2 text-lg font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-Medium' }}>
            Starting at $250 per night
          </Text>

          <TouchableOpacity className="mb-5 self-start overflow-hidden rounded-md bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-2">
            <LinearGradient
              colors={['#f8f9fa', '#e9ecef', '#dee2e6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
              }}>
              <Text
                className="text-sm font-normal text-gray-800"
                style={{ fontFamily: 'Poppins-Regular' }}>
                View Price Breakdown
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Key Features */}
        <View className="mb-6 px-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            Key Features
          </Text>

          <View>
            {keyFeatures.map((feature, index) => (
              <View key={index} className="mb-2 flex-row items-center rounded-lg bg-sky-50 p-3">
                <View className="mr-3 h-8 w-8 items-center justify-center rounded-md bg-sky-100">
                  <Ionicons name={feature.icon as any} size={18} color="#0369a1" />
                </View>
                <Text
                  className="text-sm font-normal text-gray-800"
                  style={{ fontFamily: 'Poppins-Regular' }}>
                  {feature.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Amenities */}
        <View className="mb-6 px-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            Amenities
          </Text>

          <View className="flex-row flex-wrap justify-between">
            {amenities.map((amenity, index) => (
              <View key={index} className="mb-5 w-[48%] items-center">
                <View className="mb-2 h-12 w-12 items-center justify-center rounded-xl bg-sky-50">
                  <Ionicons name={amenity.icon as any} size={24} color="#0369a1" />
                </View>
                <Text
                  className="text-center text-xs font-normal text-gray-800"
                  style={{ fontFamily: 'Poppins-Regular' }}>
                  {amenity.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Booking Section */}
        <View className="mx-4 mb-6 rounded-xl bg-gray-50 p-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            Availability
          </Text>

          {/* Date inputs in two columns */}
          <View className="mb-4 flex-row justify-between">
            <View className="w-[48%]">
              <TextInput
                className="rounded-full border-2 border-emerald-500 bg-white px-4 py-4 text-sm text-gray-400"
                placeholder="1 guest"
                value={checkInDate}
                onChangeText={setCheckInDate}
                placeholderTextColor="#9ca3af"
                style={{ fontFamily: 'Poppins-Regular' }}
              />
            </View>
            <View className="w-[48%]">
              <TextInput
                className="rounded-full border-2 border-emerald-500 bg-white px-4 py-4 text-sm text-gray-400"
                placeholder="1 guest"
                value={checkOutDate}
                onChangeText={setCheckOutDate}
                placeholderTextColor="#9ca3af"
                style={{ fontFamily: 'Poppins-Regular' }}
              />
            </View>
          </View>

          {/* Guests input full width */}
          <View className="mb-6">
            <TextInput
              className="rounded-full border-2 border-emerald-500 bg-white px-4 py-4 text-sm text-gray-400"
              placeholder="1 guest"
              value={guests}
              onChangeText={setGuests}
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
              style={{ fontFamily: 'Poppins-Regular' }}
            />
          </View>

          <TouchableOpacity onPress={handleBooking} className="overflow-hidden rounded-full">
            <LinearGradient
              colors={['#059669', '#047857', '#065f46']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                padding: 18,
                alignItems: 'center',
              }}>
              <Text
                className="text-base font-medium text-white"
                style={{ fontFamily: 'Poppins-Regular' }}>
                Check Availability
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Reviews */}
        <View className="mb-6 px-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            Guest Reviews
          </Text>

          {/* Sophia Review */}
          <View className="mb-3 rounded-lg bg-white p-4 shadow-sm">
            <View className="mb-2 flex-row items-center">
              <View className="mr-3 h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                <Text className="text-base font-medium text-white">S</Text>
              </View>
              <Text
                className="text-base font-medium text-gray-800"
                style={{ fontFamily: 'Poppins-SemiBold' }}>
                Sophia
              </Text>
            </View>
            <View className="mb-2 flex-row">{renderStars(5)}</View>
            <Text
              className="text-sm font-normal leading-5 text-gray-600"
              style={{ fontFamily: 'Poppins-Regular' }}>
              Absolutely stunning hotel with impeccable service. The rooms were luxurious and the
              views were breathtaking. Highly recommend!
            </Text>
          </View>

          {/* Ethan Review */}
          <View className="mb-4 rounded-lg bg-white p-4 shadow-sm">
            <View className="mb-2 flex-row items-center">
              <View className="mr-3 h-9 w-9 items-center justify-center rounded-full bg-cyan-500">
                <Text className="text-base font-medium text-white">E</Text>
              </View>
              <Text
                className="text-base font-medium text-gray-800"
                style={{ fontFamily: 'Poppins-SemiBold' }}>
                Ethan
              </Text>
            </View>
            <View className="mb-2 flex-row">{renderStars(4)}</View>
            <Text
              className="text-sm font-normal leading-5 text-gray-600"
              style={{ fontFamily: 'Poppins-Regular' }}>
              Great location and friendly staff. The pool area was a highlight. Only minor issue was
              the noise from the nearby street at night.
            </Text>
          </View>

          <TouchableOpacity className="mt-2 overflow-hidden rounded-lg">
            <LinearGradient
              colors={['#059669', '#047857', '#065f46']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                alignItems: 'center',
                padding: 12,
              }}>
              <Text
                className="text-sm font-medium text-white"
                style={{ fontFamily: 'Poppins-Medium' }}>
                View All Reviews
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View className="mb-6 px-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            Location
          </Text>

          <View className="overflow-hidden rounded-lg bg-white shadow-sm">
            <ImageBackground
              source={require('../../assets/images/Paris, France 2.png')}
              className="h-52 w-full"
              imageStyle={{
                resizeMode: 'cover',
              }}
            />
            <View className="p-4">
              <Text
                className="text-sm font-normal leading-5 text-gray-600"
                style={{ fontFamily: 'Poppins-Regular' }}>
                2.5 miles from city center • 1.2 miles from Central Park • 3.8 miles from the
                airport
              </Text>
            </View>
          </View>
        </View>

        {/* More Info Section */}
        <View className="mb-6 px-4">
          <Text
            className="mb-4 text-xl font-medium text-gray-800"
            style={{ fontFamily: 'Poppins-SemiBold' }}>
            More Info
          </Text>

          <View className="bg-white p-4">
            <Text
              className="text-sm font-normal leading-6 text-gray-600"
              style={{ fontFamily: 'Poppins-Regular' }}>
              The Grand Majestic Hotel offers a luxurious stay with top-notch amenities and
              exceptional service. Choose from a variety of room types, including spacious king
              rooms, suites, and family rooms. Please note our check-in time is 3 PM and check-out
              is 11 AM. We welcome families and small pets with an additional fee. For more info,
              please contact our concierge at +1 (555) 123-4567.
            </Text>
          </View>
        </View>

        {/* Footer Image with Overlay Buttons */}
        <View className="mb-8 px-4">
          <View className="h-52 w-full overflow-hidden">
            <ImageBackground
              source={require('../../assets/images/eb1c3561-a558-4895-8466-bdc0d6f33983_removalai_preview 1.png')}
              className="h-full w-full justify-end"
              imageStyle={{
                resizeMode: 'contain',
              }}>
              {/* Action Buttons Overlay */}
              <View className="flex-row justify-between px-4 pb-5">
                <TouchableOpacity className="mr-2 flex-1 overflow-hidden rounded-lg border-2 border-emerald-600">
                  <View className="items-center bg-white p-4">
                    <Text
                      className="text-base font-medium text-emerald-600"
                      style={{ fontFamily: 'Poppins-Medium' }}>
                      Add to Trip Plan
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleBooking}
                  className="ml-2 flex-1 overflow-hidden rounded-lg shadow-lg">
                  <LinearGradient
                    colors={['#059669', '#047857', '#065f46']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      padding: 16,
                      alignItems: 'center',
                    }}>
                    <Text
                      className="text-base font-medium text-white"
                      style={{ fontFamily: 'Poppins-Medium' }}>
                      Book Now
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
