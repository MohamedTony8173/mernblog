import { useEffect, useState } from "react";
import "./postUpdate.css";
import { IoCloseSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { updatePost } from "../../redux/apiCalls/postApiCall";
import { getCategories } from "../../redux/apiCalls/categoryApiCall";

const PostUpdate = ({ setUpdatePost, post }) => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);
  const [valuePost, setValuePost] = useState({
    title: post.title,
    category: post.category,
    description: post.description,
  });

  const submitFormUpdate = (e) => {
    e.preventDefault();
    if (
      valuePost.title.trim() === "" ||
      valuePost.category.trim() === "" ||
      valuePost.description.trim() === ""
    ) {
      return toast.error("all fields are required");
    }
    dispatch(updatePost(valuePost, post.id));
    setUpdatePost(false);
  };
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  return (
    <div className="post-update">
      <form className="post-update-form" onSubmit={submitFormUpdate}>
        <abbr title="close">
          <IoCloseSharp
            size={30}
            className="update-close"
            onClick={() => setUpdatePost(false)}
          />
        </abbr>
        <h2 className="post-h2">Update Post </h2>
        <div className="form-div">
          <label htmlFor="title">Post Title</label>
          <input
            type="text"
            className="title-input"
            id="title"
            value={valuePost?.title}
            onChange={(e) =>
              setValuePost({ ...valuePost, title: e.target.value })
            }
          />
        </div>
        <div className="form-div">
          <label htmlFor="post-cat">Select Category</label>
          <select
            className="select-input"
            id="post-cat"
            value={valuePost?.category}
            onChange={(e) =>
              setValuePost({ ...valuePost, category: e.target.value })
            }
          >
            <option value={valuePost?.category}>{valuePost.category}</option>
            {categories.map((cat) => {
              return (
                <option value={cat.title} key={cat._id}>
                  {cat.title}
                </option>
              );
            })}
          </select>
        </div>
        <div className="form-div">
          <label htmlFor="post-desc">Description</label>
          <textarea
            className="description-input"
            id="post-desc"
            rows={6}
            value={valuePost?.description}
            onChange={(e) =>
              setValuePost({ ...valuePost, description: e.target.value })
            }
          ></textarea>
        </div>
        <div className="form-div">
          <button type="submit" className="update-btn">
            Save Update
          </button>
        </div>
      </form>
    </div>
  );
};
export default PostUpdate;
