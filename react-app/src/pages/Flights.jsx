import { useState } from 'react';
import './Flights.css';

const Flights = () => {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [sortBy, setSortBy] = useState('low-high');

  const flightData = [
    { from: 'chandigarh', to: 'delhi', time: '06:30', price: 2500 },
    { from: 'chandigarh', to: 'delhi', time: '09:00', price: 3200 },
    { from: 'chandigarh', to: 'delhi', time: '14:15', price: 2800 },
    { from: 'chandigarh', to: 'delhi', time: '19:45', price: 4000 },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const foundFlights = flightData.filter(
      (f) =>
        f.from.toLowerCase() === fromCity.trim().toLowerCase() &&
        f.to.toLowerCase() === toCity.trim().toLowerCase()
    );
    setFlights(foundFlights);
    setShowResults(true);
  };

  const sortFlights = (flightsList, sortType) => {
    const sorted = [...flightsList];
    if (sortType === 'low-high') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortType === 'earliest') {
      sorted.sort((a, b) => a.time.localeCompare(b.time));
    }
    return sorted;
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const sortedFlights = sortFlights(flights, sortBy);

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flights-page">
      <div className="flight-container">
        <div className="search-box">
          <h2>Find Your Flight</h2>
          <form onSubmit={handleSearch}>
            <div className="form-row">
              <input
                type="text"
                placeholder="From (e.g. Chandigarh)"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="To (e.g. Delhi)"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={today}
                required
              />
              <button type="submit">Search</button>
            </div>
          </form>
        </div>

        {showResults && flights.length > 0 && (
          <div className="filters">
            <label htmlFor="sort">Sort By:</label>
            <select id="sort" value={sortBy} onChange={handleSortChange}>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="earliest">Earliest Departure</option>
            </select>
          </div>
        )}

        <div className="results">
          {showResults && sortedFlights.length === 0 && (
            <p className="no-results">No flights found.</p>
          )}
          {sortedFlights.map((flight, index) => (
            <div key={index} className="flight-card">
              <h3>{flight.from.charAt(0).toUpperCase() + flight.from.slice(1)} ✈ {flight.to.charAt(0).toUpperCase() + flight.to.slice(1)}</h3>
              <p><strong>Departure:</strong> {flight.time}</p>
              <p><strong>Price:</strong> ₹{flight.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Flights;
