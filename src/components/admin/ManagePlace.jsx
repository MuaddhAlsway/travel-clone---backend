import { useState, useEffect } from "react";
import axios from "axios";
import './ManagePlaces.css';

function ManagePlaces() {
  const [places, setPlaces] = useState([]);
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [rating, setRating] = useState(3);

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    const res = await axios.get("http://localhost:5000/api/places");
    setPlaces(res.data);
  };

  const handleAddPlace = async (e) => {
    e.preventDefault();
    if (!title || !imageFile) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("rating", rating);
    formData.append("image", imageFile);

    await axios.post("http://localhost:5000/api/places", formData);
    setTitle(""); setImageFile(null); setRating(3);
    fetchPlaces();
  };

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure to delete?")) {
      await axios.delete(`http://localhost:5000/api/places/${id}`);
      fetchPlaces();
    }
  };

  return (
    <div className="managePlaces">
      <h2>Manage Places</h2>
      <form onSubmit={handleAddPlace} className="placeForm">
        <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required/>
        <input type="file" accept="image/*" onChange={e=>setImageFile(e.target.files[0])} required/>
        <input type="number" placeholder="Rating" value={rating} onChange={e=>setRating(e.target.value)} min="1" max="5" required/>
        <button type="submit">Add Place</button>
      </form>

      <div className="placesList">
        {places.map(p => (
          <div key={p._id} className="placeCard">
            <img src={`http://localhost:5000${p.image}`} alt={p.title}/>
            <p>{p.title}</p>
            <p>{'⭐'.repeat(p.rating)}</p>
            <button onClick={()=>handleDelete(p._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManagePlaces;
