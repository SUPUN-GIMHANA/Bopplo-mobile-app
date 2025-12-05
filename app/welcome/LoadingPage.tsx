import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Platform,
} from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from 'store/store';
import { nextScreen, prevScreen } from 'store/slices/onboardingSlice';
const { width, height } = Dimensions.get('window');

const scaleSize = (size: number) => (width / 375) * size;
const scaleHeight = (size: number) => (height / 812) * size;

const shadowStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  android: { elevation: 5 },
});

export default function LoadingPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { screens, currentIndex } = useSelector((state: RootState) => state.onboarding);

  const translateX = useRef(new Animated.Value(0)).current;
  const transitionAnim = useRef(new Animated.Value(0)).current;

  const currentScreen = screens[currentIndex];

  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'PlaypenSans-Medium': require('../../assets/fonts/Playpen_Sans/PlaypenSans-Medium.ttf'),
  });

  useEffect(() => {
    translateX.setValue(0);
    transitionAnim.setValue(0);
    Animated.timing(transitionAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const onPanGestureEvent = useMemo(
    () =>
      Animated.event([{ nativeEvent: { translationX: translateX } }], {
        useNativeDriver: false,
      }),
    []
  );

  const onHandlerStateChange = useCallback(
    (event: any) => {
      if (event.nativeEvent.state !== State.END) return;

      const { translationX: dx, velocityX } = event.nativeEvent;
      const swipeThreshold = width * 0.15;
      const velocityThreshold = 500;

      let moved = false;
      if ((dx < -swipeThreshold || velocityX < -velocityThreshold) && currentIndex < screens.length - 1) {
        dispatch(nextScreen());
        moved = true;
      } else if ((dx > swipeThreshold || velocityX > velocityThreshold) && currentIndex > 0) {
        dispatch(prevScreen());
        moved = true;
      }

      if (!moved) {
        Animated.spring(translateX, { toValue: 0, bounciness: 8, useNativeDriver: true }).start();
      }
    },
    [currentIndex, dispatch, screens.length]
  );

  const handleNext = useCallback(() => {
    currentIndex < screens.length - 1 ? dispatch(nextScreen()) : router.replace('/auth/LoginScreen');
  }, [currentIndex, screens.length, dispatch, router]);

  const handleSkip = useCallback(() => {
    router.replace('/auth/LoginScreen');
  }, [router]);

  const handleBack = useCallback(() => {
    currentIndex > 0 ? dispatch(prevScreen()) : router.back();
  }, [currentIndex, dispatch, router]);

  const animatedOpacity = useMemo(
    () =>
      transitionAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
      }),
    [transitionAnim]
  );

  const animatedTranslateX = useMemo(
    () =>
      transitionAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [50, 0],
      }),
    [transitionAnim]
  );

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
        style={styles.backgroundImage}
        resizeMode="contain"
      />

      <TouchableOpacity onPress={handleBack} style={styles.backIcon} activeOpacity={0.7}>
        <AntDesign name="arrowleft" size={scaleSize(24)} color="#000" />
      </TouchableOpacity>

      <PanGestureHandler onGestureEvent={onPanGestureEvent} onHandlerStateChange={onHandlerStateChange}>
        <Animated.View
          style={[
            styles.contentContainer,
            {
              transform: [{ translateX: Animated.add(translateX, animatedTranslateX) }],
              opacity: animatedOpacity,
            },
          ]}
        >
          <Text style={styles.title}>{currentScreen.title}</Text>
          <Image source={currentScreen.image} style={styles.image} resizeMode="contain" />
          <Text style={styles.heading}>{currentScreen.heading}</Text>
          <Text style={styles.subText}>{currentScreen.subtext}</Text>

          <View style={styles.dots}>
            {screens.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, index === currentIndex && styles.activeDot]}
                accessibilityLabel={`Slide ${index + 1}`}
                accessibilityState={{ selected: index === currentIndex }}
              />
            ))}
          </View>
        </Animated.View>
      </PanGestureHandler>

      <View style={styles.buttonContainer}>
        <ButtonOutline label="SKIP" onPress={handleSkip} />
        <ButtonGradient label={currentIndex === screens.length - 1 ? 'DONE' : 'NEXT'} onPress={handleNext} />
      </View>
    </View>
  );
}

const ButtonOutline = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.skipButton} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.skipText}>{label}</Text>
  </TouchableOpacity>
);

const ButtonGradient = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
    <LinearGradient colors={['#008262', '#003325']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.nextButton}>
      <Text style={styles.nextText}>{label}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scaleSize(20),
    paddingVertical: scaleHeight(20),
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  backgroundImage: {
    width: '116%',
    height: '50%',
    position: 'absolute',
    bottom: scaleHeight(9),
    left: -scaleSize(9),
    zIndex: -4,
  },
  backIcon: {
    position: 'absolute',
    left: scaleSize(10),
    top: scaleHeight(55),
    zIndex: 10,
    padding: scaleSize(8),
    backgroundColor: '#fff',
    borderRadius: scaleSize(20),
    ...shadowStyle,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: scaleSize(23),
    textAlign: 'center',
    marginTop: scaleHeight(60),
    marginBottom: scaleHeight(20),
    color: '#000',
    fontFamily: 'PoetsenOne-Regular',
    paddingHorizontal: scaleSize(20),
  },
  image: {
    width: Math.min(scaleSize(340), width * 0.85),
    height: Math.min(scaleSize(340), width * 0.85),
    alignSelf: 'center',
    marginBottom: scaleHeight(25),
  },
  heading: {
    fontSize: scaleSize(19),
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: scaleHeight(15),
    color: '#333',
    paddingHorizontal: scaleSize(20),
    fontFamily: 'PlaypenSans-Medium',
    lineHeight: scaleSize(24),
  },
  subText: {
    fontSize: scaleSize(14),
    textAlign: 'center',
    color: '#666',
    paddingHorizontal: scaleSize(30),
    marginBottom: scaleHeight(40),
    lineHeight: scaleSize(20),
    fontFamily: 'Poppins-Regular',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: scaleHeight(40),
  },
  dot: {
    width: scaleSize(9),
    height: scaleSize(9),
    borderRadius: scaleSize(4.5),
    backgroundColor: '#008262',
    opacity: 0.4,
    marginHorizontal: scaleSize(5),
  },
  activeDot: {
    opacity: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scaleSize(20),
    marginBottom: scaleHeight(30),
    zIndex: 10,
  },
  skipButton: {
    paddingHorizontal: scaleSize(30),
    paddingVertical: scaleHeight(15),
    borderColor: '#008262',
    borderWidth: 2,
    borderRadius: scaleSize(12),
    minWidth: scaleSize(95),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  skipText: {
    color: '#008262',
    fontWeight: '600',
    fontSize: scaleSize(15),
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
  nextButton: {
    paddingHorizontal: scaleSize(30),
    paddingVertical: scaleHeight(15),
    borderRadius: scaleSize(12),
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: scaleSize(95),
  },
  nextText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: scaleSize(15),
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
});
