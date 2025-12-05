import { Dimensions, PixelRatio, Platform, StatusBar } from 'react-native';
import { DeviceType, DeviceCategory, ResponsiveSizes } from '../types/types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const BREAKPOINTS = {
  xs: 320,
  sm: 375,
  md: 390,
  lg: 414,
  xl: 768,
  xxl: 1024,
};

export const getDeviceType = (): DeviceType => {
  if (screenWidth <= BREAKPOINTS.xs) return 'xs';
  if (screenWidth <= BREAKPOINTS.sm) return 'sm';
  if (screenWidth <= BREAKPOINTS.md) return 'md';
  if (screenWidth <= BREAKPOINTS.lg) return 'lg';
  if (screenWidth <= BREAKPOINTS.xl) return 'xl';
  return 'xxl';
};

export const getDeviceCategory = (): DeviceCategory => {
  return screenWidth >= BREAKPOINTS.xl ? 'tablet' : 'phone';
};

export const getSafeAreaTop = (): number => {
  if (Platform.OS === 'ios') {
    return screenHeight >= 812 ? 44 : 20;
  }
  return StatusBar.currentHeight || 0;
};

export const RESPONSIVE_SIZES: ResponsiveSizes = {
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
    xs: Math.max(16, 16 * PixelRatio.get() * 0.4),
    sm: Math.max(18, 18 * PixelRatio.get() * 0.4),
    md: Math.max(20, 20 * PixelRatio.get() * 0.4),
    lg: Math.max(22, 22 * PixelRatio.get() * 0.4),
    xl: Math.max(24, 24 * PixelRatio.get() * 0.4),
    xxl: Math.max(26, 26 * PixelRatio.get() * 0.4),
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

export const getResponsiveValue = (category: keyof ResponsiveSizes): number => {
  const deviceType = getDeviceType();
  return RESPONSIVE_SIZES[category][deviceType];
};