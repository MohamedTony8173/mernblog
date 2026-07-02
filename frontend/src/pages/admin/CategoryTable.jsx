import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./adminTable.css";
import { FaRegEye } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useEffect } from "react";
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCategory,
  getCategories,
} from "../../redux/apiCalls/categoryApiCall";

const CategoryTable = () => {
  const { categories } = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  //   delete account handler
  const deleteCategoryHandler = (catId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this category!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deleteCategory(catId));
      }
    });
  };
  return (
    <section className="table-container">
      <AdminSidebar />
      <div className="table-wrapper">
        <h2 className="table-title">Categories</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Count</th>
              <th>Title</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((item, index) => {
              return (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td className="table-email">{item.title}</td>
                  <td>
                    <div className="table-button-group">
                      <button>
                        <Link to={`/posts/categories/${item.title}`}>
                          <FaRegEye style={{ color: "var(--blue-color)" }} />
                        </Link>
                      </button>
                      <button onClick={() => deleteCategoryHandler(item._id)}>
                        <RiDeleteBin6Line />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
export default CategoryTable;
