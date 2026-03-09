import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Gallery.css";

/* Import your own images from assets */
import painting from "../assets/painting form .jpg";
import dance from "../assets/classical fom.jpg";
import music from "../assets/music form.jpg";
import sculpture from "../assets/sculptureart.jpg";
import performing from "../assets/performance art.jpg";
import digital from "../assets/modren art.jpg";

function Gallery() {

  const navigate = useNavigate();

  /* NEW STATES FOR SEARCH + FILTER */
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("All");

  const categories = [
    { id: 1, name: "Traditional Painting Art Forms", image: painting, type:"Painting"},
    { id: 2, name: "Classical Dance Forms (India)", image: dance, type:"Dance"},
    { id: 3, name: "Music Forms", image: music, type:"Music"},
    { id: 4, name: "Sculpture & Craft Arts", image: sculpture, type:"Craft"},
    { id: 5, name: "Performing Arts", image: performing, type:"Performing"},
    { id: 6, name: "Modern & Digital Arts", image: digital, type:"Digital"},
  ];

  /* FILTER LOGIC */
  const filteredCategories = categories.filter((category)=>{
    const matchSearch = category.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || category.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="gallery-container">
      <div className="gallery-overlay">

        <h1 className="gallery-title">Art Categories</h1>

        {/* SEARCH + FILTER SECTION */}
        <div className="gallery-controls">

          <input
            type="text"
            placeholder="🔍 Search art category..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="search-bar"
          />

          <select
            value={filter}
            onChange={(e)=>setFilter(e.target.value)}
            className="category-filter"
          >
            <option value="All">All</option>
            <option value="Painting">Painting</option>
            <option value="Dance">Dance</option>
            <option value="Music">Music</option>
            <option value="Craft">Craft</option>
            <option value="Performing">Performing</option>
            <option value="Digital">Digital</option>
          </select>

        </div>

        {/* YOUR ORIGINAL CATEGORY GRID */}
        <div className="category-grid">
          {filteredCategories.map((category) => (
            <div key={category.id} className="category-card">
              
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>

              <div className="category-content">
                <h2>{category.name}</h2>

                <button
                  onClick={() => navigate(`/category/${category.id}`)}
                  className="explore-btn"
                >
                  Explore
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Gallery;