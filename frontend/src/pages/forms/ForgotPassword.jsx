import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { forgotPassword } from "../../redux/apiCalls/passwordApiCall";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();

  const submitForm = (e) => {
    e.preventDefault();
    if (email.trim() === "") return toast.error("email fields is required");
    dispatch(forgotPassword(email));
    console.log(email);
  };

  return (
    <section className="form-container">
      <h2 className="form-title">Forgot Password</h2>
      <form className="form" onSubmit={submitForm}>
        <div className="form-group">
          <div className="form-div">
            <label htmlFor="email">email</label>
            <input
              type="email"
              id="email"
              className="email-input"
              placeholder="enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-div login-forgot">
            <button type="submit" className="form-btn">
              Send email
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
export default ForgotPassword;
