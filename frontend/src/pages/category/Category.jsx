import { useParams } from "react-router-dom";
import PostList from "../../components/posts/PostList";

import "./category.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPostsByCategory } from "../../redux/apiCalls/postApiCall";

const Category = () => {
  const { category } = useParams();
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPostsByCategory(category));
    window.scrollTo(0, 0);
  }, [category, dispatch]);
  return (
    <div className="category">
      <h2 className="category-title">Post base on {category}</h2>
      {posts.length === 0 ? (
        <p className="p-0">0 post found </p>
      ) : (
        <PostList posts={posts} />
      )}
    </div>
  );
};
export default Category;
