import { useEffect, useState } from "react";
import "./create.css";
import { IoCreateOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createPost } from "../../redux/apiCalls/postApiCall";
import { getCategories } from "../../redux/apiCalls/categoryApiCall";
import { ThreeDots } from "react-loader-spinner";
const Create = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);

  const { loading, isCreated } = useSelector((state) => state.posts);
  const [post, setPost] = useState({
    title: "",
    description: "",
    category: "",
    file: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      post.title.trim() === "" ||
      post.category.trim() === "" ||
      post.description.trim() === "" ||
      !post.file
    ) {
      return toast.error("all fields is required");
    }
    const formData = new FormData();
    formData.append("title", post.title);
    formData.append("description", post.description);
    formData.append("category", post.category);

    if (post.file) {
      formData.append("photo", post.file);
    }

    dispatch(createPost(formData));
  };
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(getCategories());
    if (isCreated) {
      navigate("/");
    }
  }, [isCreated, navigate, dispatch]);

  return (
    <section className="create-post">
      <h1 className="create-post-title">create new post</h1>
      <form className="create-post-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Title"
          className="title-input"
          id="post-title"
          value={post.title}
          onChange={(e) => setPost({ ...post, title: e.target.value })}
        />
        <div className="form-div">
          <label htmlFor="post-cat">Select Category</label>
          <select
            style={{ textTransform: "capitalize" }}
            value={post.category}
            onChange={(e) => setPost({ ...post, category: e.target.value })}
            className="select-input"
            id="post-cat"
          >
            <option value={""}></option>
            {categories.map((cate) => {
              return (
                <option value={cate.title} key={cate._id}>
                  {cate.title}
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
            value={post.description}
            onChange={(e) => setPost({ ...post, description: e.target.value })}
          ></textarea>
        </div>

        <div className="form-div">
          <label htmlFor="post-file">choose Image</label>
          <input
            type="file"
            className="file-input"
            name="file"
            id="post-file"
            onChange={(e) => setPost({ ...post, file: e.target.files[0] })}
          />
        </div>
        <div className="form-div">
          <button type="submit" className="create-btn">
            {loading ? (
              <ThreeDots
                visible={true}
                height="40"
                width="40"
                color="#4fa94d"
                radius="9"
                ariaLabel="three-dots-loading"
                wrapperStyle={{}}
                wrapperClass=""
              />
            ) : (
              <>
                create <IoCreateOutline size={20} />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};
export default Create;
