import { profileActions } from "../slices/profileSlice";
import request from "../../utils/request";
import { toast } from "react-toastify";
import { authActions } from "../slices/authSlice";

// get user
function getUserProfile(userId) {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/users/profile/${userId}`);

      dispatch(profileActions.setProfile(data));
      localStorage.setItem("userInfo", JSON.stringify(data));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
}
// upload profile photo
function uploadProfilePhoto(newPhoto) {
  return async (dispatch, getState) => {
    try {
      const state = getState();
      const { data } = await request.post(
        `/api/users/profile/upload`,
        newPhoto,
        {
          headers: {
            Authorization: "Bearer " + state.auth.user.token,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      dispatch(profileActions.setProfilePhoto(data?.profilePhoto));
      dispatch(authActions.setProfilePhoto(data?.profilePhoto));
      toast.success(data.message);

      // update localstorage
      const user = JSON.parse(localStorage.getItem("userInfo"));
      user.profilePhoto = data?.profilePhoto;
      localStorage.setItem("userInfo", JSON.stringify(user));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
}

// update profile
function updateProfile(userId, profile) {
  return async (dispatch, getState) => {
    try {
      const state = getState();
      const { data } = await request.put(
        `/api/users/update/${userId}`,
        profile,
        {
          headers: {
            Authorization: "Bearer " + state.auth.user.token,
          },
        },
      );

      dispatch(profileActions.setUpdateProfile(data));
      dispatch(authActions.setUsername(data.username));

      // update localstorage
      const user = JSON.parse(localStorage.getItem("userInfo"));
      user.username = data?.username;
      localStorage.setItem("userInfo", JSON.stringify(user));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
}

// delete profile
function deleteProfile(userId) {
  return async (dispatch, getState) => {
    try {
      dispatch(profileActions.setLoading());
      const state = getState();
      const { data } = await request.delete(`/api/users/delete/${userId}`, {
        headers: {
          Authorization: "Bearer " + state.auth.user.token,
        },
      });

      dispatch(profileActions.setIsProfileDeleted());
      toast.success(data?.message);
      setTimeout(() => {
        profileActions.clearIsProfileDeleted();
      }, 2000);
    } catch (error) {
      toast.error(error.response.data.message);
      dispatch(profileActions.clearLoading());
    }
  };
}

// get count profiles
function getCountProfile() {
  return async (dispatch, getState) => {
    try {
      const state = getState();
      const { data } = await request.get(`/api/users/count`, {
        headers: {
          Authorization: "Bearer " + state.auth.user.token,
        },
      });
      dispatch(profileActions.setUserCount(data));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
}
// get count profiles
function getAllUsersProfile() {
  return async (dispatch, getState) => {
    try {
      const state = getState();
      const { data } = await request.get(`/api/users/profiles`, {
        headers: {
          Authorization: "Bearer " + state.auth.user.token,
        },
      });
      dispatch(profileActions.setProfiles(data));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
}

export {
  getUserProfile,
  uploadProfilePhoto,
  updateProfile,
  deleteProfile,
  getCountProfile,
  getAllUsersProfile,
};
