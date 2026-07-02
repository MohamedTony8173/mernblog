import PostList from "../../components/posts/PostList";
import "./home.css";
import Sidebar from "../../components/sidebar/Sidebar";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getPosts } from "../../redux/apiCalls/postApiCall";

const Home = () => {
  const { posts } = useSelector((state) => state.posts);
  const safePosts = Array.isArray(posts) ? posts.slice(0, 3) : [];
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPosts(1));
  }, [dispatch]);

  return (
    <section className="home">
      <div className="home-hero">
        <div className="hero-layout">
          <h2 className="home-title">welcome to home blog</h2>
        </div>
      </div>
      <div className="latest-post">
        <span className="title-content">Latest Post</span>
      </div>
      <div className="home-container">
        <PostList posts={safePosts} />
        <Sidebar />
      </div>
      <div className="home-see-all-posts">
        <Link className="home-link" to={"/posts"}>
          See All Posts
        </Link>
      </div>
    </section>
  );
};
export default Home;
