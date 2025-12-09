import { useState, useEffect } from 'react';
import './ManagePlaces.css';

function ManagePlaces() {
  const [places, setPlaces] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [rating, setRating] = useState(3);

  useEffect(() => {
    const savedPlaces = JSON.parse(localStorage.getItem('places')) || [];
    setPlaces(savedPlaces);
  }, []);

  const handleAddPlace = (e) => {
    e.preventDefault();
    const newPlace = {
      id: Date.now(),
      name,
      image,
      rating: Number(rating)
    };
    const updatedPlaces = [...places, newPlace];
    setPlaces(updatedPlaces);
    localStorage.setItem('places', JSON.stringify(updatedPlaces));
    setName('');
    setImage('');
    setRating(3);
  };

  const handleDelete = (id) => {
    const updatedPlaces = places.filter(p => p.id !== id);
    setPlaces(updatedPlaces);
    localStorage.setItem('places', JSON.stringify(updatedPlaces));
  };

  return (
    <div className="managePlaces">
      <h2>Manage Places</h2>
      <form onSubmit={handleAddPlace} className="placeForm">
        <input
          type="text"
          placeholder="Place Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          min="1"
          max="5"
          required
        />
        <button type="submit">Add Place</button>
      </form>

      <div className="placesList">
        {places.map(p => (
          <div key={p.id} className="placeCard">
            <img src={p.image} alt={p.name} />
            <div className="placeInfo">
              <p>{p.name}</p>
              <p>{'⭐'.repeat(p.rating)}</p>
              <button onClick={() => handleDelete(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManagePlaces;
