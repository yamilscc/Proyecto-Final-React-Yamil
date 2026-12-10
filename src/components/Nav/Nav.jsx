import { Link } from "react-router-dom";
import "./Nav.css";

export const Nav = () => {
  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/category/equipamiento"}>Equipamiento</Link>
        </li>
        <li>
          <Link to={"/category/maquetas"}>Maquetas</Link>
        </li>
        <li>
          <Link to={"/category/indumentaria"}>Indumentaria</Link>
        </li>
        <li>
          <Link to={"/cart"}>Carrito</Link>
        </li>
      </ul>
    </nav>
  );
};
