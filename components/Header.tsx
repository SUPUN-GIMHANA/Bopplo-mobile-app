import React, { useEffect, useRef, useCallback } from 'react';
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

const BgImage = require('../assets/pexels-thegayescape.jpg');
const ProfileImage = require('../assets/pexels-blitzboy.jpg');

interface HeaderProps {
  scrollY: Animated.Value;
}

const MAX_HEADER_HEIGHT = 260;
const COLLAPSED_HEADER_HEIGHT = 155;
const SCROLL_THRESHOLD = 105;

const Header: React.FC<HeaderProps> = ({ scrollY }) => {
  const headerHeight = useRef(new Animated.Value(MAX_HEADER_HEIGHT)).current;
  const profileOpacity = useRef(new Animated.Value(1)).current;
  const profileTranslateY = useRef(new Animated.Value(0)).current;
  const lastScrollY = useRef(0);

  const handleMenuPress = useCallback(() => {
    console.log('Menu pressed');
  }, []);

  const handleNotificationPress = useCallback(() => {
    console.log('Notification pressed');
  }, []);

  useEffect(() => {
    const handleScroll = ({ value }: { value: number }) => {
      const isScrollingDown = value > lastScrollY.current;
      lastScrollY.current = value;

      if (isScrollingDown && value > 0) {
        const scrollDistance = Math.min(value, SCROLL_THRESHOLD);
        const progress = scrollDistance / SCROLL_THRESHOLD;
        
        headerHeight.setValue(MAX_HEADER_HEIGHT - scrollDistance);
        profileOpacity.setValue(1 - progress);
        profileTranslateY.setValue(20 * progress);
      } else if (value <= 0) {
        resetHeaderAnimation();
      }
    };

    const resetHeaderAnimation = () => {
      Animated.parallel([
        Animated.spring(headerHeight, {
          toValue: MAX_HEADER_HEIGHT,
          useNativeDriver: false,
        }),
        Animated.spring(profileOpacity, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.spring(profileTranslateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const scrollListener = scrollY.addListener(handleScroll);

    return () => {
      scrollY.removeListener(scrollListener);
    };
  }, [scrollY, headerHeight, profileOpacity, profileTranslateY]);

  return (
    <Animated.View style={[styles.headerContainer, { height: headerHeight }]}>
      <ImageBackground
        source={BgImage}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        
        <View style={styles.contentContainer}>
          <View style={styles.topBar}>
            <TouchableOpacity 
              onPress={handleMenuPress}
              activeOpacity={0.7}
              style={styles.iconButton}
            >
              <MaterialIcons name="menu" size={28} color="white" />
            </TouchableOpacity>

            <Text style={styles.title} className="font-playwrite">
              Bopplo
            </Text>

            <TouchableOpacity 
              onPress={handleNotificationPress}
              activeOpacity={0.7}
              style={styles.iconButton}
            >
              <MaterialIcons name="notifications" size={28} color="white" />
            </TouchableOpacity>
          </View>

          <Animated.View 
            style={[
              styles.profileContainer,
              { 
                opacity: profileOpacity,
                transform: [{ translateY: profileTranslateY }],
              },
            ]}
          >
            <LinearGradient
              colors={['#1FAF8B', '#B886FA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientCircle}
            >
              <ImageBackground
                source={ProfileImage}
                style={styles.profileImage}
                imageStyle={styles.profileImageInner}
              />
            </LinearGradient>
            
            <View style={styles.profileTextContainer}>
              <Text style={styles.profileName}>Emily Tanaka</Text>
              <Text style={styles.profileLocation}>Sydney, Australia</Text>
            </View>
          </Animated.View>
        </View>
      </ImageBackground>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    overflow: 'hidden',
  },
  backgroundImage: {
    flex: 1,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 16,
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    color: 'white',
    opacity: 0.9,
    fontSize: 36,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  profileContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    paddingLeft: 5,
    marginBottom: 20,
  },
  gradientCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
  },
  profileImageInner: {
    borderRadius: 32,
  },
  profileTextContainer: {
    marginLeft: 16,
  },
  profileName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileLocation: {
    color: 'white',
    opacity: 0.7,
  },
});

export default React.memo(Header);