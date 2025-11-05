import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import './Header.css';

function Header() {
    return(
        <header>
            <div className="header-content">
                <nav className="header-nav">
                    <ol className="header-nav-content">
                         <li className="header-nav-item">
              <a
                href="https://github.com/1vonn"
                target="_blank"
                rel="noopener noreferrer"
                title="View my GitHub"
              >
                <FaGithub size={24} style={{ verticalAlign: "middle" }} />
              </a>
            </li>
                        <li className="header-nav-item"><Link to="/">Home</Link></li>
                        <li className="header-nav-item"><Link to="/About">About</Link></li>
                        <li className="header-nav-item"><Link to ="/Projects">Projects</Link></li>
                        <li className="header-nav-item"><Link to="/contact">Contact</Link></li>
                    </ol>
                </nav>
            </div>
        </header>
    )
}
export default Header;