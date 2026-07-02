import { postActions } from "../slices/postSlice";
import request from "../../utils/request";
import { toast } from "react-toastify";

//all post by slice 3
function getPosts(pageNumber) {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/posts?page=${pageNumber}`);
      dispatch(postActions.setPosts(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//all post
function getAllPosts() {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/posts`);
      dispatch(postActions.setPosts(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//post by pagination
function getPostsCount() {
  return async (dispatch) => {
    try {
      const { data } = await request.get("/api/posts/count");
      dispatch(postActions.setPostCount(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching count");
    }
  };
}

// post by category
function getPostsByCategory(cate) {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/posts?category=${cate}`);
      dispatch(postActions.setPosts(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

// create post
function createPost(newPost) {
  return async (dispatch, getState) => {
    try {
      dispatch(postActions.setLoading());
      await request.post(`/api/posts/create`, newPost, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
          "Content-Type": "multipart/form-data",
        },
      });
      dispatch(postActions.setIsCreated());
      setTimeout(() => {
        dispatch(postActions.clearIsCreated());
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
      dispatch(postActions.clearLoading());
    }
  };
}

//fetch single post
function getPostById(postId) {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/posts/${postId}`);
      dispatch(postActions.setPost(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//toggle likes post
function toggleLikesPost(postId) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.put(
        `/api/posts/like/${postId}`,
        {},
        {
          headers: {
            Authorization: "Bearer " + getState().auth.user.token,
          },
        },
      );

      dispatch(postActions.setPostLike(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//update post image
function updateImagePost(newImage, postId) {
  return async (dispatch, getState) => {
    try {
      await request.put(`/api/posts/update/upload/${postId}`, newImage, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("New Post Image Upload Success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//update post data
function updatePost(newPost, postId) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.put(
        `/api/posts/update/${postId}`,
        newPost,
        {
          headers: {
            Authorization: "Bearer " + getState().auth.user.token,
          },
        },
      );
      dispatch(postActions.setPost(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}
//delete post
function deletePost(postId) {
  return async (dispatch, getState) => {
    try {
      const token = getState().auth.user?.token;
      if (!token) {
        toast.error("You are not authenticated");
        return;
      }

      const { data } = await request.delete(`/api/posts/delete/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      dispatch(postActions.deletePost(data.postId));
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error deleting post");
    }
  };
}
export {
  getPosts,
  getPostsCount,
  getPostsByCategory,
  createPost,
  getPostById,
  toggleLikesPost,
  updateImagePost,
  updatePost,
  deletePost,
  getAllPosts,
};
