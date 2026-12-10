import { Link } from "react-router-dom";
import logo from "../../assets/Logo_FlightStore.svg";
import { Nav } from "../Nav/Nav";
import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <Link to={"/"}>
          <img src={logo} alt="Logo Flight Store" />
          <span>Reactiva</span>
        </Link>
      </div>
      <Nav />
    </header>
  );
};

export default Header;
