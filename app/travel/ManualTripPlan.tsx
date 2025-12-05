import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Animated,
  Platform,
  Alert,
  Dimensions,
  PixelRatio,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';

interface Activity {
  type: string;
  time: string;
  icon: string;
  color: string;
}

interface Day {
  day: number;
  activities: Activity[];
}

interface TripData {
  destination: string;
  tripName: string;
  travelers: string;
  days: Day[];
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Enhanced responsive system with pixel ratio and screen density
const getScreenDensity = () => {
  const pixelRatio = PixelRatio.get();
  if (pixelRatio >= 3) return 'high';
  if (pixelRatio >= 2) return 'medium';
  return 'low';
};

const getDeviceCategory = () => {
  const ratio = screenHeight / screenWidth;
  if (screenWidth < 380) return 'compact';
  if (screenWidth < 500) return 'normal';
  if (screenWidth < 800) return 'large';
  return 'xlarge';
};

const getOrientation = () => screenWidth > screenHeight ? 'landscape' : 'portrait';

// Advanced responsive breakpoints
const DEVICE_BREAKPOINTS = {
  compact: { min: 0, max: 380 },     // iPhone SE, small Android
  normal: { min: 380, max: 500 },    // iPhone 12/13, standard Android
  large: { min: 500, max: 800 },     // iPhone Pro Max, large Android
  xlarge: { min: 800, max: 1200 },   // iPad mini, Android tablets
  xxlarge: { min: 1200, max: 9999 }  // iPad Pro, large tablets
};

const deviceCategory = getDeviceCategory();
const screenDensity = getScreenDensity();
const orientation = getOrientation();

// Responsive scale function
const scale = (size: number, minScale = 0.8, maxScale = 1.3) => {
  const baseWidth = 375; // iPhone X baseline
  const ratio = screenWidth / baseWidth;
  const scaled = size * ratio;
  
  // Apply density adjustments
  const densityMultiplier = screenDensity === 'high' ? 1.1 : screenDensity === 'low' ? 0.9 : 1;
  
  return Math.max(minScale * size, Math.min(maxScale * size, scaled * densityMultiplier));
};

// Responsive spacing system
const SPACING = {
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(24),
  xxl: scale(32),
  xxxl: scale(40)
};

// Responsive typography
const TYPOGRAPHY = {
  caption: {
    fontSize: scale(12, 0.9, 1.2),
    lineHeight: scale(16, 0.9, 1.2)
  },
  body: {
    fontSize: scale(14, 0.9, 1.2),
    lineHeight: scale(20, 0.9, 1.2)
  },
  bodyLarge: {
    fontSize: scale(16, 0.9, 1.2),
    lineHeight: scale(24, 0.9, 1.2)
  },
  heading: {
    fontSize: scale(18, 0.9, 1.3),
    lineHeight: scale(24, 0.9, 1.3)
  },
  headingLarge: {
    fontSize: scale(20, 0.9, 1.3),
    lineHeight: scale(28, 0.9, 1.3)
  },
  title: {
    fontSize: scale(24, 0.9, 1.4),
    lineHeight: scale(32, 0.9, 1.4)
  }
};

// Responsive component sizes
const COMPONENT_SIZES = {
  inputHeight: scale(48, 0.9, 1.2),
  buttonHeight: scale(48, 0.9, 1.2),
  iconSize: scale(20, 0.8, 1.3),
  activityIconSize: scale(36, 0.8, 1.3),
  headerHeight: Math.max(100, scale(140, 0.8, 1.3)),
  touchableMinHeight: 44 // Apple HIG minimum
};

// Grid system
const getGridColumns = () => {
  if (orientation === 'landscape') {
    return deviceCategory === 'compact' ? 2 : 3;
  }
  
  switch (deviceCategory) {
    case 'compact': return 1;
    case 'normal': return 1;
    case 'large': return screenWidth > 600 ? 2 : 1;
    case 'xlarge': return 2;
    default: return 1;
  }
};

const getFormColumns = () => {
  if (orientation === 'landscape') return 2;
  return deviceCategory === 'compact' || deviceCategory === 'normal' ? 1 : 2;
};

// Safe area helpers
const getSafeAreaTop = () => {
  if (Platform.OS === 'ios') {
    // iPhone with notch detection
    return screenHeight >= 812 ? 44 : 20;
  }
  return StatusBar.currentHeight || 24;
};

export default function ManualTripPlan() {
  // const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const HEADER_HEIGHT = COMPONENT_SIZES.headerHeight;
  const SCROLL_THRESHOLD = 30;
  const safeAreaTop = getSafeAreaTop();
  const router = useRouter();

  // Load fonts with error handling
  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    'Playwrite_US_Modern-Regular': require('../../assets/fonts/Playwrite_US_Modern/PlaywriteUSModern-Regular.ttf'),
  });

  // Status bar state
  const [statusBarStyle, setStatusBarStyle] = useState<'light-content' | 'dark-content'>('light-content');

  // Animated header values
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

  // Date picker states
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  const [tripData, setTripData] = useState<TripData>({
    destination: '',
    tripName: '',
    travelers: '',
    days: [
      {
        day: 1,
        activities: [
          { type: 'Accommodation', time: '9:00 AM', icon: 'bed-outline', color: 'bg-green-500' },
          { type: 'Lunch', time: '1:00 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
          { type: 'Sightseeing', time: '3:00 PM', icon: 'camera-outline', color: 'bg-green-500' },
          { type: 'Dinner', time: '7:00 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
          { type: 'Transport', time: '9:00 PM', icon: 'car-outline', color: 'bg-green-500' },
        ]
      },
      {
        day: 2,
        activities: [
          { type: 'Accommodation', time: '8:00 AM', icon: 'bed-outline', color: 'bg-green-500' },
          { type: 'Lunch', time: '12:00 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
          { type: 'Sightseeing', time: '2:00 PM', icon: 'camera-outline', color: 'bg-green-500' },
          { type: 'Dinner', time: '6:30 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
          { type: 'Transport', time: '8:00 PM', icon: 'car-outline', color: 'bg-green-500' },
        ]
      }
    ]
  });

  // Scroll listener for status bar
  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const newStyle = value > SCROLL_THRESHOLD ? 'dark-content' : 'light-content';
      setStatusBarStyle(newStyle);
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY]);

  // Font loading error handling
  useEffect(() => {
    if (fontError) {
      console.warn('Font loading error:', fontError);
    }
  }, [fontError]);

  // Show loading state while fonts load
  if (!fontsLoaded && !fontError) {
    return null;
  }

  const addActivity = (dayIndex: number) => {
    const newActivity: Activity = {
      type: 'New Activity',
      time: '12:00 PM',
      icon: 'add-circle-outline',
      color: 'bg-green-500'
    };

    const updatedDays = [...tripData.days];
    updatedDays[dayIndex].activities.push(newActivity);
    setTripData({ ...tripData, days: updatedDays });
  };

  const addNewDay = () => {
    const newDay: Day = {
      day: tripData.days.length + 1,
      activities: [
        { type: 'Accommodation', time: '9:00 AM', icon: 'bed-outline', color: 'bg-green-500' },
        { type: 'Lunch', time: '1:00 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
        { type: 'Dinner', time: '7:00 PM', icon: 'restaurant-outline', color: 'bg-green-500' },
      ]
    };

    setTripData({ ...tripData, days: [...tripData.days, newDay] });
  };

  // Date picker handlers
  const onStartDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || startDate;
    setShowStartDatePicker(Platform.OS === 'ios');
    setStartDate(currentDate);

    if (currentDate > endDate) {
      setEndDate(currentDate);
    }
  };

  const onEndDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || endDate;
    setShowEndDatePicker(Platform.OS === 'ios');

    if (currentDate < startDate) {
      Alert.alert('Invalid Date', 'End date cannot be before start date');
      return;
    }

    setEndDate(currentDate);
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Validation and action handlers
  const validateForm = (): boolean => {
    if (!tripData.destination.trim()) {
      Alert.alert('Validation Error', 'Please enter a destination');
      return false;
    }
    if (!tripData.tripName.trim()) {
      Alert.alert('Validation Error', 'Please enter a trip name');
      return false;
    }
    if (!tripData.travelers.trim()) {
      Alert.alert('Validation Error', 'Please enter number of travelers');
      return false;
    }
    return true;
  };

  const handleSavePlan = () => {
    if (validateForm()) {
      Alert.alert('Success', 'Trip plan saved successfully!');
    }
  };

  const handleSharePlan = () => {
    if (validateForm()) {
      Alert.alert('Share', 'Trip plan shared successfully!');
    }
  };

  const handleAddToCalendar = () => {
    if (validateForm()) {
      Alert.alert('Calendar', 'Trip plan added to calendar!');
    }
  };

  const handleExportPlan = () => {
    if (validateForm()) {
      Alert.alert('Export', 'Trip plan exported successfully!');
    }
  };

  // Activity Item Component
  const ActivityItem = ({ 
    activity, 
    dayIndex, 
    activityIndex 
  }: { 
    activity: Activity; 
    dayIndex: number; 
    activityIndex: number;
  }) => {
    const updateActivity = (field: keyof Activity, value: string) => {
      const updatedDays = [...tripData.days];
      updatedDays[dayIndex].activities[activityIndex] = {
        ...updatedDays[dayIndex].activities[activityIndex],
        [field]: value
      };
      setTripData({ ...tripData, days: updatedDays });
    };

    const removeActivity = () => {
      const updatedDays = [...tripData.days];
      updatedDays[dayIndex].activities.splice(activityIndex, 1);
      setTripData({ ...tripData, days: updatedDays });
    };

    return (
      <View 
        className="flex-row items-center border-l-4 border-gray-300 bg-gray-50 rounded-xl"
        style={{ 
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
          marginBottom: SPACING.sm,
          minHeight: COMPONENT_SIZES.touchableMinHeight
        }}
      >
        <View 
          className="items-center justify-center bg-green-600 rounded-full"
          style={{ 
            width: COMPONENT_SIZES.activityIconSize,
            height: COMPONENT_SIZES.activityIconSize,
            marginRight: SPACING.md
          }}
        >
          <Ionicons 
            name={activity.icon as any} 
            size={COMPONENT_SIZES.iconSize} 
            color="white" 
          />
        </View>
        
        <View className="flex-1">
          <TextInput
            className="text-gray-800 bg-transparent"
            style={{ 
              fontFamily: 'Poppins-Regular',
              fontSize: TYPOGRAPHY.bodyLarge.fontSize,
              lineHeight: TYPOGRAPHY.bodyLarge.lineHeight,
              paddingVertical: SPACING.xs,
              minHeight: COMPONENT_SIZES.touchableMinHeight / 2
            }}
            value={activity.type}
            onChangeText={(text) => updateActivity('type', text)}
            placeholder="Activity type"
            placeholderTextColor="#9ca3af"
          />
          <TextInput
            className="text-gray-500 bg-transparent"
            style={{ 
              fontFamily: 'Poppins-Regular',
              fontSize: TYPOGRAPHY.body.fontSize,
              lineHeight: TYPOGRAPHY.body.lineHeight,
              paddingVertical: SPACING.xs,
              minHeight: COMPONENT_SIZES.touchableMinHeight / 2
            }}
            value={activity.time}
            onChangeText={(text) => updateActivity('time', text)}
            placeholder="Time"
            placeholderTextColor="#9ca3af"
          />
        </View>
        
        <TouchableOpacity 
          onPress={removeActivity}
          style={{ 
            padding: SPACING.sm,
            minHeight: COMPONENT_SIZES.touchableMinHeight,
            minWidth: COMPONENT_SIZES.touchableMinHeight,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Ionicons 
            name="close-circle-outline" 
            size={COMPONENT_SIZES.iconSize + 2} 
            color="#ef4444" 
          />
        </TouchableOpacity>
      </View>
    );
  };

  // Responsive Grid Components
  const ResponsiveGrid = ({ 
    children, 
    columns = getGridColumns() 
  }: { 
    children: React.ReactNode; 
    columns?: number;
  }) => {
    const isGrid = columns > 1;
    const gap = SPACING.md;
    const itemWidth = isGrid ? (100 / columns) - ((gap * (columns - 1)) / columns) : 100;

    if (!isGrid) {
      return <View>{children}</View>;
    }

    return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -gap/2 }}>
        {React.Children.map(children, (child, index) => (
          <View 
            key={index} 
            style={{ 
              width: `${itemWidth}%`, 
              paddingHorizontal: gap/2,
              marginBottom: gap
            }}
          >
            {child}
          </View>
        ))}
      </View>
    );
  };

  const FormGrid = ({ children }: { children: React.ReactNode }) => {
    const columns = getFormColumns();
    const isGrid = columns > 1;
    const gap = SPACING.md;
    const itemWidth = isGrid ? (100 / columns) - ((gap * (columns - 1)) / columns) : 100;

    if (!isGrid) {
      return <View>{children}</View>;
    }

    return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -gap/2 }}>
        {React.Children.map(children, (child, index) => (
          <View 
            key={index} 
            style={{ 
              width: `${itemWidth}%`, 
              paddingHorizontal: gap/2,
              marginBottom: gap
            }}
          >
            {child}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar 
        barStyle={statusBarStyle} 
        backgroundColor="transparent" 
        translucent 
      />

      {/* Fixed Animated Header */}
      <View 
        className="absolute top-0 left-0 right-0 z-10"
        style={{ height: HEADER_HEIGHT }}
      >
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
            className="w-full h-full"
            imageStyle={{
              borderBottomLeftRadius: 22,
              borderBottomRightRadius: 22,
              resizeMode: 'cover'
            }}
          >
            <View className="flex-1 bg-black/50 rounded-b-[22px]" />
          </ImageBackground>
        </Animated.View>

        {/* Solid Background Overlay */}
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
            opacity: headerOverlayOpacity
          }}
        />

        {/* Header Content */}
        <View 
          className="flex-row items-center justify-between"
          style={{ 
            paddingHorizontal: SPACING.lg,
            paddingTop: safeAreaTop + SPACING.md,
            minHeight: COMPONENT_SIZES.touchableMinHeight
          }}
        >
          <TouchableOpacity 
            style={{ 
              padding: SPACING.sm,
              minHeight: COMPONENT_SIZES.touchableMinHeight,
              minWidth: COMPONENT_SIZES.touchableMinHeight,
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Ionicons
              name="menu"
              size={COMPONENT_SIZES.iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>

          <Animated.Text
            style={{
              fontSize: TYPOGRAPHY.title.fontSize,
              fontFamily: 'Playwrite_US_Modern-Regular',
              letterSpacing: 0.5,
              color: titleColor,
            }}
          >
            Bopplo
          </Animated.Text>

          <TouchableOpacity 
            style={{ 
              padding: SPACING.sm,
              minHeight: COMPONENT_SIZES.touchableMinHeight,
              minWidth: COMPONENT_SIZES.touchableMinHeight,
              justifyContent: 'center',
              alignItems: 'center'
            }}
            onPress={() => router.replace('NotiScreen')}
          >
            <Ionicons
              name="notifications-outline"
              size={COMPONENT_SIZES.iconSize + 4}
              color={statusBarStyle === 'light-content' ? 'white' : 'black'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable Content */}
      <Animated.ScrollView
        className="flex-1 bg-white"
        style={{ marginTop: HEADER_HEIGHT - 20 }}
        contentContainerStyle={{ 
          flexGrow: 1,
          paddingBottom: SPACING.xxxl
        }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View className="bg-white rounded-t-[22px] flex-1">
          {/* Trip Details Form */}
          <View style={{ padding: SPACING.lg }}>
            <Text 
              className="mb-6 text-center text-gray-800"
              style={{ 
                fontFamily: 'Poppins-Medium',
                fontSize: TYPOGRAPHY.headingLarge.fontSize,
                lineHeight: TYPOGRAPHY.headingLarge.lineHeight
              }}
            >
              Manual Trip Planner
            </Text>

            {/* Form Fields */}
            <FormGrid>
              <View style={{ marginBottom: SPACING.md }}>
                <TextInput
                  className="text-gray-700 border border-gray-200 bg-gray-50 rounded-xl"
                  style={{ 
                    fontFamily: 'Poppins-Regular',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize,
                    height: COMPONENT_SIZES.inputHeight,
                    paddingHorizontal: SPACING.md
                  }}
                  placeholder="Search destination"
                  placeholderTextColor="#9ca3af"
                  value={tripData.destination}
                  onChangeText={(text) => setTripData({ ...tripData, destination: text })}
                />
              </View>

              <View style={{ marginBottom: SPACING.md }}>
                <TextInput
                  className="text-gray-700 border border-gray-200 bg-gray-50 rounded-xl"
                  style={{ 
                    fontFamily: 'Poppins-Regular',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize,
                    height: COMPONENT_SIZES.inputHeight,
                    paddingHorizontal: SPACING.md
                  }}
                  placeholder="Trip name"
                  placeholderTextColor="#9ca3af"
                  value={tripData.tripName}
                  onChangeText={(text) => setTripData({ ...tripData, tripName: text })}
                />
              </View>
            </FormGrid>

            {/* Date Selection */}
            <View style={{ marginBottom: SPACING.lg }}>
              <Text 
                className="mb-3 text-gray-700"
                style={{ 
                  fontFamily: 'Poppins-Regular',
                  fontSize: TYPOGRAPHY.bodyLarge.fontSize
                }}
              >
                Select Dates
              </Text>

              <FormGrid>
                <TouchableOpacity
                  className="flex-row items-center justify-between border border-gray-200 bg-gray-50 rounded-xl"
                  style={{ 
                    height: COMPONENT_SIZES.inputHeight,
                    paddingHorizontal: SPACING.md,
                    marginBottom: SPACING.sm
                  }}
                  onPress={() => setShowStartDatePicker(true)}
                >
                  <View className="flex-row items-center">
                    <Ionicons 
                      name="calendar-outline" 
                      size={COMPONENT_SIZES.iconSize} 
                      color="#059669" 
                    />
                    <Text 
                      className="ml-3 text-gray-700"
                      style={{ 
                        fontFamily: 'Poppins-Regular',
                        fontSize: TYPOGRAPHY.bodyLarge.fontSize
                      }}
                    >
                      Start Date
                    </Text>
                  </View>
                  <Text 
                    className="text-gray-800"
                    style={{ 
                      fontFamily: 'Poppins-Regular',
                      fontSize: TYPOGRAPHY.bodyLarge.fontSize
                    }}
                  >
                    {formatDate(startDate)}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-row items-center justify-between border border-gray-200 bg-gray-50 rounded-xl"
                  style={{ 
                    height: COMPONENT_SIZES.inputHeight,
                    paddingHorizontal: SPACING.md,
                    marginBottom: SPACING.sm
                  }}
                  onPress={() => setShowEndDatePicker(true)}
                >
                  <View className="flex-row items-center">
                    <Ionicons 
                      name="calendar-outline" 
                      size={COMPONENT_SIZES.iconSize} 
                      color="#059669" 
                    />
                    <Text 
                      className="ml-3 text-gray-700"
                      style={{ 
                        fontFamily: 'Poppins-Regular',
                        fontSize: TYPOGRAPHY.bodyLarge.fontSize
                      }}
                    >
                      End Date
                    </Text>
                  </View>
                  <Text 
                    className="text-gray-800"
                    style={{ 
                      fontFamily: 'Poppins-Regular',
                      fontSize: TYPOGRAPHY.bodyLarge.fontSize
                    }}
                  >
                    {formatDate(endDate)}
                  </Text>
                </TouchableOpacity>
              </FormGrid>
            </View>

            {/* Date Pickers */}
            {showStartDatePicker && (
              <DateTimePicker
                testID="startDateTimePicker"
                value={startDate}
                mode="date"
                is24Hour={true}
                display="default"
                onChange={onStartDateChange}
                minimumDate={new Date()}
              />
            )}

            {showEndDatePicker && (
              <DateTimePicker
                testID="endDateTimePicker"
                value={endDate}
                mode="date"
                is24Hour={true}
                display="default"
                onChange={onEndDateChange}
                minimumDate={startDate}
              />
            )}

            {/* Travelers Input */}
            <TextInput
              className="text-gray-700 border border-gray-200 bg-gray-50 rounded-xl"
              style={{ 
                fontFamily: 'Poppins-Regular',
                fontSize: TYPOGRAPHY.bodyLarge.fontSize,
                height: COMPONENT_SIZES.inputHeight,
                paddingHorizontal: SPACING.md,
                marginBottom: SPACING.md
              }}
              placeholder="Number of travelers"
              placeholderTextColor="#9ca3af"
              value={tripData.travelers}
              onChangeText={(text) => setTripData({ ...tripData, travelers: text })}
              keyboardType="numeric"
            />
          </View>

          {/* Days Itinerary */}
          <ResponsiveGrid columns={getGridColumns()}>
            {tripData.days.map((day, dayIndex) => (
              <View 
                key={dayIndex} 
                className="border-t border-gray-100" 
                style={{ padding: SPACING.lg }}
              >
                <Text 
                  className="mb-4 text-gray-800"
                  style={{ 
                    fontFamily: 'Poppins-Medium',
                    fontSize: TYPOGRAPHY.heading.fontSize,
                    lineHeight: TYPOGRAPHY.heading.lineHeight
                  }}
                >
                  Day {day.day}
                </Text>

                {day.activities.map((activity, actIndex) => (
                  <ActivityItem
                    key={actIndex}
                    activity={activity}
                    dayIndex={dayIndex}
                    activityIndex={actIndex}
                  />
                ))}

                {/* Add Activity Button */}
                <TouchableOpacity
                  className="flex-row items-center justify-center mt-2 bg-green-100 rounded-xl"
                  style={{ 
                    height: COMPONENT_SIZES.buttonHeight,
                    paddingHorizontal: SPACING.md
                  }}
                  onPress={() => addActivity(dayIndex)}
                >
                  <Ionicons 
                    name="add" 
                    size={COMPONENT_SIZES.iconSize} 
                    color="#059669"/>
                  <Text 
                    className="ml-2 text-green-600"
                    style={{ 
                      fontFamily: 'Poppins-Regular',
                      fontSize: TYPOGRAPHY.bodyLarge.fontSize
                    }}
                  >
                    Add Activity
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ResponsiveGrid>

          {/* Add New Day Button */}
          <View style={{ paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg }}>
            <TouchableOpacity
              className="flex-row items-center justify-center bg-green-600 rounded-xl"
              style={{ 
                height: COMPONENT_SIZES.buttonHeight,
                paddingHorizontal: SPACING.md
              }}
              onPress={addNewDay}
            >
              <Ionicons 
                name="add-circle" 
                size={COMPONENT_SIZES.iconSize} 
                color="white" 
              />
              <Text 
                className="ml-2 text-white"
                style={{ 
                  fontFamily: 'Poppins-Medium',
                  fontSize: TYPOGRAPHY.bodyLarge.fontSize
                }}
              >
                Add New Day
              </Text>
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={{ paddingHorizontal: SPACING.lg }}>
            <Text 
              className="mb-4 text-gray-800"
              style={{ 
                fontFamily: 'Poppins-Medium',
                fontSize: TYPOGRAPHY.heading.fontSize,
                lineHeight: TYPOGRAPHY.heading.lineHeight
              }}
            >
              Actions
            </Text>

            <ResponsiveGrid columns={getGridColumns()}>
              <TouchableOpacity
                className="mb-3 bg-blue-600 rounded-xl"
                style={{ 
                  height: COMPONENT_SIZES.buttonHeight,
                  paddingHorizontal: SPACING.md,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onPress={handleSavePlan}
              >
                <Ionicons 
                  name="save-outline" 
                  size={COMPONENT_SIZES.iconSize} 
                  color="white" 
                />
                <Text 
                  className="ml-2 text-white"
                  style={{ 
                    fontFamily: 'Poppins-Medium',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize
                  }}
                >
                  Save Plan
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="mb-3 bg-purple-600 rounded-xl"
                style={{ 
                  height: COMPONENT_SIZES.buttonHeight,
                  paddingHorizontal: SPACING.md,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onPress={handleSharePlan}
              >
                <Ionicons 
                  name="share-outline" 
                  size={COMPONENT_SIZES.iconSize} 
                  color="white" 
                />
                <Text 
                  className="ml-2 text-white"
                  style={{ 
                    fontFamily: 'Poppins-Medium',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize
                  }}
                >
                  Share Plan
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="mb-3 bg-orange-600 rounded-xl"
                style={{ 
                  height: COMPONENT_SIZES.buttonHeight,
                  paddingHorizontal: SPACING.md,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onPress={handleAddToCalendar}
              >
                <Ionicons 
                  name="calendar-outline" 
                  size={COMPONENT_SIZES.iconSize} 
                  color="white" 
                />
                <Text 
                  className="ml-2 text-white"
                  style={{ 
                    fontFamily: 'Poppins-Medium',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize
                  }}
                >
                  Add to Calendar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="mb-3 bg-gray-600 rounded-xl"
                style={{ 
                  height: COMPONENT_SIZES.buttonHeight,
                  paddingHorizontal: SPACING.md,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onPress={handleExportPlan}
              >
                <Ionicons 
                  name="download-outline" 
                  size={COMPONENT_SIZES.iconSize} 
                  color="white" 
                />
                <Text 
                  className="ml-2 text-white"
                  style={{ 
                    fontFamily: 'Poppins-Medium',
                    fontSize: TYPOGRAPHY.bodyLarge.fontSize
                  }}
                >
                  Export Plan
                </Text>
              </TouchableOpacity>
            </ResponsiveGrid>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}