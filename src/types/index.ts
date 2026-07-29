export interface User {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface Tour {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
}

export interface Flight {
  id: string;
  from: string;
  to: string;
  time: string;
  price: number;
}

export interface SearchType {
  id: string;
  title: string;
  placeholder: string;
  icon: string;
}

export interface TravelHistory {
  id: string;
  destination: string;
  image: string;
  visitedDate: string;
}