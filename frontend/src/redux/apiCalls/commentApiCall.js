import { postActions } from "../slices/postSlice";
import request from "../../utils/request";
import { toast } from "react-toastify";
import { commentActions } from "../slices/commentSlice";

//create comment
function createComment(newComment) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.post(`/api/comments/create`, newComment, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
        },
      });
      dispatch(postActions.addCommentPost(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//update comment
function updateComment(commentId, comment) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.put(
        `/api/comments/update/${commentId}`,
        comment,
        {
          headers: {
            Authorization: "Bearer " + getState().auth.user.token,
          },
        },
      );
      dispatch(postActions.updateCommentPost(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}
//delete comment
function deleteComment(commentId) {
  return async (dispatch, getState) => {
    try {
      await request.delete(`/api/comments/delete/${commentId}`, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
        },
      });
      dispatch(postActions.deletePostComment(commentId));
      dispatch(commentActions.deleteComment(commentId));
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Error deleting comment",
      );
    }
  };
}

//all comments
function getAllComment() {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.get(`/api/comments/all`, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
        },
      });
      dispatch(commentActions.setComments(data));
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Error deleting comment",
      );
    }
  };
}

export { createComment, updateComment, deleteComment, getAllComment };
