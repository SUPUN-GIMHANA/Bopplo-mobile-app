import React, { useRef } from 'react';
import { View, Animated, StyleSheet, StatusBar } from 'react-native';
import Header from 'components/Header';
import PostSlide from 'components/PostSlide';

const HomePage = () => {
    const scrollY = useRef(new Animated.Value(0)).current;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <Header scrollY={scrollY} />

            <Animated.FlatList
                data={[{ key: 'postSlide' }]}
                renderItem={() => (
                    <>
                        {/* <StorySlide /> */}
                        <PostSlide />
                        <PostSlide />
                    </>
                )}
                contentContainerStyle={{ paddingBottom: 50, paddingTop: 260 }}
                showsVerticalScrollIndicator={false}
                scrollEventThrottle={16}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: false }
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
});

export default HomePage;