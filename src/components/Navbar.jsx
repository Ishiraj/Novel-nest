import "./Navbar.css";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import SearchBar from "./Searchbar";
import { useContext } from "react";
import NoteContext from "../Context/noteContext";



export default function Navbar(){

  let location = useLocation();

    let url = "https://www.pngfind.com/pngs/m/48-486774_png-file-book-icon-png-transparent-vector-png.png";
    
    let { cartItems } = useContext(NoteContext);

     if(location.pathname === "/admin" || location.pathname === "/login"){  
      return null;  
     }

  return(
    <div>
            <div>
              <div className="top-bar">
              <div className="scroll-track"> 
                <span> READING IS A WAY  </span>
                 <span>  TO IMAGINE YOURSELF  </span>
                  <span> WHERE YOU WANT TO LIVE</span>
                   <span> READING IS A WAY  </span>
                   <span>  TO IMAGINE YOURSELF  </span>
                    <span> WHERE YOU WANT TO LIVE</span>
                         </div>
                 </div>
            </div>
    
        <nav>
      <div className="logo">
       <img src={url} alt="Book Icon" />
        <span className="text-white font-bold">Novel Nest</span>
        <SearchBar/>
        <Link to="/signup">
       <button className="btn-1">Sign Up</button>
       </Link>
       <Link to="/login">
  <button className="btn-1">Login</button>
</Link>
      </div>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/books">Books</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        <li>
  <Link to="/cart" className="cart-icon-wrapper">
    
    {/*  SVG cart icon — no image needed */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>

    {/* counter badge */}
    {cartItems.length > 0 && (
      <span className="cart-count">{cartItems.length}</span>
    )}

  </Link>
</li>
       
      </ul>
    </nav>
    </div>
  )
}