import React, {useEffect, useState} from 'react';
import { View, Text, Image, ImageBackground, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useNavigation, useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker } from 'react-native-maps';
import {useFonts} from "expo-font";

export default function TravelRouteScreen() {
  const scrollY = useSharedValue(0);
  const router = useRouter();

  // Add state for selected tab
  const [selectedTab, setSelectedTab] = useState<string | null>(null);

  const headerHeight = useAnimatedStyle(() => ({
    height: scrollY.value > 100 ? 80 : 160 - (scrollY.value * 0.8),
  }));

  const headerOpacity = useAnimatedStyle(() => ({
    opacity: scrollY.value > 50 ? 0.8 : 1 - (scrollY.value * 0.004),
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: scrollY.value > 100 ? -20 : -(scrollY.value * 0.2) },
      { scale: scrollY.value > 100 ? 0.8 : 1 - (scrollY.value * 0.002) }
    ],
  }));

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
      <View className="flex-1 bg-white">
        {/* Header Image with Logo and Icons */}
        <Animated.View className="relative" style={[{ borderBottomLeftRadius: 24, borderBottomRightRadius: 24, overflow: 'hidden' }, headerHeight, headerOpacity]}>
          <ImageBackground
              source={require('../../assets/images/trimg.png')}
              className="w-full h-full overflow-hidden rounded-b-3xl"
              resizeMode="cover"
          >
            <View className="absolute top-0 left-0 right-0 px-4 pt-6">
              <View className="flex-row items-start justify-between">
                <TouchableOpacity className="items-center justify-center w-10 h-10 bg-black rounded-full bg-opacity-20">
                  <Text className="text-xl text-white">≡</Text>
                </TouchableOpacity>
                <Animated.Image
                    source={require('../../assets/images/Bopplo.png')}
                    className="w-20 h-8"
                    resizeMode="contain"
                    style={[logoStyle, { marginTop: 20 }]}
                />
                <TouchableOpacity className="items-center justify-center w-10 h-10 bg-black rounded-full bg-opacity-20" onPress={() => router.replace('common/NotiScreen')}>
                  <Text className="text-xl text-white">🔔</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </Animated.View>

        {/* Main Scrollable Content */}
        <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingBottom: 32 }}
            onScroll={(event) => {
              scrollY.value = event.nativeEvent.contentOffset.y;
            }}
            scrollEventThrottle={16}
        >
          {/* Title */}
          <View className="items-center mt-3 mb-1">
            <Text className="text-2xl text-center" style={{fontFamily:'Poppins-SemiBold'}}>Let&apos;s choose a{`\n`}travel route</Text>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center mx-5 my-1 border border-[#1FAF8B] rounded-full px-3 py-2">
            <Text className="mr-2 text-lg text-gray-400">🔍</Text>
            <TextInput
                className="flex-1 text-base"
                placeholder="Search here"
                placeholderTextColor="#888"
            />
            <TouchableOpacity className="bg-[#D2F4EA] px-4 py-1 rounded-full ml-2">
              <Text className="text-[#1FAF8B] font-semibold">Search</Text>
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row px-5 mt-8 mb-8">
            {['Trip Info', 'Itinerary', 'Accommodation', 'Transportation' , 'Budget' , 'Map Integration'].map(tab => (
                <TouchableOpacity
                    key={tab}
                    className={`mr-8 pb-2 ${selectedTab === tab ? 'border-b-2 border-[#1FAF8B]' : ''}`}
                    onPress={() => {
                      if (selectedTab === tab) {
                        setSelectedTab(null); // Reset to home view
                      } else {
                        setSelectedTab(tab);
                      }
                    }}
                >
                  <Text className={`text-base font-medium ${selectedTab === tab ? 'text-[#1FAF8B]' : 'text-gray-700'}`}>{tab}</Text>
                </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Trip Info Form - only show if Trip Info tab is selected */}
          {selectedTab === 'Trip Info' && (
              <>
                <View className="mx-4 mb-6">
                  {/* Travel Dates */}
                  <Text className="mb-2 text-sm font-medium">Travel Dates</Text>
                  <View className="flex-row gap-3 mb-3">
                    <View className="justify-center flex-1 px-3 py-3 border border-gray-300 rounded-lg">
                      <Text className="text-gray-400">Start date</Text>
                    </View>
                    <View className="justify-center flex-1 px-3 py-3 border border-gray-300 rounded-lg">
                      <Text className="text-gray-400">End date</Text>
                    </View>
                  </View>
                  {/* Destination */}
                  <Text className="mb-2 text-sm font-medium">Destination</Text>
                  <View className="mb-3">
                    <View className="px-3 py-3 border border-gray-300 rounded-lg">
                      <Text className="text-gray-400">Add your destination</Text>
                    </View>
                  </View>
                  {/* Trip type */}
                  <Text className="mb-2 text-sm font-medium">Trip type</Text>
                  <View className="mb-3">
                    <View className="px-3 py-3 border border-gray-300 rounded-lg">
                      <Text className="text-gray-400">Eg : Luxury, Adventure, Family, Business</Text>
                    </View>
                  </View>
                  {/* Trip Visibility */}
                  <Text className="mb-2 text-sm font-medium">Trip Visibility</Text>
                  <View className="mb-6">
                    <View className="px-3 py-3 border border-gray-300 rounded-lg">
                      <Text className="text-gray-400">Eg : Private / Public</Text>
                    </View>
                  </View>
                  {/* Buttons */}
                  <View className="flex-row gap-4">
                    <TouchableOpacity className="flex-1 bg-[#E6F0ED] py-3 rounded-xl items-center justify-center">
                      <Text className="text-[#1FAF8B] text-base font-semibold">Skip</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-[#1FAF8B] py-3 rounded-xl items-center justify-center">
                      <Text className="text-base font-semibold text-white">Next</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                {/* Footer Image - always show */}
                <View className="mx-4 mb-6">
                  <Image
                      source={require('../../assets/images/footerimg.png')}
                      style={{ width: '100%', height: 200, opacity: 0.4 }}
                      className="rounded-xl"
                      resizeMode="cover"
                  />
                </View>
              </>
          )}

          {/* Itinerary Form - only show if Itinerary tab is selected, hide all other sections */}
          {selectedTab === 'Itinerary' && (
              <>
                <View style={styles.itineraryContainer}>
                  {/* Days */}
                  <Text style={styles.sectionTitle}>Days</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daysScrollView}>
                    <View style={styles.daysContainer}>
                      {[...Array(6)].map((_, i) => (
                          <TouchableOpacity
                              key={i}
                              style={styles.dayButton}
                              onPress={() => { /* handle day select */ }}
                          >
                            <Text style={styles.dayButtonText}>{String(i + 1).padStart(2, '0')}</Text>
                          </TouchableOpacity>
                      ))}
                      <TouchableOpacity style={styles.addDayButton}>
                        <Text style={styles.addDayButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </ScrollView>

                  {/* From/To */}
                  <View style={styles.fromToContainer}>
                    <View style={styles.fromToRow}>
                      {/* Left column: From/To labels */}
                      <View style={styles.fromToLabels}>
                        <Text style={styles.fromToLabel}>From</Text>
                        <Text style={styles.fromToLabel}>To</Text>
                      </View>

                      {/* Dashed line and swap icon */}
                      <View style={styles.fromToContent}>
                        {/* Dashed line */}
                        <View style={styles.dashedLine} />
                        {/* Swap icon */}
                        <TouchableOpacity
                            style={styles.swapButton}
                            onPress={() => { /* handle swap */ }}
                        >
                          <Text style={styles.swapButtonText}>⇅</Text>
                        </TouchableOpacity>
                      </View>

                      {/* Right column: Country names */}
                      <View style={styles.fromToCountries}>
                        <Text style={styles.fromToCountry}>Australia</Text>
                        <Text style={styles.fromToCountry}>Sri Lanka</Text>
                      </View>
                    </View>
                  </View>

                  {/* Traveler's */}
                  <Text style={styles.sectionTitle}>Traveler&apos;s</Text>
                  <View style={styles.travelersContainer}>
                    <TouchableOpacity style={styles.travelerButton}>
                      <Text style={styles.travelerButtonText}>Adult +</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.travelerButton}>
                      <Text style={styles.travelerButtonText}>Child +</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Buttons */}
                  <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.skipButton}>
                      <Text style={styles.skipButtonText}>Skip</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.nextButton}>
                      <Text style={styles.nextButtonText}>Next</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Footer Image - always show */}
                <View style={styles.footerImageContainer}>
                  <Image
                      source={require('../../assets/images/footerimg.png')}
                      style={styles.footerImage}
                      resizeMode="cover"
                  />
                </View>
              </>
          )}

          {/* Accommodation UI - only show if Accommodation tab is selected */}
          {selectedTab === 'Accommodation' && (
              <>

                {/* Airbnb/Hotels Icons */}
                <View className="flex-row justify-center gap-12 mt-0 mb-4">
                  <TouchableOpacity className="items-center">
                    <Image source={require('../../assets/images/airbnb 2.png')} style={{ width: 36, height: 36 }} />
                    <Text className="mt-2 text-xs">Search Airbnb</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="items-center">
                    <Image source={require('../../assets/images/bed 3.png')} style={{ width: 36, height: 36 }} />
                    <Text className="mt-2 text-xs">Search Hotels</Text>
                  </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View className="flex-row items-center mx-5 my-1 border border-[#1FAF8B] rounded-full px-3 py-2">
                  <Text className="mr-2 text-lg text-gray-400">🔍</Text>
                  <TextInput
                      className="flex-1 text-base"
                      placeholder="Search here"
                      placeholderTextColor="#888"
                  />
                  <TouchableOpacity className="bg-[#D2F4EA] px-4 py-1 rounded-full ml-2">
                    <Text className="text-[#1FAF8B] font-semibold">Search</Text>
                  </TouchableOpacity>
                </View>

                {/* Search Bar for Guests & Rooms */}
                <View className="mx-5 mt-2 mb-1">
                  <Text className="mb-2 text-base font-semibold">Guests & Rooms</Text>
                  <View className="border border-[#1FAF8B] rounded-lg px-3 py-3">
                    <TextInput
                        className="text-base"
                        placeholder=""
                        placeholderTextColor="#888"
                    />
                  </View>
                </View>

                {/* Find the perfect place to stay title */}
                <View className="mx-5 mt-4 mb-2">
                  <Text className="text-base font-semibold">Find the perfect place to stay</Text>
                </View>

                {/* Filter Buttons */}
                <View className="flex-row gap-3 mx-5 mb-2">
                  <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full">
                    <Text className="text-[#1FAF8B] font-semibold">Price</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full">
                    <Text className="text-[#1FAF8B] font-semibold">Rating</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full">
                    <Text className="text-[#1FAF8B] font-semibold">Distance</Text>
                  </TouchableOpacity>
                </View>

                {/* Hotel Cards */}
                <View className="mx-5 mt-2 mb-2">
                  {/* Hotel 1 */}
                  <View className="flex-row items-center p-3 mb-4 bg-white shadow rounded-xl">
                    <View className="flex-1">
                      <Text className="mb-1 text-xs text-gray-500">4.5 · 1200 reviews</Text>
                      <Text className="text-base font-bold">The Grand Hotel</Text>
                      <Text className="mb-2 text-xs text-gray-500">$250/night · 1.5 mi from center</Text>
                      <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full w-36 mt-1 flex-row items-center justify-center">
                        <Text className="text-[#1FAF8B] font-semibold text-sm">View Details</Text>
                        <Text className="text-[#1FAF8B] text-lg ml-2">→</Text>
                      </TouchableOpacity>
                    </View>
                    <Image source={require('../../assets/images/footerimg2.png')} style={{ width: 80, height: 80, borderRadius: 12, marginLeft: 8 }} />
                  </View>
                  {/* Hotel 2 */}
                  <View className="flex-row items-center p-3 mb-4 bg-white shadow rounded-xl">
                    <View className="flex-1">
                      <Text className="mb-1 text-xs text-gray-500">4.2 · 850 reviews</Text>
                      <Text className="text-base font-bold">City Center Suites</Text>
                      <Text className="mb-2 text-xs text-gray-500">$180/night · 0.5 mi from center</Text>
                      <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full w-36 mt-1 flex-row items-center justify-center">
                        <Text className="text-[#1FAF8B] font-semibold text-sm">View Details</Text>
                        <Text className="text-[#1FAF8B] text-lg ml-2">→</Text>
                      </TouchableOpacity>
                    </View>
                    <Image source={require('../../assets/images/destination1.png')} style={{ width: 80, height: 80, borderRadius: 12, marginLeft: 8 }} />
                  </View>
                  {/* Hotel 3 */}
                  <View className="flex-row items-center p-3 mb-4 bg-white shadow rounded-xl">
                    <View className="flex-1">
                      <Text className="mb-1 text-xs text-gray-500">4.8 · 1500 reviews</Text>
                      <Text className="text-base font-bold">Luxury Bay Resort</Text>
                      <Text className="mb-2 text-xs text-gray-500">$350/night · 3 mi from center</Text>
                      <TouchableOpacity className="bg-[#D2F4EA] px-4 py-2 rounded-full w-36 mt-1 flex-row items-center justify-center">
                        <Text className="text-[#1FAF8B] font-semibold text-sm">View Details</Text>
                        <Text className="text-[#1FAF8B] text-lg ml-2">→</Text>
                      </TouchableOpacity>
                    </View>
                    <Image source={require('../../assets/images/destination2.png')} style={{ width: 80, height: 80, borderRadius: 12, marginLeft: 8 }} />
                  </View>
                </View>

                {/* Footer Buttons */}
                <View className="flex-row justify-between gap-4 mx-5 mt-6 mb-4">
                  <TouchableOpacity className="flex-1 bg-[#E6F0ED] py-3 rounded-xl items-center justify-center">
                    <Text className="text-[#1FAF8B] text-base font-semibold">Map</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="flex-1 bg-[#1FAF8B] py-3 rounded-xl items-center justify-center">
                    <Text className="text-base font-semibold text-white">Select Hotel</Text>
                  </TouchableOpacity>
                </View>

                {/* Footer Image - only for Accommodation tab */}
                <View className="mx-5 mb-6">
                  <Image
                      source={require('../../assets/images/footerimg.png')}
                      style={{ width: '100%', height: 120, opacity: 0.4 }}
                      className="rounded-xl"
                      resizeMode="cover"
                  />
                </View>
              </>
          )}

          {/* Transportation UI - only show if Transportation tab is selected */}
          {selectedTab === 'Transportation' && (
              <>

                {/* Transportation Modes */}
                <View className="flex-row justify-center gap-4 mb-6">
                  {[
                    require('../../assets/images/car.png'),
                    require('../../assets/images/plane.png'),
                    require('../../assets/images/bicycle.png'),
                    require('../../assets/images/bus.png'),
                    require('../../assets/images/rickshaw.png'),
                  ].map((icon, idx) => (
                      <View key={idx} style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 14, width: 52, height: 52, alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={icon} style={{ width: 28, height: 28, tintColor: '#222' }} />
                      </View>
                  ))}
                </View>

                {/* Options Title */}
                <View className="mx-5 mb-2">
                  <Text className="text-lg font-bold">Options</Text>
                </View>

                {/* Options List */}
                <View className="gap-4 mx-5 mb-4">
                  {/* Option 1: Flight */}
                  <View className="flex-row items-center mb-2">
                    <View style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 10, marginRight: 12 }}>
                      <Image source={require('../../assets/images/flight.png')} style={{ width: 22, height: 22, tintColor: '#222' }} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold">Flight</Text>
                      <Text className="text-xs text-gray-500">Provider A</Text>
                    </View>
                    <TouchableOpacity style={{ borderRadius: 9999, overflow: 'hidden' }}>
                      <View style={{ backgroundColor: '#D2F4EA', borderRadius: 9999, paddingHorizontal: 22, paddingVertical: 8 }}>
                        <Text style={{ color: '#222', fontWeight: 'bold', fontSize: 15 }}>Select</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  {/* Option 2: Train */}
                  <View className="flex-row items-center mb-2">
                    <View style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 10, marginRight: 12 }}>
                      <Image source={require('../../assets/images/train.png')} style={{ width: 22, height: 22, tintColor: '#222' }} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold">Train</Text>
                      <Text className="text-xs text-gray-500">Provider B</Text>
                    </View>
                    <TouchableOpacity style={{ borderRadius: 9999, overflow: 'hidden' }}>
                      <View style={{ backgroundColor: '#D2F4EA', borderRadius: 9999, paddingHorizontal: 22, paddingVertical: 8 }}>
                        <Text style={{ color: '#222', fontWeight: 'bold', fontSize: 15 }}>Select</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  {/* Option 3: Bus */}
                  <View className="flex-row items-center mb-2">
                    <View style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 10, marginRight: 12 }}>
                      <Image source={require('../../assets/images/bus1.png')} style={{ width: 22, height: 22, tintColor: '#222' }} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold">Bus</Text>
                      <Text className="text-xs text-gray-500">Provider C</Text>
                    </View>
                    <TouchableOpacity style={{ borderRadius: 9999, overflow: 'hidden' }}>
                      <View style={{ backgroundColor: '#D2F4EA', borderRadius: 9999, paddingHorizontal: 22, paddingVertical: 8 }}>
                        <Text style={{ color: '#222', fontWeight: 'bold', fontSize: 15 }}>Select</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  {/* Option 4: Car Rental */}
                  <View className="flex-row items-center mb-2">
                    <View style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 10, marginRight: 12 }}>
                      <Image source={require('../../assets/images/car1.png')} style={{ width: 22, height: 22, tintColor: '#222' }} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold">Car Rental</Text>
                      <Text className="text-xs text-gray-500">Provider D</Text>
                    </View>
                    <TouchableOpacity style={{ borderRadius: 9999, overflow: 'hidden' }}>
                      <View style={{ backgroundColor: '#D2F4EA', borderRadius: 9999, paddingHorizontal: 22, paddingVertical: 8 }}>
                        <Text style={{ color: '#222', fontWeight: 'bold', fontSize: 15 }}>Select</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Footer Buttons */}
                <View className="flex-row justify-between gap-4 mx-5 mt-6 mb-8">
                  <TouchableOpacity className="flex-1 bg-[#E6F0ED] py-3 rounded-xl items-center justify-center mr-2">
                    <Text className="text-[#1FAF8B] text-base font-semibold">Skip</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="flex-1 bg-[#1FAF8B] py-3 rounded-xl items-center justify-center ml-2">
                    <Text className="text-base font-semibold text-white">Next</Text>
                  </TouchableOpacity>
                </View>
              </>
          )}

          {/* Budget UI - only show if Budget tab is selected */}
          {selectedTab === 'Budget' && (
              <ScrollView contentContainerStyle={styles.budgetScrollContent} keyboardShouldPersistTaps="handled">
                <View style={styles.budgetContainer}>
                  {/* Trip Summary */}
                  <Text style={styles.sectionTitle}>Trip Summary</Text>
                  <View style={styles.tripSummaryRow}>
                    <View style={styles.tripSummaryIconBox}>
                      <Text style={styles.tripSummaryIcon}>✈️</Text>
                    </View>
                    <View style={styles.tripSummaryTextBox}>
                      <Text style={styles.tripSummaryRoute}>Australia  to  Sri Lanka</Text>
                      <Text style={styles.tripSummaryDates}>Jul 15, 2025 - Jul 25, 2025</Text>
                    </View>
                    <Text style={styles.tripSummaryAmount}>$2300</Text>
                  </View>

                  {/* Budget Category */}
                  <Text style={styles.sectionTitle}>Budget Category</Text>
                  <View style={styles.budgetCategoryList}>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>✈️</Text></View><Text style={styles.budgetCategoryLabel}>Flights</Text><Text style={styles.budgetCategoryAmount}>$600</Text></View>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>🛏️</Text></View><Text style={styles.budgetCategoryLabel}>Accommodation</Text><Text style={styles.budgetCategoryAmount}>$700</Text></View>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>🍽️</Text></View><Text style={styles.budgetCategoryLabel}>Food & Drinks</Text><Text style={styles.budgetCategoryAmount}>$300</Text></View>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>🚌</Text></View><Text style={styles.budgetCategoryLabel}>Transport</Text><Text style={styles.budgetCategoryAmount}>$150</Text></View>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>🎟️</Text></View><Text style={styles.budgetCategoryLabel}>Activities</Text><Text style={styles.budgetCategoryAmount}>$150</Text></View>
                    <View style={styles.budgetCategoryRow}><View style={styles.budgetCategoryIconBox}><Text style={styles.budgetCategoryIcon}>🛍️</Text></View><Text style={styles.budgetCategoryLabel}>Shopping/Other</Text><Text style={styles.budgetCategoryAmount}>$100</Text></View>
                    <TouchableOpacity style={[styles.budgetCategoryRow, {marginBottom: 0}]}>
                      <View style={styles.budgetCategoryIconBox}>
                        <Text style={styles.budgetCategoryIcon}>＋</Text>
                      </View>
                      <Text style={styles.budgetCategoryLabel}>Add Category</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Budget Allocation */}
                  <Text style={styles.sectionTitle}>Budget Allocation</Text>
                  <View style={styles.budgetAllocationRow}>
                    <Text style={styles.budgetAllocationLabel}>Planned</Text>
                    <Text style={styles.budgetAllocationPercent}>85%</Text>
                  </View>
                  <View style={styles.progressBarBackground}>
                    <View style={styles.progressBarFill} />
                  </View>
                  <Text style={styles.budgetAllocationRemaining}>Remaining: $300</Text>

                  {/* Notes */}
                  <Text style={styles.sectionTitle}>Notes</Text>
                  <View style={styles.notesBox}>
                    <TextInput
                        style={styles.notesInput}
                        placeholder=""
                        placeholderTextColor="#888"
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                    />
                  </View>

                  {/* Save Button */}
                  <LinearGradient colors={["#1FAF8B", "#32de84"]} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Save Budget Plan</Text>
                  </LinearGradient>

                  {/* Footer */}
                  <Text style={styles.footerText}>Plan smart, travel stress-free</Text>
                </View>
              </ScrollView>
          )}

          {/* Show the rest of the sections if not Trip Info or Itinerary tab or Accommodation tab or Transportation tab and not Budget */}
          {selectedTab !== 'Trip Info' && selectedTab !== 'Itinerary' && selectedTab !== 'Accommodation' && selectedTab !== 'Transportation' && selectedTab !== 'Budget' && selectedTab !== 'Map Integration' && (
              <>
                {/* Plan Your Trip Card - update to match screenshot 100% */}
                <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
                  <ImageBackground
                      source={require('../../assets/images/trimg1.png')}
                      style={{ width: '100%', height: 160, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end' }}
                      imageStyle={{ borderRadius: 16 }}
                      resizeMode="cover"
                  >
                    <View style={{ backgroundColor: 'rgba(0,0,0,0.35)', padding: 18, borderBottomLeftRadius: 16, borderBottomRightRadius: 16 }}>
                      <Text style={{ color: '#fff', fontSize: 16, fontWeight: '500', marginBottom: 10, lineHeight: 22 }}>
                        Create your perfect trip with dates, places, and experiences in one place.
                      </Text>
                      <TouchableOpacity style={{ backgroundColor: '#222', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 20, alignSelf: 'flex-start' }} onPress={()=>{router.replace('travel/ManualTripPlan')}}>
                        <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Plan Your Trip</Text>
                      </TouchableOpacity>
                    </View>
                  </ImageBackground>
                </View>
                {/* Top Destination - update to match screenshot 100% */}
                <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' }}>Top Destination</Text>
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <ImageBackground
                        source={require('../../assets/images/destination1.png')}
                        style={{ flex: 1, height: 100, borderRadius: 14, overflow: 'hidden', marginRight: 6 }}
                        imageStyle={{ borderRadius: 14 }}
                        resizeMode="cover"
                    >
                      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.35)', paddingVertical: 6, paddingHorizontal: 10, borderBottomLeftRadius: 14, borderBottomRightRadius: 14 }}>
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>Temple of Thooth</Text>
                      </View>
                    </ImageBackground>
                    <ImageBackground
                        source={require('../../assets/images/destination2.png')}
                        style={{ flex: 1, height: 100, borderRadius: 14, overflow: 'hidden', marginLeft: 6 }}
                        imageStyle={{ borderRadius: 14 }}
                        resizeMode="cover"
                    >
                      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.35)', paddingVertical: 6, paddingHorizontal: 10, borderBottomLeftRadius: 14, borderBottomRightRadius: 14 }}>
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>Next</Text>
                      </View>
                    </ImageBackground>
                  </View>
                </View>
                {/* Festivals */}
                <View style={styles.festivalsContainer}>
                  <Text style={styles.festivalsTitle}>Festivals</Text>
                  <ImageBackground
                      source={require('../../assets/images/festival1.png')}
                      style={styles.festivalsBackground}
                      resizeMode="cover"
                  >
                    <View style={styles.festivalsOverlay}>
                      <Text style={styles.festivalsOverlayText}>Festival Name</Text>
                    </View>
                  </ImageBackground>
                </View>
              </>
          )}

          {/* Map Integration UI - only show if Map Integration tab is selected */}
          {selectedTab === 'Map Integration' && (
              <View>
                {/* Itinerary Card */}
                <View style={{ marginHorizontal: 16, marginBottom: 8, backgroundColor: '#D2F4EA', borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', elevation: 2 }}>
                  <Image source={require('../../assets/images/destination1.png')} style={{ width: 48, height: 48, borderRadius: 12, marginRight: 12 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 15 }}>Paris Itinerary</Text>
                    <Text style={{ fontSize: 12, color: '#555' }}>Day 1: Explore the Eiffel Tower, Louvre Museum, and enjoy a Seine River cruise.</Text>
                  </View>
                  <TouchableOpacity>
                    <Text style={{ fontSize: 18, color: '#1FAF8B' }}>ⓘ</Text>
                  </TouchableOpacity>
                </View>

                {/* Map View (replace with react-native-maps if available) */}
                <View style={{ marginHorizontal: 0, marginBottom: 12, height: 260, borderRadius: 16, overflow: 'hidden' }}>
                  <MapView
                      style={{ flex: 1 }}
                      initialRegion={{
                        latitude: 48.8584, // Example: Paris
                        longitude: 2.2945,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                      }}
                  >
                    {/* Example marker */}
                    <Marker coordinate={{ latitude: 48.8584, longitude: 2.2945 }} title="Eiffel Tower" />
                  </MapView>
                  {/* Floating Action Buttons */}
                  <View style={{ position: 'absolute', right: 16, top: 16, gap: 12 }}>
                    <TouchableOpacity style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 12, marginBottom: 8 }}>
                      <Text style={{ fontSize: 18 }}>🧭</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 12, marginBottom: 8 }}>
                      <Text style={{ fontSize: 18 }}>⬆️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ backgroundColor: '#D2F4EA', borderRadius: 12, padding: 12 }}>
                      <Text style={{ fontSize: 18 }}>☰</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Journey Timeline */}
                <View style={{ marginHorizontal: 16, marginBottom: 16 }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>Your journey at a glance</Text>
                  {/* Timeline items */}
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <View style={{ backgroundColor: '#E6F0ED', borderRadius: 8, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ fontSize: 20 }}>✈️</Text>
                    </View>
                    <View>
                      <Text style={{ fontWeight: 'bold' }}>10:00 AM</Text>
                      <Text style={{ fontSize: 12, color: '#888' }}>Flight to Paris</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <View style={{ backgroundColor: '#E6F0ED', borderRadius: 8, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ fontSize: 20 }}>🏨</Text>
                    </View>
                    <View>
                      <Text style={{ fontWeight: 'bold' }}>12:00 PM</Text>
                      <Text style={{ fontSize: 12, color: '#888' }}>Check in at Hotel</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <View style={{ backgroundColor: '#E6F0ED', borderRadius: 8, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ fontSize: 20 }}>📍</Text>
                    </View>
                    <View>
                      <Text style={{ fontWeight: 'bold' }}>2:00 PM</Text>
                      <Text style={{ fontSize: 12, color: '#888' }}>Eiffel Tower Visit</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <View style={{ backgroundColor: '#E6F0ED', borderRadius: 8, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ fontSize: 20 }}>🍽️</Text>
                    </View>
                    <View>
                      <Text style={{ fontWeight: 'bold' }}>7:00 PM</Text>
                      <Text style={{ fontSize: 12, color: '#888' }}>Dinner at Le Jules Verne</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                    <View style={{ backgroundColor: '#E6F0ED', borderRadius: 8, width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ fontSize: 24, color: '#1FAF8B' }}>＋</Text>
                    </View>
                    <Text style={{ color: '#1FAF8B', fontWeight: 'bold' }}>Add any Locations</Text>
                  </TouchableOpacity>
                </View>

                {/* Skip/Next Buttons */}
                <View style={{ flexDirection: 'row', marginHorizontal: 16, marginBottom: 16, gap: 12 }}>
                  <TouchableOpacity style={{ flex: 1, backgroundColor: '#E6F0ED', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginRight: 8 }}>
                    <Text style={{ color: '#1FAF8B', fontWeight: 'bold', fontSize: 16 }}>Skip</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={{ flex: 1, backgroundColor: '#1FAF8B', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginLeft: 8 }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Next</Text>
                  </TouchableOpacity>
                </View>

                {/* Footer Image */}
                <View style={{ marginHorizontal: 16, marginBottom: 16 }}>
                  <Image source={require('../../assets/images/footerimg.png')} style={{ width: '100%', height: 120, opacity: 0.4, borderRadius: 12 }} resizeMode="cover" />
                </View>
              </View>
          )}

          {/* Footer Image - always show, except for Accommodation, Itinerary, and Trip Info tabs */}
          {selectedTab !== 'Accommodation' && selectedTab !== 'Itinerary' && selectedTab !== 'Trip Info' && selectedTab !== 'Map Integration' && (
              <View style={styles.footerImageContainer}>
                <Image
                    source={require('../../assets/images/footerimg.png')}
                    style={styles.footerImage}
                    resizeMode="cover"
                />
              </View>
          )}
        </ScrollView>
      </View>
  );
}

