import { Link } from "react-router-dom";
import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/apiCalls/authApiCall";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const submitForm = (e) => {
    e.preventDefault();
    if (data.email.trim() === "" || data.password === "")
      return toast.error("all fields is required");
    dispatch(loginUser(data));
  };
  return (
    <section className="form-container">
      <h2 className="form-title">Login to Your Account</h2>
      <form className="form" onSubmit={submitForm}>
        <div className="form-group">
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
          <div className="form-div login-forgot">
            <button type="submit" className="form-btn">
              Login
            </button>
            <small className="forgot">
              Forgot password? <Link to="/forgot-password">get help</Link>
            </small>
          </div>
        </div>
      </form>
      <div className="form-footer">
        You don't have an account? <Link to={"/register"}>Register Now</Link>
      </div>
    </section>
  );
};
export default Login;
