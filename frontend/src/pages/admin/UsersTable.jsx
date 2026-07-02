import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./adminTable.css";
import { FaRegEye } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useEffect } from "react";
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteProfile,
  getAllUsersProfile,
} from "../../redux/apiCalls/profileApiCall";

const UsersTable = () => {
  const dispatch = useDispatch();
  const { profiles, isDeleted } = useSelector((state) => state.profile);

  useEffect(() => {
    dispatch(getAllUsersProfile());
    window.scrollTo(0, 0);
  }, [dispatch, isDeleted]);

  //   delete account handler
  const deleteAccountHandler = (userId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this imaginary file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deleteProfile(userId));
      }
    });
  };
  return (
    <section className="table-container">
      <AdminSidebar />
      <div className="table-wrapper">
        <h2 className="table-title">Users</h2>
        <table className="table">
          <thead>
            <tr>
              <th>count</th>
              <th>user</th>
              <th>email</th>
              <th>action</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((item, index) => {
              return (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="table-img">
                      <img
                        style={{ borderRadius: "50%" }}
                        src={item?.profilePhoto?.url}
                        alt="user img"
                        className="table-user-img"
                      />
                      <span className="table-username">{item?.username}</span>
                    </div>
                  </td>
                  <td className="table-email">{item?.email}</td>
                  <td>
                    <div className="table-button-group">
                      <button>
                        <Link to={`/profile/${item?.id}`}>
                          <FaRegEye style={{ color: "var(--blue-color)" }} />
                        </Link>
                      </button>
                      <button onClick={() => deleteAccountHandler(item?.id)}>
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
export default UsersTable;
