import { useEffect, useState } from "react";
import Pagination from "../../components/pagination/Pagination";
import PostList from "../../components/posts/PostList";
import Sidebar from "../../components/sidebar/Sidebar";
import { categories } from "../../dummyData";
import { useDispatch, useSelector } from "react-redux";
import "./post_page.css";
import { getPostsCount, getPosts } from "../../redux/apiCalls/postApiCall";

const POST_PER_PAGE = 3;
const Post = () => {
  const dispatch = useDispatch();
  const { posts, postCount } = useSelector((state) => state.posts);

  const [currentPage, setCurrentPage] = useState(1);
  const pages = postCount ? Math.ceil(postCount / POST_PER_PAGE) : 1;

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getPosts(currentPage));
  }, [currentPage, dispatch]);

  useEffect(() => {
    dispatch(getPostsCount());
  }, [dispatch]);

  return (
    <>
      <section className="post-page">
        <PostList posts={posts} />
        <Sidebar categories={categories} />
      </section>
      <Pagination
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};
export default Post;
