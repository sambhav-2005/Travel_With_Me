import React, { useState, useEffect } from 'react';
import type { Flight } from '../types';
import {
  FlightContainer,
  SearchBox,
  Title,
  FlightForm,
  FormRow,
  Input,
  SearchButton,
  Filters,
  SortSelect,
  Results,
  FlightCard,
  FlightRoute,
  FlightTime,
  FlightPrice,
  NoResults,
} from './Flights.styles';

const Flights: React.FC = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [sortBy, setSortBy] = useState('low-high');
  const [showFilters, setShowFilters] = useState(false);

  // Dummy flight data
  const allFlights: Flight[] = [
    { id: '1', from: 'Chandigarh', to: 'Delhi', time: '06:30', price: 2500 },
    { id: '2', from: 'Chandigarh', to: 'Delhi', time: '09:00', price: 3200 },
    { id: '3', from: 'Chandigarh', to: 'Delhi', time: '14:15', price: 2800 },
    { id: '4', from: 'Chandigarh', to: 'Delhi', time: '19:45', price: 4000 },
    { id: '5', from: 'Delhi', to: 'Mumbai', time: '08:00', price: 3500 },
    { id: '6', from: 'Delhi', to: 'Mumbai', time: '12:30', price: 4200 },
    { id: '7', from: 'Mumbai', to: 'Bangalore', time: '10:15', price: 2800 },
    { id: '8', from: 'Mumbai', to: 'Bangalore', time: '16:45', price: 3200 },
  ];

  useEffect(() => {
    // Restrict date to today and future
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const fromLower = from.trim().toLowerCase();
    const toLower = to.trim().toLowerCase();

    const foundFlights = allFlights.filter(
      flight =>
        flight.from.toLowerCase() === fromLower &&
        flight.to.toLowerCase() === toLower
    );

    setFlights(foundFlights);
    setShowFilters(foundFlights.length > 0);
  };

  const handleSort = (sortType: string) => {
    setSortBy(sortType);
    let sorted = [...flights];

    switch (sortType) {
      case 'low-high':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'high-low':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'earliest':
        sorted.sort((a, b) => a.time.localeCompare(b.time));
        break;
      default:
        break;
    }

    setFlights(sorted);
  };

  return (
    <FlightContainer>
      <SearchBox>
        <Title>Find Your Flight</Title>
        <FlightForm onSubmit={handleSearch}>
          <FormRow>
            <Input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="From (e.g. Chandigarh)"
              required
            />
            <Input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="To (e.g. Delhi)"
              required
            />
          </FormRow>
          <FormRow>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <SearchButton type="submit">Search</SearchButton>
          </FormRow>
        </FlightForm>
      </SearchBox>

      {showFilters && (
        <Filters>
          <label htmlFor="sort">Sort By:</label>
          <SortSelect
            id="sort"
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
          >
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="earliest">Earliest Departure</option>
          </SortSelect>
        </Filters>
      )}

      <Results>
        {flights.length === 0 ? (
          <NoResults>No flights found.</NoResults>
        ) : (
          flights.map((flight) => (
            <FlightCard key={flight.id}>
              <FlightRoute>{flight.from} ✈ {flight.to}</FlightRoute>
              <FlightTime><strong>Departure:</strong> {flight.time}</FlightTime>
              <FlightPrice><strong>Price:</strong> ₹{flight.price}</FlightPrice>
            </FlightCard>
          ))
        )}
      </Results>
    </FlightContainer>
  );
};

export default Flights;