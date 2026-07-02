import { Link, useNavigate } from "react-router-dom";
import { FaBarsStaggered } from "react-icons/fa6";
import { IoMdLogIn } from "react-icons/io";
import { RiUserAddLine } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { logoutUser } from "../../redux/apiCalls/authApiCall";

const HeaderRight = ({ toggle, setToggle }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [dropdown, setDropDown] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="header-right">
      {user ? (
        <>
          <div className="header-right-user-info">
            <span
              className="header-right-username"
              onClick={() => setDropDown(!dropdown)}
            >
              {user?.username}
            </span>
            <img
              src={user.profilePhoto?.url}
              alt="user image profile"
              className="user-header-photo"
            />
            {/* dropdown  */}
            {dropdown && (
              <div className="header-dropdown">
                <Link
                  to={`/profile/${user?.id}`}
                  className="header-dropdown-item"
                  onClick={() => setDropDown(false)}
                >
                  profile
                </Link>
                <div
                  className="header-dropdown-item"
                  onClick={() => {
                    dispatch(logoutUser()) && setDropDown(false);
                    navigate("/");
                  }}
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <Link to={"/login"} className="header-right-link signIn">
            <IoMdLogIn /> <span className="spanBtn">Sign In</span>
          </Link>
          <Link to={"/register"} className="header-right-link signUp">
            <RiUserAddLine />
            <span className="spanBtn"> Sign Up</span>
          </Link>
        </>
      )}

      <div className="header-menu" onClick={() => setToggle(!toggle)}>
        {toggle ? <IoCloseSharp size={30} /> : <FaBarsStaggered size={30} />}
      </div>
    </div>
  );
};
export default HeaderRight;
