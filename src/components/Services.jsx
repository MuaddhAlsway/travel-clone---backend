import './Services.css';

const servicesData = [
  {
    id: 1,
    title: "Flight Booking",
    description: "Book flights easily and quickly with the best prices.",
    icon: "✈️",
  },
  {
    id: 2,
    title: "Hotel Reservations",
    description: "Find and reserve hotels worldwide with great deals.",
    icon: "🏨",
  },
  {
    id: 3,
    title: "Travel Packages",
    description: "Explore curated travel packages for your perfect trip.",
    icon: "🧳",
  },
];

function Services() {
  return (
    <div className="servicesWrapper">
      <h2>Our Services</h2>
      <div className="servicesGrid">
        {servicesData.map(service => (
          <div className="serviceCard" key={service.id}>
            <div className="serviceIcon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