const styles = StyleSheet.create({
  // Itinerary specific styles
  itineraryContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
    fontFamily: 'Poppins-SemiBold'
  },
  daysScrollView: {
    marginBottom: 24,
  },
  daysContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dayButton: {
    backgroundColor: '#D2F4EA',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dayButtonText: {
    color: '#1FAF8B',
    fontWeight: '600',
    fontSize: 14,
  },
  addDayButton: {
    backgroundColor: '#D2F4EA',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addDayButtonText: {
    color: '#1FAF8B',
    fontWeight: '600',
    fontSize: 14,
  },
  fromToContainer: {
    width: '100%',
    marginBottom: 32,
  },
  fromToRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
  },
  fromToLabels: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: 40,
    paddingVertical: 4,
  },
  fromToLabel: {
    fontSize: 12,
    color: '#222',
    textDecorationLine: 'underline',
  },
  fromToContent: {
    flex: 1,
    marginHorizontal: 8,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 40,
  },
  dashedLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 1,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    borderStyle: 'dashed',
  },
  swapButton: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: [{ translateX: -15 }, { translateY: -15 }],
    backgroundColor: '#D2F4EA',
    borderRadius: 20,
    padding: 8,
    zIndex: 10,
    elevation: 2,
  },
  swapButtonText: {
    color: '#1FAF8B',
    fontSize: 16,
  },
  fromToCountries: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: 40,
    alignItems: 'flex-end',
    paddingVertical: 4,
  },
  fromToCountry: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  travelersContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  travelerButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  travelerButtonText: {
    color: '#888',
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  skipButton: {
    flex: 1,
    backgroundColor: '#E6F0ED',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButtonText: {
    color: '#1FAF8B',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    flex: 1,
    backgroundColor: '#1FAF8B',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footerImageContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  footerImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    opacity: 0.4,
  },
  budgetScrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingBottom: 24,
  },
  budgetContainer: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  tripSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 8,
  },
  tripSummaryIconBox: {
    backgroundColor: '#E6F7F2',
    borderRadius: 10,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  tripSummaryIcon: {
    fontSize: 22,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  tripSummaryTextBox: {
    flex: 1,
  },
  tripSummaryRoute: {
    fontWeight: '500',
    fontSize: 15,
    color: '#222',
  },
  tripSummaryDates: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  tripSummaryAmount: {
    fontWeight: '600',
    fontSize: 15,
    color: '#222',
  },
  budgetCategoryList: {
    marginBottom: 18,
  },
  budgetCategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  budgetCategoryIconBox: {
    backgroundColor: '#E6F7F2',
    borderRadius: 10,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  budgetCategoryIcon: {
    fontSize: 20,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  budgetCategoryLabel: {
    flex: 1,
    fontSize: 15,
    color: '#222',
  },
  budgetCategoryAmount: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
  budgetAllocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    marginTop: 8,
  },
  budgetAllocationLabel: {
    fontSize: 14,
    color: '#222',
    fontWeight: '500',
    flex: 1,
  },
  budgetAllocationPercent: {
    fontSize: 14,
    color: '#1FAF8B',
    fontWeight: '600',
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#E6F7F2',
    borderRadius: 8,
    marginBottom: 8,
    marginTop: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    width: '85%',
    height: 8,
    backgroundColor: '#1FAF8B',
    borderRadius: 8,
  },
  budgetAllocationRemaining: {
    fontSize: 14,
    color: '#222',
    marginBottom: 12,
  },
  notesBox: {
    backgroundColor: '#F3F8F6',
    borderRadius: 10,
    marginBottom: 18,
    padding: 6,
  },
  notesInput: {
    minHeight: 80,
    fontSize: 15,
    color: '#222',
    padding: 8,
    backgroundColor: 'transparent',
  },
  saveButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  footerText: {
    textAlign: 'center',
    color: '#888',
    fontSize: 13,
    marginBottom: 10,
    marginTop: 8,
  },
  // New styles for Plan Your Trip, Top Destination, Festivals
  planYourTripContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  planYourTripBackground: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
  },
  planYourTripContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  planYourTripText: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  planYourTripButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  planYourTripButtonText: {
    color: '#1FAF8B',
    fontSize: 16,
    fontWeight: '600',
  },
  topDestinationContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  topDestinationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  topDestinationImages: {
    flexDirection: 'row',
    gap: 10,
  },
  topDestinationImage: {
    flex: 1,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
  },
  topDestinationOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 5,
    borderRadius: 8,
  },
  topDestinationOverlayText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  festivalsContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  festivalsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  festivalsBackground: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
  },
  festivalsOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 5,
    borderRadius: 8,
  },
  festivalsOverlayText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});