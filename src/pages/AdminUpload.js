import React, { useState } from "react";
import "./AdminUpload.css";

function AdminUpload() {

  const [name,setName] = useState("");
  const [image,setImage] = useState("");
  const [category,setCategory] = useState("");
  const [description,setDescription] = useState("");

  const handleSubmit = (e)=>{
    e.preventDefault();

    const newArt = {
      id:Date.now(),
      name,
      image,
      category,
      description
    };

    const storedArts = JSON.parse(localStorage.getItem("arts")) || [];
    const updatedArts = [...storedArts,newArt];

    localStorage.setItem("arts",JSON.stringify(updatedArts));

    alert("Art Uploaded Successfully!");

    setName("");
    setImage("");
    setCategory("");
    setDescription("");
  };

  return (
    <div className="upload-container">

      <div className="upload-card">

        <h1>Upload New Art</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Art Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e)=>setImage(e.target.value)}
            required
          />

          <select
            value={category}
            onChange={(e)=>setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Painting">Painting</option>
            <option value="Dance">Dance</option>
            <option value="Music">Music</option>
            <option value="Craft">Craft</option>
            <option value="Digital">Digital</option>
          </select>

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            required
          />

          <button type="submit">Upload Art</button>

        </form>

      </div>

    </div>
  );
}

export default AdminUpload;