import { Link } from "react-router-dom";
import { AiOutlineDashboard } from "react-icons/ai";
import { IoPricetagsOutline } from "react-icons/io5";
import { FaRegFile } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { LiaComments } from "react-icons/lia";
import "./admin.css";

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <Link to="/dashboard" className="admin-sidebar-title">
        <AiOutlineDashboard className="dashIcon" /> Dashboard
      </Link>
      <ul className="/dashboard-list">
        <Link to={"/dashboard/users-table"} className="link-wrap">
          <FiUser className="userIcon" size={24} /> User
        </Link>
        <Link to={"/dashboard/posts-table"} className="link-wrap">
          <FaRegFile className="postIcon" size={24} /> Post
        </Link>
        <Link to={"/dashboard/categories-table"} className="link-wrap">
          <IoPricetagsOutline className="categoryIcon" size={24} /> Categories
        </Link>
        <Link to={"/dashboard/comments-table"} className="link-wrap">
          <LiaComments className="commentIcon" size={24} /> Comments
        </Link>
      </ul>
    </div>
  );
};
export default AdminSidebar;
