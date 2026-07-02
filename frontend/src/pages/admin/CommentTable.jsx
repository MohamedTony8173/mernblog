import AdminSidebar from "./AdminSidebar";
import "./adminTable.css";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useEffect } from "react";
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteComment,
  getAllComment,
} from "../../redux/apiCalls/commentApiCall";

const CommentTable = () => {
  const dispatch = useDispatch();
  const { comments } = useSelector((state) => state.comments);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getAllComment());
  }, [dispatch]);

  //   delete account handler
  const deleteCommentHandler = (commentId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this imaginary file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deleteComment(commentId));
      }
    });
  };
  return (
    <section className="table-container">
      <AdminSidebar />
      <div className="table-wrapper">
        <h2 className="table-title">Comments</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Count</th>
              <th>User</th>
              <th>Comment</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {comments?.map((item, index) => {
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
                      <span className="table-username">{item.username}</span>
                    </div>
                  </td>
                  <td className="table-email">{item.text}</td>
                  <td>
                    <div className="table-button-group">
                      <button onClick={() => deleteCommentHandler(item._id)}>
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
export default CommentTable;
