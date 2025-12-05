import { View, Text, Image, ImageBackground, Animated, Easing } from "react-native";
import { useEffect, useRef } from "react";
import "../global.css";
import { LinearGradient } from "expo-linear-gradient";
import { useSplashRedirect } from "navigation/useSplashRedirect";

export default function App() {
  useSplashRedirect();
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <ImageBackground
      source={require("../assets/images/Cheap-travel 2.png")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <LinearGradient
        colors={[
          "rgba(0, 149, 112, 0.8)",
          "rgba(0, 75, 56, 0.7)",
          "rgba(0, 51, 37, 0.4)",
          "rgba(0, 0, 0, 0.6)",
        ]}
        className="flex-1 items-center justify-center"
      >
        <View className="flex items-center">
          <Image source={require("../assets/images/logo.png")} style={{ opacity: 0.8 }}></Image>
          <View className="flex flex-row items-center">
            <Text className="font-playwrite text-[60px] text-[#1FAF8B]">Boppl</Text>
            <Animated.Image
              source={require("../assets/images/Ellipse 1.png")}
              style={{
                width: 30,
                height: 30,
                marginLeft: 5,
                marginTop: 20,
                transform: [{ rotate: spin }],
              }}
            />
          </View>
        </View>
        <View className="absolute bottom-10 flex items-center">
          <Image source={require("../assets/images/New Cypso Logo.png")} style={{
            opacity: 0.7, 
            width: 60,
            height: 60,
          }}></Image>
          <View className="flex flex-row gap-2">
            <Text className="text-white text-xl opacity-[0.8]">from</Text>
            <Text className="text-white text-xl">CYPSO LABS</Text>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}
