import './ourPlace.css';

function OurPlace({ places }) {
  return (
    <div>
      <div className="titlePlace">
        <h4>Most Visited Places</h4>
      </div>

      <div className="Gallary">
        {places.length === 0 && <p>No places yet</p>}
        {places.map(p => (
          <div key={p.id} className="placeCard">
            <img src={p.image} alt={p.title} />
            <p>{p.title}</p>
            <p>{'⭐'.repeat(p.rating)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurPlace;
