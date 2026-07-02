import logo from "../../assets/logo.png";
import "./header.css";
import { useState } from "react";
import HeaderLeft from "./HeaderLeft";
import NavBar from "./NavBar";
import HeaderRight from "./HeaderRight";
// IoMdLogOut
const Header = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <header className="header">
      <HeaderLeft logo={logo} />
      {/* navbar */}
      <NavBar toggle={toggle} setToggle={setToggle} />
      {/* header right */}
      <HeaderRight toggle={toggle} setToggle={setToggle} />
    </header>
  );
};
export default Header;
