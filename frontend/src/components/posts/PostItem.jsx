import { Link } from "react-router-dom";
import { RiGlassesLine } from "react-icons/ri";
import "./posts.css";

const PostItem = ({ post, username }) => {
  // 2. Get the user ID safely (handling both ._id and .id if it falls back to a string)
  const authorId = post?.user?._id || post?.user?.id || post?.user;
  const authorName =
    post?.user?.username || post?.user?.name || username || "Unknown Author";
  return (
    <div className="post-item">
      <div className="post-item-image-wrapper">
        <img
          src={post?.image?.url}
          alt={post?.title}
          className="post-item-image"
        />
      </div>
      <div className="post-item-info-wrapper">
        <div className="post-item-info">
          <div className="post-item-author">
            <strong>Author : </strong>
            {/* Only render a Link if we actually have a user ID to link to */}
            {authorId ? (
              <Link
                className="post-author-username"
                to={`/profile/${authorId}`}
              >
                {authorName}
              </Link>
            ) : (
              <span className="post-author-username">{authorName}</span>
            )}
          </div>
          <div className="post-item-date">
            {new Date(post?.createdAt).toDateString()}
          </div>
          <div className="divided"></div>
          <div className="post-item-details">
            <h4 className="post-title">{post?.title}</h4>
            <Link
              className="post-item-category"
              to={`/posts/categories/${post?.category}`}
            >
              {post?.category}
            </Link>
          </div>
          <p className="post-item-description">{post?.description}</p>
          <Link className="post-item-link" to={`/posts/details/${post?._id}`}>
            Read More <RiGlassesLine />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
