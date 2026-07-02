import { Link } from "react-router-dom";
import { IoPricetagsOutline } from "react-icons/io5";
import { FaRegFile } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { LiaComments } from "react-icons/lia";
import "./admin.css";
import AddCategoryForm from "./AddCategoryForm";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getCategories } from "../../redux/apiCalls/categoryApiCall";
import { getCountProfile } from "../../redux/apiCalls/profileApiCall";
import { getPostsCount } from "../../redux/apiCalls/postApiCall";
import { getAllComment } from "../../redux/apiCalls/commentApiCall";

const AdminMain = () => {
  const { categories } = useSelector((state) => state.categories);
  const { usersCounts } = useSelector((state) => state.profile);
  const { postCount } = useSelector((state) => state.posts);
  const { comments } = useSelector((state) => state.comments);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getCountProfile());
    dispatch(getPostsCount());
    dispatch(getAllComment());
  }, [dispatch]);

  return (
    <div className="admin-main">
      <div className="admin-main-header">
        <div className="admin-main-card">
          <h5 className="admin-main-card-title">users</h5>
          <div className="admin-main-card-count">{usersCounts}</div>
          <div className="admin-main-card-icon-wrapper">
            <Link to={"/dashboard/users-table"} className="admin-card-link">
              {" "}
              see all users
            </Link>

            <div className="admin-card-icon">
              <FiUser size={24} />
            </div>
          </div>
        </div>{" "}
        <div className="admin-main-card">
          <h5 className="admin-main-card-title">posts</h5>
          <div className="admin-main-card-count">{postCount}</div>
          <div className="admin-main-card-icon-wrapper">
            <Link to={"/dashboard/posts-table"} className="admin-card-link">
              see all posts
            </Link>
            <div className="admin-card-icon">
              <FaRegFile size={24} />
            </div>
          </div>
        </div>{" "}
        <div className="admin-main-card">
          <h5 className="admin-main-card-title">categories</h5>
          <div className="admin-main-card-count">{categories?.length}</div>
          <div className="admin-main-card-icon-wrapper">
            <Link
              to={"/dashboard/categories-table"}
              className="admin-card-link"
            >
              see all categories
            </Link>
            <div className="admin-card-icon">
              <IoPricetagsOutline size={24} />
            </div>
          </div>
        </div>{" "}
        <div className="admin-main-card">
          <h5 className="admin-main-card-title">comments</h5>
          <div className="admin-main-card-count">{comments?.length}</div>
          <div className="admin-main-card-icon-wrapper">
            <Link to={"/dashboard/comments-table"} className="admin-card-link">
              see all comments
            </Link>
            <div className="admin-card-icon">
              <LiaComments size={24} />
            </div>
          </div>
        </div>
      </div>
      <AddCategoryForm />
    </div>
  );
};
export default AdminMain;
