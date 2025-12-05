import { View, Text, Image, ImageBackground, StyleSheet } from 'react-native'
import { posts as postData } from 'data/postData'
import { LinearGradient } from 'expo-linear-gradient'

interface Post {
    id: number;
    name: string;
    time: string;
    postHead: string;
    text: string;
    image_video: any[];
    profile: any;
    likes: number;
    comments: number;
    shares: number;
}

const PostSlide = () => {
    return (
        <>
            {postData.map((post: Post, index: number) => (
                <View className='w-full h-[500px] flex flex-col items-center justify-center pb-5 rounded-3xl relative' key={post.id}>
                    {/* Post Image */}
                    <Image
                        source={post.image_video[0]}
                        className='w-[95%] h-full rounded-2xl absolute'
                        resizeMode='cover'
                    />
                    
                    {/* Top Profile Section */}
                    <View className='w-full h-16 flex flex-row items-center justify-between px-5 absolute top-5 z-10'>
                        <View className='flex flex-row items-center'>
                            <LinearGradient
                                colors={['#1FAF8B', '#B886FA']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.gradientCircle}
                            >
                                <ImageBackground
                                    source={post.profile}
                                    className='w-full h-full rounded-full'
                                    imageStyle={{ borderRadius: 50 }}
                                />
                            </LinearGradient>
                            <View className='ml-3'>
                                <Text className='text-white font-semibold text-lg' style={styles.textShadow}>
                                    {post.name}
                                </Text>
                                <Text className='text-gray-300 text-sm' style={styles.textShadow}>
                                    {post.time}
                                </Text>
                            </View>
                        </View>
                        <Text className='text-white text-sm' style={styles.textShadow}>
                            1/{post.image_video.length}
                        </Text>
                    </View>
                    
                    {/* Bottom Caption Section */}
                    <View className='w-[95%] absolute bottom-5 left-5 z-10'>
                        <Text className='text-white text-lg font-medium mb-1' style={styles.textShadow}>
                            {post.postHead}
                        </Text>
                        <Text className='text-white text-sm' style={styles.textShadow}>
                            {post.text.length > 100 ? post.text.substring(0, 100) + '...' : post.text}
                            <Text className='text-gray-300'> see more</Text>
                        </Text>
                    </View>
                </View>
            ))}
        </>
    )
}

const styles = StyleSheet.create({
    gradientCircle: {
        width: 45,
        height: 45,
        borderRadius: 34,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 3,
    },
    textShadow: {
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
})

export default PostSlide