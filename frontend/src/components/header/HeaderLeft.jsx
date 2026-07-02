import { Link } from "react-router-dom";

const HeaderLeft = ({ logo }) => {
  return (
    <div className="header-left">
      <div className="header-logo">
        <Link to={"/"}>
          <img src={logo} alt="logo" />
        </Link>
      </div>
    </div>
  );
};
export default HeaderLeft;
