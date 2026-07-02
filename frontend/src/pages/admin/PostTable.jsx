import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./adminTable.css";
import { FaRegEye } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useEffect } from "react";
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import { deletePost, getAllPosts } from "../../redux/apiCalls/postApiCall";

const PostTable = () => {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getAllPosts());
    window.scrollTo(0, 0);
  }, [dispatch]);

  //   delete account handler
  const deletePostHandler = (postId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this imaginary file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deletePost(postId));
      }
    });
  };
  return (
    <section className="table-container">
      <AdminSidebar />
      <div className="table-wrapper">
        <h2 className="table-title">Posts</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Count</th>
              <th>User</th>
              <th>Title</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((item, index) => {
              return (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="table-img">
                      <img
                        style={{ borderRadius: "50%" }}
                        src={item?.user.profilePhoto.url}
                        alt="user img"
                        className="table-user-img"
                      />
                      <span className="table-username">
                        {item.user.username}
                      </span>
                    </div>
                  </td>
                  <td className="table-email">{item.title}</td>
                  <td>
                    <div className="table-button-group">
                      <button>
                        <Link to={`/posts/details/${item._id}`}>
                          <FaRegEye style={{ color: "var(--blue-color)" }} />
                        </Link>
                      </button>
                      <button onClick={() => deletePostHandler(item._id)}>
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
export default PostTable;
