import { createSlice } from "@reduxjs/toolkit";

const postSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    postCount: 0,
    postCat: [],
    loading: false,
    isCreated: false,
    post: null,
  },
  reducers: {
    setPosts(state, action) {
      state.posts = action.payload;
    },
    setPostCount(state, action) {
      state.postCount = action.payload;
    },
    setPostCat(state, action) {
      state.postCat = action.payload;
    },
    setLoading(state) {
      state.loading = true;
    },
    clearLoading(state) {
      state.loading = false;
    },
    setIsCreated(state) {
      state.isCreated = true;
      state.loading = false;
    },
    clearIsCreated(state) {
      state.isCreated = false;
    },
    setPost(state, action) {
      state.post = action.payload;
    },
    setPostLike(state, action) {
      state.post.likes = action.payload.likes;
    },
    deletePost(state, action) {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },
    addCommentPost(state, action) {
      state.post.comments.push(action.payload);
    },
    updateCommentPost(state, action) {
      state.post.comments = state.post.comments.map((comment) =>
        comment._id === action.payload._id ? action.payload : comment,
      );
    },
    deletePostComment(state, action) {
      const comment = state.post.comments.find((c) => c._id === action.payload);
      const commentIndex = state.post.comments.indexOf(comment);
      state.post.comments.splice(commentIndex, 1);
    },
  },
});

const postReducer = postSlice.reducer;
const postActions = postSlice.actions;
export { postReducer, postActions };
