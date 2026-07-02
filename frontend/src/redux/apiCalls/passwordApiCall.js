import { passwordActions } from "../slices/passwordSlice";
import request from "../../utils/request";
import { toast } from "react-toastify";

// Forgot password
export function forgotPassword(email) {
  return async () => {
    try {
      const { data } = await request.post("/api/password/reset-password-link", {
        email,
      });
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };
}

// Verify reset password link
export function getResetPassword(userId, token) {
  return async (dispatch) => {
    try {
      await request.get(`/api/password/reset-password/${userId}/${token}`);
    } catch (error) {
      console.error(error);
      dispatch(passwordActions.setError());
    }
  };
}

// Reset password
export function resetPassword(newPassword, resetData) {
  return async () => {
    try {
      const { data } = await request.post(
        `/api/password/reset-password/${resetData.userId}/${resetData.token}`,
        {
          password: newPassword,
        },
      );

      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };
}
