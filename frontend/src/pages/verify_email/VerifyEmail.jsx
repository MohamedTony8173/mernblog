import "./VerifyEmail.css";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { verifyEmail } from "../../redux/apiCalls/authApiCall";

const VerifyEmail = () => {
  const { isEmailVerified } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { userId, token } = useParams();
  useEffect(() => {
    dispatch(verifyEmail(userId, token));
  }, [userId, token, dispatch]);
  return (
    <div className="verify-email">
      {isEmailVerified ? (
        <>
          <IoMdCheckmarkCircleOutline size={80} className="checkMark" />
          <h3 className="verify-email-title">
            Your email address has been successfully verified
          </h3>
          <Link to={"/login"} className="verify-link">
            Go To Login Now
          </Link>
        </>
      ) : (
        <>
          <h1 className="verify-email-not-found">Not found</h1>
        </>
      )}
    </div>
  );
};
export default VerifyEmail;
