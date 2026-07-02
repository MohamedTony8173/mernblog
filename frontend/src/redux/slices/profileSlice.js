import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    profile: null,
    loading: false,
    isDeleted: false,
    usersCounts: null,
    profiles: [],
  },
  reducers: {
    setProfile(state, action) {
      state.profile = action.payload;
    },
    setProfilePhoto(state, action) {
      if (state.profile) {
        state.profile.profilePhoto = action.payload;
      }
    },
    setUpdateProfile(state, action) {
      state.profile = action.payload;
    },
    setLoading(state) {
      state.loading = true;
    },
    clearLoading(state) {
      state.loading = false;
    },
    setIsProfileDeleted(state) {
      state.isDeleted = true;
      state.loading = false;
    },
    clearIsProfileDeleted(state) {
      state.isDeleted = false;
    },
    setUserCount(state, action) {
      state.usersCounts = action.payload;
    },
    setProfiles(state, action) {
      state.profiles = action.payload;
    },
  },
});

const profileReducer = profileSlice.reducer;
const profileActions = profileSlice.actions;
export { profileReducer, profileActions };
