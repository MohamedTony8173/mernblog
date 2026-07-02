import { Link, useNavigate } from "react-router-dom";
import "./form.css";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/apiCalls/authApiCall";
import { authActions } from "../../redux/slices/authSlice"; // adjust path
import swal from "sweetalert";

const Register = () => {
  const dispatch = useDispatch();
  const { registerMessage } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const submitForm = (e) => {
    e.preventDefault();
    if (
      data.username.trim() === "" ||
      data.email.trim() === "" ||
      data.password === ""
    )
      return toast.error("all fields is required");
    dispatch(registerUser(data));
  };

  useEffect(() => {
    if (registerMessage) {
      swal({
        title: registerMessage,
        icon: "success",
      }).then(() => {
        dispatch(authActions.resetRegisterMessage());
        navigate("/login");
      });
    }
  }, [registerMessage, dispatch, navigate]);

  return (
    <section className="form-container">
      <h2 className="form-title">create new account</h2>
      <form className="form" onSubmit={submitForm}>
        <div className="form-group">
          <div className="form-div">
            <label htmlFor="username">username</label>
            <input
              type="text"
              id="username"
              className="username-input"
              placeholder="enter username"
              value={data.username}
              onChange={(e) => setData({ ...data, username: e.target.value })}
            />
          </div>
          <div className="form-div">
            <label htmlFor="email">email</label>
            <input
              type="email"
              id="email"
              className="email-input"
              placeholder="enter email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
          </div>
          <div className="form-div">
            <label htmlFor="password">password</label>
            <input
              type="password"
              id="password"
              className="password-input"
              placeholder="enter password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
            />
          </div>
          <div className="form-div">
            <button type="submit" className="form-btn">
              register
            </button>
          </div>
        </div>
      </form>
      <div className="form-footer">
        Already have an account? <Link to={"/login"}>Login</Link>
      </div>
    </section>
  );
};

export default Register;
