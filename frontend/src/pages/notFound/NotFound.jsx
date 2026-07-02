import { Link } from "react-router-dom";
import "./notFound.css";

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="not-found-title">404</div>
      <h1 className="not-found-text">
        Page Not Found
        <Link to={"/"} className="not-found-link">
          Go Home Page
        </Link>
      </h1>
    </section>
  );
};
export default NotFound;
