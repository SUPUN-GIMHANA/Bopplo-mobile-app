import React from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';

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

export default function LoginScreen() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Medium': require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backButton} onPress={()=> router.replace('welcome/LoadingPage')}>
          <Ionicons name="arrow-back" size={isTablet ? 28 : 24} color="black" />
        </TouchableOpacity>

        <Text style={styles.title}>Welcome Back Bopplo</Text>
        <Text style={styles.subtitle}>
          Today is a new day. It is your day. You shape it. Sign in to start managing your trip.
        </Text>

        <Image
          source={require('../../assets/images/LoginPage.png')}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter your email/username/phone"
            placeholderTextColor="#999"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.forgot}
            onPress={() => router.replace('resetpassword/ResetPasswordEmail')}
            activeOpacity={0.7}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.replace('screens/home/page')}
            activeOpacity={0.8}>
            <Text style={styles.loginButtonText}>Log in</Text>
          </TouchableOpacity>

          <Text style={styles.orText}>
            New on our Platform?{' '}
            <TouchableOpacity onPress={() => router.replace('auth/SignUpScreen')}>
              <Text style={styles.createAccount}>Create account</Text>
            </TouchableOpacity>
          </Text>

          <Text style={styles.or}>OR</Text>

          <View style={styles.socialIcons}>
            <TouchableOpacity style={styles.icon} activeOpacity={0.7}>
              <AntDesign name="google" size={isTablet ? 28 : 24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.icon} activeOpacity={0.7}>
              <AntDesign name="apple1" size={isTablet ? 28 : 24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: wp(0.5),
    paddingVertical: hp(0.5),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: screenHeight - 100, // Account for SafeAreaView
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: hp(-5),
    padding: wp(2),
    top: hp(0.5),
  },
  title: {
    fontSize: isTablet ? 32 : isSmallDevice ? 20 : 24,
    textAlign: 'center',
    marginTop: hp(1),
    fontFamily: 'PoetsenOne-Regular',
    color: '#333',
    paddingHorizontal: wp(2),
  },
  subtitle: {
    textAlign: 'center',
    fontSize: isTablet ? 16 : isSmallDevice ? 12 : 14,
    color: '#555',
    marginVertical: hp(1),
    fontFamily: 'Poppins-Medium',
    lineHeight: isTablet ? 24 : isSmallDevice ? 18 : 20,
    paddingHorizontal: wp(5),
  },
  image: {
    width: isTablet ? wp(50) : wp(70),
    height: isTablet ? wp(50) : wp(70),
    marginVertical: hp(1),
    alignSelf: 'center',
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
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.4),
    marginVertical: hp(1),
    fontFamily: 'Poppins-Medium',
    fontSize: isTablet ? 16 : isSmallDevice ? 14 : 15,
    backgroundColor: '#fafafa',
  },
  forgot: {
    alignSelf: 'flex-end',
    paddingVertical: hp(0.7),
  },
  forgotText: {
    color: '#1ca7ec',
    fontSize: isTablet ? 15 : isSmallDevice ? 12 : 13,
    marginBottom: hp(1),
    fontFamily: 'Poppins-Medium',
  },
  loginButton: {
    backgroundColor: '#006400',
    borderRadius: 12,
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    width: '100%',
    alignItems: 'center',
    marginVertical: hp(1),
    shadowColor: '#006400',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: isTablet ? 18 : isSmallDevice ? 14 : 16,
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },
  orText: {
    marginTop: hp(2),
    fontSize: isTablet ? 16 : isSmallDevice ? 12 : 14,
    color: '#333',
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },
  createAccount: {
    color: '#1ca7ec',
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
    top: hp(1),
    fontSize: isTablet ? 16 : isSmallDevice ? 12 : 14,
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
    gap: wp(5),
    marginBottom: hp(2),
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
});
