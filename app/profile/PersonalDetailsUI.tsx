import {
  Dimensions,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Modal,
  Linking,
  Alert,
  DimensionValue,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

type GenderOption = {
  label: string;
  value: string;
};

type SocialMedia = {
  id: string;
  name: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  connected?: boolean;
  appUrl: string;
  webUrl: string;
  connectedUrl: string;
  connectedWebUrl: string;
};

// Enhanced responsive breakpoints
const getDeviceType = () => {
  if (screenWidth >= 1194) return 'desktop'; // Large tablets/desktop
  if (screenWidth >= 834) return 'largeTablet'; // iPad Pro, large tablets
  if (screenWidth >= 744) return 'tablet'; // iPad, medium tablets
  if (screenWidth >= 428) return 'largeMobile'; // iPhone Pro Max, large phones
  if (screenWidth >= 375) return 'mobile'; // Standard phones
  return 'smallMobile'; // Small phones
};

interface ResponsiveValueTypes {
  headerPadding: number;
  titleSize: number;
  contentPadding: number;
  inputHeight: number;
  inputFontSize: number;
  labelFontSize: number;
  buttonHeight: number;
  buttonFontSize: number;
  iconSize: number;
  backIconSize: number;
  socialIconSize: number;
  maxButtonWidth: number;
  modalWidth: DimensionValue;
  maxModalWidth: number;
  spacing: {
    section: number;
    item: number;
    small: number;
  };
}

const getResponsiveValues = () => {
  const deviceType = getDeviceType();
  const isLandscape = screenWidth > screenHeight;

  const values: { [key: string]: ResponsiveValueTypes } = {
    desktop: {
      headerPadding: 80,
      titleSize: 32,
      contentPadding: 60,
      inputHeight: 64,
      inputFontSize: 18,
      labelFontSize: 18,
      buttonHeight: 56,
      buttonFontSize: 20,
      iconSize: 36,
      backIconSize: 36,
      socialIconSize: 28,
      maxButtonWidth: 480,
      modalWidth: '40%',
      maxModalWidth: 400,
      spacing: {
        section: 32,
        item: 20,
        small: 12
      }
    },
    largeTablet: {
      headerPadding: 60,
      titleSize: 28,
      contentPadding: 48,
      inputHeight: 60,
      inputFontSize: 17,
      labelFontSize: 17,
      buttonHeight: 56,
      buttonFontSize: 19,
      iconSize: 34,
      backIconSize: 34,
      socialIconSize: 26,
      maxButtonWidth: 420,
      modalWidth: '50%',
      maxModalWidth: 380,
      spacing: {
        section: 28,
        item: 18,
        small: 10
      }
    },
    tablet: {
      headerPadding: 40,
      titleSize: 24,
      contentPadding: 32,
      inputHeight: 56,
      inputFontSize: 16,
      labelFontSize: 16,
      buttonHeight: 52,
      buttonFontSize: 18,
      iconSize: 32,
      backIconSize: 32,
      socialIconSize: 24,
      maxButtonWidth: 380,
      modalWidth: '60%',
      maxModalWidth: 350,
      spacing: {
        section: 24,
        item: 16,
        small: 8
      }
    },
    largeMobile: {
      headerPadding: 24,
      titleSize: 20,
      contentPadding: 20,
      inputHeight: 52,
      inputFontSize: 15,
      labelFontSize: 15,
      buttonHeight: 50,
      buttonFontSize: 17,
      iconSize: 30,
      backIconSize: 30,
      socialIconSize: 22,
      maxButtonWidth: 350,
      modalWidth: '85%',
      maxModalWidth: 320,
      spacing: {
        section: 20,
        item: 14,
        small: 8
      }
    },
    mobile: {
      headerPadding: 20,
      titleSize: 18,
      contentPadding: 16,
      inputHeight: 48,
      inputFontSize: 14,
      labelFontSize: 14,
      buttonHeight: 48,
      buttonFontSize: 16,
      iconSize: 28,
      backIconSize: 28,
      socialIconSize: 20,
      maxButtonWidth: 328,
      modalWidth: '90%',
      maxModalWidth: 300,
      spacing: {
        section: 18,
        item: 12,
        small: 6
      }
    },
    smallMobile: {
      headerPadding: 16,
      titleSize: 16,
      contentPadding: 12,
      inputHeight: 44,
      inputFontSize: 13,
      labelFontSize: 13,
      buttonHeight: 44,
      buttonFontSize: 15,
      iconSize: 26,
      backIconSize: 26,
      socialIconSize: 18,
      maxButtonWidth: 280,
      modalWidth: '95%',
      maxModalWidth: 280,
      spacing: {
        section: 16,
        item: 10,
        small: 4
      }
    }
  };

  const currentValues = values[deviceType];
  
  // Adjust for landscape mode on mobile devices
  if (isLandscape && (deviceType === 'mobile' || deviceType === 'smallMobile' || deviceType === 'largeMobile')) {
    return {
      ...currentValues,
      headerPadding: Math.max(currentValues.headerPadding * 0.7, 12),
      contentPadding: Math.max(currentValues.contentPadding * 0.8, 12),
      spacing: {
        section: Math.max(currentValues.spacing.section * 0.7, 12),
        item: Math.max(currentValues.spacing.item * 0.8, 8),
        small: currentValues.spacing.small
      }
    };
  }

  return currentValues;
};

export default function PersonalDetailsUI() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('');
  const [address, setAddress] = useState('');
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [showSocialMediaPicker, setShowSocialMediaPicker] = useState(false);
  const [ dimensions ,setDimensions] = useState(Dimensions.get('window'));
  const [connectedSocialMedia, setConnectedSocialMedia] = useState<SocialMedia[]>([
    {
      id: 'instagram',
      name: 'Instagram',
      icon: 'logo-instagram',
      color: '#C13584',
      connected: false,
      appUrl: 'instagram://library/login',
      webUrl: 'https://www.instagram.com/accounts/login/',
      connectedUrl: 'instagram://user?username=',
      connectedWebUrl: 'https://www.instagram.com/',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: 'musical-notes',
      color: '#000000',
      connected: false,
      appUrl: 'snssdk1233://login',
      webUrl: 'https://www.tiktok.com/login',
      connectedUrl: 'snssdk1233://user',
      connectedWebUrl: 'https://www.tiktok.com/',
    },
  ]);
  
  const navigation = useNavigation();

  // Listen for orientation changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(() => window);
    });

    return () => subscription?.remove();
  }, []);

  const responsive = getResponsiveValues();
  const deviceType = getDeviceType();
  const isTabletOrLarger = ['tablet', 'largeTablet', 'desktop'].includes(deviceType);
  const footerHeight = Math.min(screenHeight * 0.25, 200); // Responsive footer height

  const genderOptions: GenderOption[] = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'None', value: 'none' },
  ];

  const availableSocialMedia: SocialMedia[] = [
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'logo-facebook',
      color: '#1877F2',
      appUrl: 'fb://login',
      webUrl: 'https://www.facebook.com/login/',
      connectedUrl: 'fb://profile/',
      connectedWebUrl: 'https://www.facebook.com/',
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'logo-twitter',
      color: '#1DA1F2',
      appUrl: 'twitter://login',
      webUrl: 'https://twitter.com/login',
      connectedUrl: 'twitter://user?screen_name=',
      connectedWebUrl: 'https://www.twitter.com/',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: 'logo-youtube',
      color: '#FF0000',
      appUrl: 'youtube://accounts.google.com/signin',
      webUrl: 'https://accounts.google.com/signin/v2/identifier?service=youtube',
      connectedUrl: 'youtube://channel/',
      connectedWebUrl: 'https://www.youtube.com/',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'logo-linkedin',
      color: '#0A66C2',
      appUrl: 'linkedin://login',
      webUrl: 'https://www.linkedin.com/login',
      connectedUrl: 'linkedin://profile/',
      connectedWebUrl: 'https://www.linkedin.com/',
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      icon: 'camera',
      color: '#FFFC00',
      appUrl: 'snapchat://login',
      webUrl: 'https://accounts.snapchat.com/accounts/login',
      connectedUrl: 'snapchat://add/',
      connectedWebUrl: 'https://www.snapchat.com/',
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      icon: 'logo-pinterest',
      color: '#BD081C',
      appUrl: 'pinterest://login',
      webUrl: 'https://www.pinterest.com/login/',
      connectedUrl: 'pinterest://user/',
      connectedWebUrl: 'https://www.pinterest.com/',
    },
    {
      id: 'discord',
      name: 'Discord',
      icon: 'chatbubbles',
      color: '#5865F2',
      appUrl: 'discord://login',
      webUrl: 'https://discord.com/login',
      connectedUrl: 'discord://users/',
      connectedWebUrl: 'https://discord.com/',
    },
    {
      id: 'twitch',
      name: 'Twitch',
      icon: 'game-controller',
      color: '#9146FF',
      appUrl: 'twitch://login',
      webUrl: 'https://www.twitch.tv/login',
      connectedUrl: 'twitch://user/',
      connectedWebUrl: 'https://www.twitch.tv/',
    },
  ];

  const isFormValid = firstName.trim() && lastName.trim() && gender.trim() && address.trim();

  const [fontsLoaded] = useFonts({
    'PoetsenOne-Regular': require('../../assets/fonts/Poetsen_One/PoetsenOne-Regular.ttf'),
    'Poppins-Regular': require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
  });

  const handleGenderSelect = (selectedGender: GenderOption) => {
    setGender(selectedGender.value);
    setShowGenderPicker(false);
  };

  const openSocialMediaApp = async (socialMedia: SocialMedia, isConnecting = false) => {
    try {
      const appUrl = isConnecting
        ? socialMedia.appUrl
        : socialMedia.connectedUrl || socialMedia.appUrl;
      const webUrl = isConnecting
        ? socialMedia.webUrl
        : socialMedia.connectedWebUrl || socialMedia.webUrl;

      const canOpenApp = await Linking.canOpenURL(appUrl);

      if (canOpenApp) {
        await Linking.openURL(appUrl);
      } else {
        await Linking.openURL(webUrl);
      }
    } catch (error) {
      console.error('Error opening social media:', error);
      Alert.alert(
        'Error',
        `Could not open ${socialMedia.name}. Please make sure the app is installed or try again later.`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleSocialMediaConnect = async (socialMediaId: string) => {
    const socialMedia = connectedSocialMedia.find((item) => item.id === socialMediaId);

    if (socialMedia && !socialMedia.connected) {
      await openSocialMediaApp(socialMedia, true);
      setTimeout(() => {
        setConnectedSocialMedia((prev) =>
          prev.map((item) => (item.id === socialMediaId ? { ...item, connected: true } : item))
        );
      }, 2000);
    } else if (socialMedia && socialMedia.connected) {
      await openSocialMediaApp(socialMedia, false);
    }
  };

  const handleAddSocialMedia = (newSocialMedia: SocialMedia) => {
    const isAlreadyAdded = connectedSocialMedia.some((item) => item.id === newSocialMedia.id);
    if (!isAlreadyAdded) {
      setConnectedSocialMedia((prev) => [...prev, { ...newSocialMedia, connected: false }]);
    }
    setShowSocialMediaPicker(false);
  };

  const handleRemoveSocialMedia = (socialMediaId: string) => {
    if (socialMediaId !== 'instagram' && socialMediaId !== 'tiktok') {
      setConnectedSocialMedia((prev) => prev.filter((item) => item.id !== socialMediaId));
    }
  };

  const getAvailableSocialMediaOptions = () => {
    return availableSocialMedia.filter(
      (item) => !connectedSocialMedia.some((connected) => connected.id === item.id)
    );
  };

  const getGenderDisplayText = () => {
    const selectedOption = genderOptions.find((option) => option.value === gender);
    return selectedOption ? selectedOption.label : 'Select your gender';
  };

  if (!fontsLoaded) return null;

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: responsive.headerPadding,
          paddingBottom: responsive.spacing.item,
          paddingTop: Platform.OS === 'ios' ? 50 : 24,
          marginTop: Platform.OS === 'ios' ? 40 : 28,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ 
              padding: responsive.spacing.small,
              width: responsive.backIconSize + responsive.spacing.item
            }}>
            <Ionicons name="arrow-back" size={responsive.backIconSize} color="black" />
          </TouchableOpacity>

          {/* Title - Centered */}
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text
              style={{
                fontFamily: 'PoetsenOne-Regular',
                fontWeight: '600',
                fontSize: responsive.titleSize,
                color: 'black',
                textAlign: 'center'
              }}>
              Personal Information
            </Text>
          </View>

          {/* Spacer for balance */}
          <View style={{ width: responsive.backIconSize + responsive.spacing.item + 2 }} />
        </View>
      </View>

      {/* ScrollView with proper padding */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: footerHeight + 40,
          paddingHorizontal: responsive.contentPadding,
          paddingTop: responsive.spacing.item,
        }}>
        
        {/* Form Container - Center content on larger screens */}
        <View style={{
          maxWidth: isTabletOrLarger ? 600 : '100%',
          width: '100%',
          alignSelf: 'center'
        }}>
          
          {/* First Name */}
          <View style={{ marginBottom: responsive.spacing.item }}>
            <Text
              style={{
                marginBottom: responsive.spacing.small,
                fontSize: responsive.labelFontSize,
                color: '#374151',
                fontFamily: 'Poppins-Regular',
              }}>
              First Name
            </Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter your first name"
              placeholderTextColor="#9CA3AF"
              style={{
                width: '100%',
                paddingHorizontal: responsive.spacing.item,
                paddingVertical: responsive.spacing.small + 4,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: isTabletOrLarger ? 12 : 8,
                backgroundColor: '#F9FAFB',
                fontFamily: 'Poppins-Regular',
                fontSize: responsive.inputFontSize,
                height: responsive.inputHeight,
              }}
            />
          </View>

          {/* Last Name */}
          <View style={{ marginBottom: responsive.spacing.item }}>
            <Text
              style={{
                marginBottom: responsive.spacing.small,
                fontSize: responsive.labelFontSize,
                color: '#374151',
                fontFamily: 'Poppins-Regular',
              }}>
              Last Name
            </Text>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter your last name"
              placeholderTextColor="#9CA3AF"
              style={{
                width: '100%',
                paddingHorizontal: responsive.spacing.item,
                paddingVertical: responsive.spacing.small + 4,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: isTabletOrLarger ? 12 : 8,
                backgroundColor: '#F9FAFB',
                fontFamily: 'Poppins-Regular',
                fontSize: responsive.inputFontSize,
                height: responsive.inputHeight,
              }}
            />
          </View>

          {/* Gender Picker */}
          <View style={{ marginBottom: responsive.spacing.item }}>
            <Text
              style={{
                marginBottom: responsive.spacing.small,
                fontSize: responsive.labelFontSize,
                color: '#374151',
                fontFamily: 'Poppins-Regular',
              }}>
              Gender
            </Text>
            <TouchableOpacity
              onPress={() => setShowGenderPicker(true)}
              style={{
                width: '100%',
                paddingHorizontal: responsive.spacing.item,
                paddingVertical: responsive.spacing.small + 4,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: isTabletOrLarger ? 12 : 8,
                backgroundColor: '#F9FAFB',
                height: responsive.inputHeight,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: responsive.inputFontSize,
                  color: gender ? '#374151' : '#9CA3AF',
                }}>
                {getGenderDisplayText()}
              </Text>
              <Ionicons name="chevron-down" size={responsive.socialIconSize} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* Address */}
          <View style={{ marginBottom: responsive.spacing.section }}>
            <Text
              style={{
                marginBottom: responsive.spacing.small,
                fontSize: responsive.labelFontSize,
                color: '#374151',
                fontFamily: 'Poppins-Regular',
              }}>
              Address
            </Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your address"
              placeholderTextColor="#9CA3AF"
              multiline={isTabletOrLarger}
              numberOfLines={isTabletOrLarger ? 2 : 1}
              style={{
                width: '100%',
                paddingHorizontal: responsive.spacing.item,
                paddingVertical: responsive.spacing.small + 4,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: isTabletOrLarger ? 12 : 8,
                backgroundColor: '#F9FAFB',
                fontFamily: 'Poppins-Regular',
                fontSize: responsive.inputFontSize,
                height: isTabletOrLarger ? responsive.inputHeight * 1.5 : responsive.inputHeight,
                textAlignVertical: isTabletOrLarger ? 'top' : 'center',
              }}
            />
          </View>

          {/* Social Media Section */}
          <View style={{ marginBottom: responsive.spacing.section * 1.5 }}>
            <Text
              style={{
                marginBottom: responsive.spacing.small + 4,
                fontSize: responsive.labelFontSize,
                color: '#374151',
                fontFamily: 'Poppins-Regular',
              }}>
              Link social media account
            </Text>

            {/* Dynamic Social Media List */}
            {connectedSocialMedia.map((socialMedia, index) => (
              <View
                key={socialMedia.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: responsive.spacing.item,
                  marginBottom: responsive.spacing.small + 4,
                  borderWidth: 1,
                  borderColor: socialMedia.connected ? '#008262' : '#E5E7EB',
                  borderRadius: isTabletOrLarger ? 12 : 8,
                  backgroundColor: socialMedia.connected ? '#F0FDF4' : '#F9FAFB',
                }}>
                <Ionicons
                  name={socialMedia.icon}
                  size={responsive.socialIconSize}
                  color={socialMedia.color}
                  style={{ marginRight: responsive.spacing.small + 4 }}
                />
                <Text
                  style={{
                    flex: 1,
                    fontSize: responsive.inputFontSize,
                    color: '#374151',
                    fontFamily: 'Poppins-Regular',
                  }}>
                  {socialMedia.name}
                </Text>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => handleSocialMediaConnect(socialMedia.id)}
                    style={{
                      paddingHorizontal: responsive.spacing.small + (isTabletOrLarger ? 6 : 2),
                      paddingVertical: responsive.spacing.small + (isTabletOrLarger ? 2 : 0),
                      backgroundColor: socialMedia.connected ? '#008262' : 'white',
                      borderWidth: 1,
                      borderColor: socialMedia.connected ? '#008262' : '#E5E7EB',
                      borderRadius: isTabletOrLarger ? 10 : 8,
                      marginRight: responsive.spacing.small,
                    }}>
                    <Text
                      style={{
                        fontSize: responsive.inputFontSize - (isTabletOrLarger ? 1 : 2),
                        color: socialMedia.connected ? 'white' : '#6B7280',
                        fontFamily: 'Poppins-Regular',
                      }}>
                      {socialMedia.connected ? 'Connected' : `Connect ${socialMedia.name}`}
                    </Text>
                  </TouchableOpacity>

                  {/* Remove button for non-default social media */}
                  {socialMedia.id !== 'instagram' && socialMedia.id !== 'tiktok' && (
                    <TouchableOpacity
                      onPress={() => handleRemoveSocialMedia(socialMedia.id)}
                      style={{
                        padding: responsive.spacing.small,
                      }}>
                      <Ionicons name="close-circle" size={responsive.socialIconSize} color="#EF4444" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {/* Add More Social Media */}
            {getAvailableSocialMediaOptions().length > 0 && (
              <TouchableOpacity
                onPress={() => setShowSocialMediaPicker(true)}
                style={{
                  alignItems: 'center',
                  padding: responsive.spacing.item,
                  marginBottom: responsive.spacing.item,
                  borderColor: '#D1D5DB',
                  borderRadius: isTabletOrLarger ? 12 : 8,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons
                    name="add-circle-outline"
                    size={responsive.socialIconSize}
                    color="#6B7280"
                    style={{ marginRight: responsive.spacing.small }}
                  />
                  <Text
                    style={{
                      fontSize: responsive.inputFontSize,
                      color: '#6B7280',
                      fontFamily: 'Poppins-Regular',
                    }}>
                    add more social media
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Gender Picker Modal */}
      <Modal
        visible={showGenderPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowGenderPicker(false)}>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: responsive.spacing.item,
          }}
          activeOpacity={1}
          onPress={() => setShowGenderPicker(false)}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: isTabletOrLarger ? 16 : 12,
              paddingVertical: responsive.spacing.section,
              width: responsive.modalWidth,
              maxWidth: responsive.maxModalWidth,
            }}
            onStartShouldSetResponder={() => true}>
            <Text
              style={{
                fontSize: responsive.inputFontSize + 4,
                fontWeight: '600',
                color: '#374151',
                textAlign: 'center',
                marginBottom: responsive.spacing.section,
                fontFamily: 'Poppins-Regular',
              }}>
              Select Gender
            </Text>

            {genderOptions.map((option, index) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => handleGenderSelect(option)}
                style={{
                  paddingVertical: responsive.spacing.item,
                  paddingHorizontal: responsive.spacing.section,
                  borderBottomWidth: index < genderOptions.length - 1 ? 1 : 0,
                  borderBottomColor: '#E5E7EB',
                }}>
                <Text
                  style={{
                    fontSize: responsive.inputFontSize,
                    color: gender === option.value ? '#008262' : '#374151',
                    fontFamily: 'Poppins-Regular',
                    fontWeight: gender === option.value ? '600' : '400',
                  }}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              onPress={() => setShowGenderPicker(false)}
              style={{
                marginTop: responsive.spacing.section,
                paddingVertical: responsive.spacing.small + 4,
                paddingHorizontal: responsive.spacing.section,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: responsive.inputFontSize,
                  color: '#6B7280',
                  fontFamily: 'Poppins-Regular',
                }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Social Media Picker Modal */}
      <Modal
        visible={showSocialMediaPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSocialMediaPicker(false)}>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: responsive.spacing.item,
          }}
          activeOpacity={1}
          onPress={() => setShowSocialMediaPicker(false)}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: isTabletOrLarger ? 16 : 12,
              paddingVertical: responsive.spacing.section,
              width: responsive.modalWidth,
              maxWidth: responsive.maxModalWidth + 50,
              maxHeight: '70%',
            }}
            onStartShouldSetResponder={() => true}>
            <Text
              style={{
                fontSize: responsive.inputFontSize + 4,
                fontWeight: '600',
                color: '#374151',
                textAlign: 'center',
                marginBottom: responsive.spacing.section,
                fontFamily: 'Poppins-Regular',
              }}>
              Add Social Media
            </Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {getAvailableSocialMediaOptions().map((socialMedia, index) => (
                <TouchableOpacity
                  key={socialMedia.id}
                  onPress={() => handleAddSocialMedia(socialMedia)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: responsive.spacing.item,
                    paddingHorizontal: responsive.spacing.section,
                    borderBottomWidth: index < getAvailableSocialMediaOptions().length - 1 ? 1 : 0,
                    borderBottomColor: '#E5E7EB',
                  }}>
                  <Ionicons
                    name={socialMedia.icon}
                    size={responsive.socialIconSize + 4}
                    color={socialMedia.color}
                    style={{ marginRight: responsive.spacing.small + 4 }}
                  />
                  <Text
                    style={{
                      fontSize: responsive.inputFontSize,
                      color: '#374151',
                      fontFamily: 'Poppins-Regular',
                      flex: 1,
                    }}>
                    {socialMedia.name}
                  </Text>
                  <Ionicons name="add-circle-outline" size={responsive.socialIconSize} color="#008262" />
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowSocialMediaPicker(false)}
              style={{
                marginTop: responsive.spacing.section,
                paddingVertical: responsive.spacing.small + 4,
                paddingHorizontal: responsive.spacing.section,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: responsive.inputFontSize,
                  color: '#6B7280',
                  fontFamily: 'Poppins-Regular',
                }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Fixed Footer */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: footerHeight,
          backgroundColor: 'transparent',
        }}>
        {/* Background Illustration */}
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '100%',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}>
          <Image
            source={require('../../assets/images/ca900359-2796-4c10-b1dd-cf0f2adc19ee_removalai_preview 1.png')}
            style={{
              width: '100%',
              height: '85%',
            }}
            resizeMode="contain"
          />
        </View>

        {/* Save Button */}
        <View
          style={{
            position: 'absolute',
            bottom: Platform.OS === 'ios' ? 
              (isTabletOrLarger ? 60 : 40) : 
              (isTabletOrLarger ? 50 : 30),
            left: responsive.contentPadding,
            right: responsive.contentPadding,
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={{
              borderRadius: isTabletOrLarger ? 16 : 12,
              width: '100%',
              maxWidth: responsive.maxButtonWidth,
              height: responsive.buttonHeight,
              overflow: 'hidden',
            }}
            disabled={!isFormValid}>
            <LinearGradient
              colors={isFormValid ? ['#008262', '#003325'] : ['#9CA3AF', '#6B7280']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flex: 1,
                borderRadius: isTabletOrLarger ? 16 : 12,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: responsive.buttonFontSize,
                  fontWeight: '600',
                  color: '#fff',
                }}>
                Save details
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}