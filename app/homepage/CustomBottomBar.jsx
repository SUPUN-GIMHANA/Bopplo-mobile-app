import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Responsive calculations
const isTablet = width >= 768;
const isSmallPhone = width < 360;

// Responsive dimensions
const getResponsiveDimensions = () => {
  let tabHeight, fabSize, iconSize, addIconSize;

  if (isTablet) {
    tabHeight = 100;
    fabSize = 85;
    iconSize = 32;
    addIconSize = 36;
  } else if (isSmallPhone) {
    tabHeight = 70;
    fabSize = 60;
    iconSize = 24;
    addIconSize = 26;
  } else {
    tabHeight = 80;
    fabSize = 70;
    iconSize = 28;
    addIconSize = 30;
  }

  return { tabHeight, fabSize, iconSize, addIconSize };
};

export default function CustomBottomBar() {
  const router = useRouter();
  const { tabHeight, fabSize, iconSize, addIconSize } = getResponsiveDimensions();

  // Responsive notch calculations
  const notchRadius = fabSize / 2 + (isTablet ? 20 : isSmallPhone ? 12 : 15);
  const notchCurveControl = isTablet ? 20 : isSmallPhone ? 8 : 10;
  const notchCurveHeight = isTablet ? 18 : isSmallPhone ? 12 : 15;

  const notchPath = `
    M0,0
    H${(width - notchRadius * 2) / 2.8}
    C${(width - notchRadius * 2) / 2 + notchCurveControl},0
     ${(width - notchRadius * 2) / 2 + notchCurveHeight},${notchRadius}
     ${width / 2},${notchRadius}
    C${(width + notchRadius * 2) / 2 - notchCurveHeight},${notchRadius}
     ${(width + notchRadius * 2) / 2 - notchCurveControl},0
     ${(width + notchRadius * 2) / 1.55},0
    H${width}
    V${tabHeight}
    H0
    Z
  `;

  // Responsive positioning
  const getIconPositioning = () => {
    if (isTablet) {
      return {
        iconWrapper1: { left: -30 },
        iconWrapper2: { left: -35 },
        iconWrapper3: { left: 30 },
        iconWrapper4: { left: 35 },
        paddingHorizontal: 40,
      };
    } else if (isSmallPhone) {
      return {
        iconWrapper1: { left: -15 },
        iconWrapper2: { left: -20 },
        iconWrapper3: { left: 15 },
        iconWrapper4: { left: 15 },
        paddingHorizontal: 15,
      };
    } else {
      return {
        iconWrapper1: { left: -20 },
        iconWrapper2: { left: -25 },
        iconWrapper3: { left: 20 },
        iconWrapper4: { left: 20 },
        paddingHorizontal: 20,
      };
    }
  };

  const iconPositioning = getIconPositioning();

  return (
    <View style={[styles.container, { bottom: isTablet ? -25 : -20 }]}>
      <Svg
        width={width}
        height={tabHeight + (isTablet ? 30 : 20)}
        style={styles.svgStyle}>
        <Path d={notchPath} fill="#fff" />
      </Svg>

      <TouchableOpacity
        style={[
          styles.fab,
          {
            bottom: tabHeight / 2,
            width: fabSize,
            height: fabSize,
            borderRadius: fabSize / 2,
          }
        ]}
        onPress={() => router.replace('post/PostScreenUI')}>
        <Icon name="add" size={addIconSize} color="#fff" />
      </TouchableOpacity>

      {/* Icons */}
      <View style={[
        styles.iconRow,
        {
          height: tabHeight,
          paddingHorizontal: iconPositioning.paddingHorizontal,
          top: isTablet ? -30 : -25
        }
      ]}>
        <TouchableOpacity
          style={[styles.iconWrapper, iconPositioning.iconWrapper1]}
          onPress={() => router.replace('homepage/HomePage')}>
          <Icon name="home-outline" size={iconSize} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconWrapper, iconPositioning.iconWrapper2]}
          onPress={() => router.replace('travel/TravelRouteScreen')}>
          <Icon name="compass-outline" size={iconSize} color="#000" />
        </TouchableOpacity>

        <View style={{ width: fabSize }} />

        <TouchableOpacity style={[styles.iconWrapper, iconPositioning.iconWrapper3]}>
          <Icon name="mail-outline" size={iconSize - 2} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconWrapper, iconPositioning.iconWrapper4]}
          onPress={() => router.replace('profile/PublicProfileScreen')}>
          <Icon name="person-outline" size={iconSize} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width,
    alignItems: 'center',
  },
  svgStyle: {
    position: 'absolute',
    bottom: 0,
  },
  iconRow: {
    flexDirection: 'row',
    width,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  iconWrapper: {
    flex: 1,
    alignItems: 'center',
    // Hit area expansion for better touch experience
    paddingVertical: 10,
  },
  fab: {
    position: 'absolute',
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    // Enhanced touch area
    zIndex: 1,
  },
});