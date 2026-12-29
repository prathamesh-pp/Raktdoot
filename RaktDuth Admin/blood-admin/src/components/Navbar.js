import { useState } from "react";
import { NavLink,Link } from "react-router-dom/cjs/react-router-dom.min";
import "./Navbar.css";
import { useAuthContext } from "../hooks/useAuthContext";
import { toast } from 'react-hot-toast';
import {useLogout} from "../hooks/useLogout"
function Navbar() {
  
const {logout,isPending} = useLogout()
 const {user} = useAuthContext();
 const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <nav>
        <h1 className="title">
          <Link to="/">RaKtDoot</Link>
        </h1>

        <div
          className="menu"
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={menuOpen ? "open" : ""}>
          <li>
            <NavLink
              onClick={() => {
                setMenuOpen(false);
              }}
              className="n"
              exact
              to="/"
            >
              App
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() => {
                if(!user){
                  toast.dismiss();
                  toast.error("Please Login",{duration: 1000})
                }
              }}
              className="n"
              exact
              to="/donar-registered"
            >
              DonateBlood
            </NavLink>
          </li>

          <li>
            <NavLink
              onClick={() => {
                if(!user){
                  toast.dismiss();
                  toast.error("Please Login",{duration: 1000})
                }
              }}
              className="n"
              exact
              to="/availability"
            >
              Availability
            </NavLink>
          </li>

          <li>
            <NavLink
              onClick={() => {
                setMenuOpen(false);
                if(!user){
                  toast.dismiss();
                  toast.error("Please Login",{duration: 1000})
                }
              }}
              className="n"
              exact
              to="/blogs"
            >
              Blogs
              
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() => {
                setMenuOpen(false);
                if(!user){
                  toast.dismiss();
                  toast.error("Please Login",{duration: 1000})
                
                }
              }}
              className="n"
              exact
              to="/hostdrives"
            >
              HostDrive
            </NavLink>
          </li>

          {!user && (
            <>
              <li>
                <NavLink
                  onClick={() => {
                    setMenuOpen(false);
                  }}
                  className="n"
                  exact
                  to="/login"
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={() => {
                    setMenuOpen(false);
                  }}
                  className="n"
                  exact
                  to="/signup"
                >
                  Signup
                </NavLink>
              </li>
            </>
          )}
          
          {user && (<li>
          {!isPending && <button className="btn" onClick={logout}>Logout</button>}
          {isPending && <button className="btn" disabled>Logging out</button>}
          </li>)} 
          
        </ul>
        
      </nav>
    </div>
  );
}

export default Navbar;
