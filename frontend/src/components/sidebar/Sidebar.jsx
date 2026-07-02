import { Link } from "react-router-dom";
import "./sidebar.css";
import { useEffect } from "react";
import { getCategories } from "../../redux/apiCalls/categoryApiCall";
import { useDispatch, useSelector } from "react-redux";

const Sidebar = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);
  return (
    <div className="sidebar">
      <h5 className="sidebar-title">Categories</h5>
      <ul className="sidebar-links">
        {categories?.map((cat) => {
          return (
            <Link
              className="sidebar-link"
              to={`/posts/categories/${cat?.title}`}
              key={cat?._id}
            >
              {cat?.title}
            </Link>
          );
        })}
      </ul>
    </div>
  );
};
export default Sidebar;
