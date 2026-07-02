import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { createCategory } from "../../redux/apiCalls/categoryApiCall";

const AddCategoryForm = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const submitForm = (e) => {
    e.preventDefault();
    if (title.trim() === "") return toast.error("title is required");
    dispatch(createCategory({ title }));
    setTitle("");
  };
  return (
    <div className="add-category">
      <h6 className="add-category-title">Add New Category</h6>
      <form onSubmit={submitForm}>
        <div className="add-category-form-group">
          <label htmlFor="title">Category Title</label>
          <input
            type="text"
            placeholder="add category title"
            className="input-title"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="add-btn" type="submit">
            Add Category
          </button>
        </div>
      </form>
    </div>
  );
};
export default AddCategoryForm;
