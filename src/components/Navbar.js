// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Logo from "./Logo";

// function Navbar() {

//   const navigate = useNavigate();

//   // check login status
//   const isLoggedIn = localStorage.getItem("isLoggedIn");

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     navigate("/");
//   };

//   // protect gallery
//   const handleGalleryClick = (e) => {

//     if (!isLoggedIn) {
//       e.preventDefault();
//       alert("Please login to access the Gallery");
//       navigate("/login");
//     }

//   };

//   return (
//     <nav style={styles.nav}>
//       <Logo />

//       <div style={styles.navLinks}>
//         <Link style={styles.link} to="/">Home</Link>
//         <Link style={styles.link} to="/about">About</Link>

//         {/* Protected Gallery Link */}
//         <Link
//           style={styles.link}
//           to="/gallery"
//           onClick={handleGalleryClick}
//         >
//           Gallery
//         </Link>

//         <Link style={styles.link} to="/contact">Contact</Link>

//         {/* Login / Logout Section */}

//         {!isLoggedIn && (
//           <>
//             <Link to="/login" style={styles.loginBtn}>Login</Link>
//             <Link to="/signup" style={styles.signupBtn}>Signup</Link>
//           </>
//         )}
//         {isLoggedIn && (
//           <Link style={styles.uploadBtn} to="/admin-upload">
//             Upload Art
//           </Link>
//         )}


//         {isLoggedIn && (
//           <button onClick={handleLogout} style={styles.logoutBtn}>
//             Logout
//           </button>
//         )}

//       </div>
//     </nav>
//   );
// }

// const styles = {
//   nav: {
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "15px 40px",
//     backgroundColor: "#111",
//     alignItems: "center",
//   },

//   logo: {
//     color: "white",
//     letterSpacing: "1px"
//   },

//   navLinks: {
//     display: "flex",
//     alignItems: "center",
//     gap: "15px"
//   },

//   link: {
//     color: "white",
//     textDecoration: "none",
//     fontSize: "16px",
//   },

//   loginBtn: {
//     padding: "8px 18px",
//     border: "1px solid #ff9800",
//     borderRadius: "6px",
//     color: "#ff9800",
//     textDecoration: "none",
//     fontWeight: "500",
//     transition: "0.3s",
//   },

//   signupBtn: {
//     padding: "8px 18px",
//     backgroundColor: "#ff9800",
//     borderRadius: "6px",
//     color: "white",
//     textDecoration: "none",
//     fontWeight: "500",
//     transition: "0.3s",
//   },
//   uploadBtn: {
//   padding: "8px 18px",
//   backgroundColor: "#2bb800",
//   borderRadius: "6px",
//   color: "white",
//   textDecoration: "none",
//   fontWeight: "500",
//   boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
//   transition: "0.3s",
// },

//   logoutBtn: {
//     padding: "8px 18px",
//     backgroundColor: "#ff4d4d",
//     border: "none",
//     borderRadius: "6px",
//     color: "white",
//     cursor: "pointer",
//     fontWeight: "500"
//   }
// };

// export default Navbar;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const handleGalleryClick = (e) => {
    if (!isLoggedIn) {
      e.preventDefault();
      alert("Please login to access the Gallery");
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">

      <Logo />

      {/* Hamburger Icon */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div className={`navLinks ${menuOpen ? "active" : ""}`}>

        <Link className="link" to="/">Home</Link>

        <Link className="link" to="/about">About</Link>

        <Link
          className="link"
          to="/gallery"
          onClick={handleGalleryClick}
        >
          Gallery
        </Link>

        <Link className="link" to="/contact">Contact</Link>

        {!isLoggedIn && (
          <>
            <Link to="/login" className="loginBtn">Login</Link>
            <Link to="/signup" className="signupBtn">Signup</Link>
          </>
        )}

        {isLoggedIn && (
          <Link className="uploadBtn" to="/admin-upload">
            Upload Art
          </Link>
        )}

        {isLoggedIn && (
          <button onClick={handleLogout} className="logoutBtn">
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;