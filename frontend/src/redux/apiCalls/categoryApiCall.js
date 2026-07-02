import { categoryActions } from "../slices/categorySlice";
import request from "../../utils/request";
import { toast } from "react-toastify";

function getCategories() {
  return async (dispatch) => {
    try {
      const { data } = await request.get(`/api/category/all`);
      dispatch(categoryActions.setCategory(data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

//create category
function createCategory(newCat) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.post(`/api/category/create`, newCat, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
        },
      });
      dispatch(categoryActions.addCategories(data));
      toast.success("category created success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching posts");
    }
  };
}

// delete category
function deleteCategory(catId) {
  return async (dispatch, getState) => {
    try {
      const { data } = await request.delete(`/api/category/delete/${catId}`, {
        headers: {
          Authorization: "Bearer " + getState().auth.user.token,
        },
      });

      // FIX: Use the 'catId' parameter passed into this function directly!
      dispatch(categoryActions.deleteCategories(catId));

      toast.success(data.message || "Category deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error deleting category");
    }
  };
}
export { getCategories, createCategory, deleteCategory };
