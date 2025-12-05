import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function FollowersPage() {
  const router = useRouter();
  const handleProfilePress = () => {
    router.replace('profile/ProfileScreen');
  };

  return (
    <>
      <Text className='absolute items-center'>Followers</Text>

      <TouchableOpacity
        className="relative top-[34vh] m-5 items-center justify-center rounded-lg bg-blue-500 py-3"
        onPress={handleProfilePress}>
        <Text className="text-base font-semibold text-white">Profile Screen</Text>
      </TouchableOpacity>
    </>
  );
}
