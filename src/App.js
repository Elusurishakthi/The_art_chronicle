// 

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./pages/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import ArtDetails from "./pages/ArtDetails";
import CategoryPage from "./pages/CategoryPage";
import PrivateRoute from "./components/PrivateRoute";
import AdminUpload from "./pages/AdminUpload";
function App() {
  return (
    <Router>
      <div className="app-wrapper">

        <Navbar />

        <div className="content">
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            {/* Gallery Protected */}
            <Route
              path="/gallery"
              element={
                <PrivateRoute>
                  <Gallery />
                </PrivateRoute>
              }
            />

            <Route path="/contact" element={<Contact />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            {/* Art Details Protected */}
            <Route
              path="/art/:id"
              element={
                <PrivateRoute>
                  <ArtDetails />
                </PrivateRoute>
              }
            />

            <Route path="/category/:id" element={<CategoryPage />} />
            <Route
              path="/admin-upload"
              element={
                <PrivateRoute>
                  <AdminUpload />
                </PrivateRoute>
              }
            />

          </Routes>
        </div>

        <Footer />

      </div>
    </Router>
  );
}

export default App;