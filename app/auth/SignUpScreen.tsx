import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive helper functions
const wp = (percentage: number) => {
  return (percentage * screenWidth) / 100;
};

const hp = (percentage: number) => {
  return (percentage * screenHeight) / 100;
};

const isTablet = screenWidth >= 768;
const isSmallDevice = screenWidth < 375;

export default function SignUpScreen() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton}>
        <Ionicons name="arrow-back" size={isTablet ? 28 : 24} color="#000" />
      </TouchableOpacity>

      <Text style={styles.title}>Join Our Travel Community!</Text>
      <Text style={styles.subtitle}>
        Today is a new day. It&#39;s your day. You shape it. Sign in to start managing your trip.
      </Text>

      <Image
        source={require('../../assets/images/SignupPage.png')}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.formContainer}>
        <TextInput
          placeholder="Enter your email *"
          style={styles.input}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Enter username *"
          style={styles.input}
          placeholderTextColor="#999"
        />

        <View style={styles.phoneRow}>
          <TextInput value="+94" style={styles.countryCode} editable={false} />
          <TextInput
            placeholder="Enter contact number *"
            style={styles.phoneInput}
            keyboardType="phone-pad"
            placeholderTextColor="#999"
          />
        </View>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => router.replace('profile/ProfileScreen')}
          activeOpacity={0.8}>
          <Text style={styles.signupButtonText}>Sign up</Text>
        </TouchableOpacity>

        <Text style={styles.loginText}>
          Already have an account?{' '}
          <TouchableOpacity onPress={() => router.replace('auth/LoginScreen')}>
            <Text style={styles.loginLink}>Log in</Text>
          </TouchableOpacity>
        </Text>

        <Text style={styles.or}>or</Text>

        <View style={styles.socialIcons}>
          <TouchableOpacity style={styles.icon} activeOpacity={0.7}>
            <Image
              source={require('../../assets/images/GoogleIcon.png')}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.icon} activeOpacity={0.7}>
            <Image
              source={require('../../assets/images/AppleIcon.png')}
              style={styles.socialIconImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: wp(2),
    paddingBottom: hp(2),
    minHeight: screenHeight,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginTop: hp(3),
    marginBottom: hp(-2),
    padding: wp(2),
    top: 26,
  },
  title: {
    fontSize: isTablet ? 32 : isSmallDevice ? 20 : 24,
    textAlign: 'center',
    marginTop: hp(1),
    fontFamily: 'PoetsenOne-Regular',
    color: '#333',
    paddingHorizontal: wp(1),
  },
  subtitle: {
    textAlign: 'center',
    fontSize: isTablet ? 16 : isSmallDevice ? 12 : 14,
    color: '#555',
    marginVertical: hp(1.12),
    fontFamily: 'Poppins-Medium',
    lineHeight: isTablet ? 24 : isSmallDevice ? 18 : 20,
    paddingHorizontal: wp(3),
  },
  image: {
    width: isTablet ? wp(50) : wp(75),
    height: isTablet ? wp(50) : wp(75),
    alignSelf: 'center',
    marginVertical: hp(1),
    maxWidth: 350,
    maxHeight: 350,
  },
  formContainer: {
    width: '100%',
    maxWidth: isTablet ? 400 : '100%',
    alignSelf: 'center',
    paddingHorizontal: isTablet ? 0 : wp(3),
  },
  input: {
    width: '100%',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    marginBottom: hp(1.1),
    fontFamily: 'Poppins-Medium',
    fontSize: isTablet ? 16 : isSmallDevice ? 14 : 15,
    backgroundColor: '#fafafa',
  },
  phoneRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: hp(1.1),
    gap: wp(1.5),
  },
  countryCode: {
    width: wp(15),
    minWidth: 60,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: wp(2),
    paddingVertical: hp(1.8),
    fontFamily: 'Poppins-Medium',
    fontSize: isTablet ? 16 : isSmallDevice ? 14 : 15,
    backgroundColor: '#fafafa',
    textAlign: 'center',
  },
  phoneInput: {
    flex: 1,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.8),
    fontFamily: 'Poppins-Medium',
    fontSize: isTablet ? 16 : isSmallDevice ? 14 : 15,
    backgroundColor: '#fafafa',
  },
  signupButton: {
    backgroundColor: '#006400',
    borderRadius: 12,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(5),
    alignItems: 'center',
    marginTop: hp(2),
    shadowColor: '#006400',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  signupButtonText: {
    color: '#fff',
    fontSize: isTablet ? 15 : isSmallDevice ? 14 : 16,
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },
  loginText: {
    marginTop: hp(1),
    fontSize: isTablet ? 15 : isSmallDevice ? 12 : 13,
    textAlign: 'center',
    color: '#333',
    fontFamily: 'Poppins-Medium',
    paddingHorizontal: wp(3),
  },
  loginLink: {
    color: '#1ca7ec',
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
    top: hp(1),
  },
  or: {
    marginVertical: hp(1.5),
    fontSize: isTablet ? 14 : isSmallDevice ? 11 : 12,
    color: '#aaa',
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(3),
    marginBottom: hp(3),
    paddingHorizontal: wp(10),
  },
  icon: {
    padding: wp(3),
    borderRadius: 12,
    borderColor: '#ddd',
    borderWidth: 1,
    backgroundColor: '#f8f8f8',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  socialIconImage: {
    width: isTablet ? 28 : 24,
    height: isTablet ? 28 : 24,
  },
});
