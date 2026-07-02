import { Link, useParams, useNavigate } from "react-router-dom";
import { GoThumbsup } from "react-icons/go";
import { CiEdit } from "react-icons/ci";
import { GoTrash } from "react-icons/go";
import "./postDetails.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AddComments from "../../components/comments/AddComments";
import CommentList from "../../components/comments/CommentList";
import swal from "sweetalert";
import PostUpdate from "./PostUpdate";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePost,
  getPostById,
  toggleLikesPost,
  updateImagePost,
} from "../../redux/apiCalls/postApiCall";

const PostDetail = () => {
  const dispatch = useDispatch();
  const { post } = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.auth);

  const { id } = useParams();

  const [file, setFile] = useState(null);
  const [updatePost, setUpdatePost] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getPostById(id));
    window.scrollTo(0, 0);
  }, [dispatch, id]);

  const submitFormImage = (e) => {
    e.preventDefault();
    if (!file) return toast.warning("image is required");
    const formData = new FormData();
    formData.append("photo", file);
    dispatch(updateImagePost(formData, post?._id));
  };

  // delete post alert
  const deletePostHandler = () => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this post!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deletePost(post?._id));
        navigate(`/profile/${user?.id}`);
      }
    });
  };

  const isLiked = Array.isArray(post?.likes) && post.likes.includes(user?.id);
  return (
    <section className="post-details">
      <div className="post-detail-image-wrapper">
        <img
          src={file ? URL.createObjectURL(file) : post?.image.url}
          alt={post?.title}
          className="post-detail-image"
        />
        {user?.id === post?.user.id && (
          <form
            className="post-detail-update-image-form"
            onSubmit={submitFormImage}
          >
            <div className="form-div">
              <label htmlFor="file" className="update-post-label">
                Select image file
              </label>
              <input
                type="file"
                name="file"
                id="file"
                className="file-input"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button type="submit" className="upload">
                Upload image
              </button>
            </div>
          </form>
        )}
      </div>
      <h1 className="post-detail-title">{post?.title}</h1>
      <div className="post-detail-user-info">
        <img
          src={post?.user.profilePhoto.url}
          alt={post?.user.username}
          className="post-detail-image"
        />
        <div className="post-detail-user">
          <strong>
            <Link to={`/profile/${post?.user._id}`}>{post?.user.username}</Link>
          </strong>
          <span>{new Date(post?.createdAt).toDateString()}</span>
        </div>
      </div>
      <p className="post-detail-description">{post?.description}</p>
      <div className="post-detail-icon-wrapper">
        {user && (
          <div className="thumbnail">
            <GoThumbsup
              size={24}
              className={isLiked ? "thumb thumb-active" : "thumb"}
              onClick={() => dispatch(toggleLikesPost(post?._id))}
            />
            <span className="line"></span>
            {Array.isArray(post?.likes) ? post.likes.length : 0}
          </div>
        )}

        {user?.id === post?.user?.id && (
          <div className="edit-delete">
            <CiEdit
              size={24}
              className="edit"
              onClick={() => setUpdatePost(true)}
            />
            <span className="line"></span>
            <GoTrash size={24} className="trash" onClick={deletePostHandler} />
          </div>
        )}
      </div>
      {user ? (
        <>
          <div>
            <AddComments postId={post?.id} />
          </div>
          <div>
            <CommentList comments={post?.comments} />
          </div>
        </>
      ) : (
        <>
          <h3 style={{ fontSize: "14px", color: "#666" }}>
            please consider to login or register to write a comment{" "}
          </h3>
          <div>
            <CommentList comments={post?.comments} />
          </div>
        </>
      )}

      {updatePost && <PostUpdate post={post} setUpdatePost={setUpdatePost} />}
    </section>
  );
};
export default PostDetail;
