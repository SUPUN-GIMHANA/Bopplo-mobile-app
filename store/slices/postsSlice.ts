import { createSlice } from '@reduxjs/toolkit';
import { posts } from '../../data/postData';

interface PostsState {
  posts: typeof posts;
  likedPosts: { [key: string]: boolean };
  savedPosts: { [key: string]: boolean };
  expandedPosts: { [key: string]: boolean };
}

const initialState: PostsState = {
  posts,
  likedPosts: {},
  savedPosts: {},
  expandedPosts: {},
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    toggleLike: (state, action) => {
      const postId = action.payload;
      state.likedPosts[postId] = !state.likedPosts[postId];
    },
    toggleSave: (state, action) => {
      const postId = action.payload;
      state.savedPosts[postId] = !state.savedPosts[postId];
    },
    toggleExpand: (state, action) => {
      const postId = action.payload;
      state.expandedPosts[postId] = !state.expandedPosts[postId];
    },
  },
});

export const { toggleLike, toggleSave, toggleExpand } = postsSlice.actions;
export default postsSlice.reducer;