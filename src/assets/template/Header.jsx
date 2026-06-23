import "./Header.css";
import { Link } from "react-router-dom";
function Header() {
  return (
    <div className="header">
      <Link to="/">
        <div className="header-title">React + WordPress REST API</div>
      </Link>
    </div>
  );
}

export default Header;
