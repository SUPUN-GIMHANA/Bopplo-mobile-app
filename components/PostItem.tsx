import React, { useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { RootState } from '../store/store';
import { toggleLike, toggleSave, toggleExpand } from '../store/slices/postsSlice';

interface Post {
  id: number;
  name: string;
  time: string;
  postHead: string;
  text: string;
  image: any[];
  profile: any;
}

interface PostItemProps {
  post: Post;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const dispatch = useDispatch();
  const { likedPosts, savedPosts, expandedPosts } = useSelector((state: RootState) => state.posts);
  const animation = useRef(new Animated.Value(0)).current;
  const lastTap = useRef(0);

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      if (!likedPosts[post.id]) {
        dispatch(toggleLike(post.id));
        animateHeart();
      }
    }
    lastTap.current = now;
  };

  const animateHeart = () => {
    animation.setValue(0);
    Animated.sequence([
      Animated.timing(animation, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(animation, { toValue: 0, duration: 300, delay: 200, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View className="mb-4 w-[95%]">
      <View className="relative h-[47%] rounded-xl overflow-hidden">
        <TouchableOpacity activeOpacity={1} onPress={handleDoubleTap}>
          <Image source={post.image[0]} className="w-full h-full" />
          
          <Animated.View 
            className="absolute inset-0 justify-center items-center"
            style={{ opacity: animation }}
          >
            <Ionicons name="heart" size={100} color="red" />
          </Animated.View>
          
          <View className="absolute right-3 top-[18%] bg-white/60 rounded-full py-1 px-1">
            <TouchableOpacity 
              className="w-10 h-10 bg-white/60 rounded-full my-1 justify-center items-center"
              onPress={() => dispatch(toggleLike(post.id))}
            >
              <Ionicons 
                name={likedPosts[post.id] ? "heart" : "heart-outline"} 
                size={20} 
                color={likedPosts[post.id] ? "red" : "white"} 
              />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 bg-white/60 rounded-full my-1 justify-center items-center">
              <Ionicons name="chatbubble-outline" size={20} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 bg-white/60 rounded-full my-1 justify-center items-center">
              <Ionicons name="send-outline" size={20} color="white" />
            </TouchableOpacity>
            <TouchableOpacity 
              className="w-10 h-10 bg-white/60 rounded-full my-1 justify-center items-center"
              onPress={() => dispatch(toggleSave(post.id))}
            >
              <Ionicons 
                name={savedPosts[post.id] ? "bookmark" : "bookmark-outline"} 
                size={20} 
                color={savedPosts[post.id] ? "yellow" : "white"} 
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
      
      <View className="absolute bottom-2 left-2 right-2 bg-black/30 rounded-lg p-3">
        <Text className="text-white font-bold text-base mb-2">{post.postHead}</Text>
        <Text className="text-white text-sm">
          {expandedPosts[post.id] ? post.text : `${post.text.substring(0, 100)}...`}
          <Text 
            className="text-blue-500 text-sm font-semibold"
            onPress={() => dispatch(toggleExpand(post.id))}
          >
            {expandedPosts[post.id] ? ' see less ▲' : ' see more ▼'}
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default PostItem;