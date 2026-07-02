import "./form.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getResetPassword,
  resetPassword,
} from "../../redux/apiCalls/passwordApiCall";
import { useNavigate } from "react-router-dom";
const ResetPassword = () => {
  const dispatch = useDispatch();
  const { isError } = useSelector((state) => state.password);
  const { userId, token } = useParams();

  const [data, setData] = useState({
    password: "",
    confirm_password: "",
  });
  const navigate = useNavigate();
  //
  const submitForm = (e) => {
    e.preventDefault();
    if (data.password.trim() === "" || data.confirm_password.trim() === "") {
      return toast.error("password fields is required");
    }
    if (data.password !== data.confirm_password) {
      return toast.error("password fields not match");
    }
    dispatch(resetPassword(data.password, { userId, token }));
    navigate("/login");
  };
  useEffect(() => {
    dispatch(getResetPassword(userId, token));
  }, [userId, token, dispatch]);

  return (
    <section className="form-container">
      {isError ? (
        <h2>Not Found </h2>
      ) : (
        <>
          <h2 className="form-title">Reset Password</h2>
          <form className="form" onSubmit={submitForm}>
            <div className="form-group">
              <div className="form-div">
                <label htmlFor="password">password</label>
                <input
                  type="password"
                  id="password"
                  className="password-input"
                  placeholder="enter password"
                  value={data.password}
                  onChange={(e) =>
                    setData({ ...data, password: e.target.value })
                  }
                />
              </div>
              <div className="form-div">
                <label htmlFor="confirm-password">confirm password</label>
                <input
                  type="password"
                  id="confirm-password"
                  className="password-input"
                  placeholder="confirm password"
                  value={data.confirm_password}
                  onChange={(e) =>
                    setData({ ...data, confirm_password: e.target.value })
                  }
                />
              </div>

              <div className="form-div login-forgot">
                <button type="submit" className="form-btn">
                  Reset Password
                </button>
              </div>
            </div>
          </form>
        </>
      )}
    </section>
  );
};
export default ResetPassword;
