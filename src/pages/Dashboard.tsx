import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  DashboardContainer,
  Sidebar,
  SidebarTitle,
  SidebarList,
  SidebarItem,
  MainContent,
  DashboardHeader,
  Cards,
  Card,
  CardIcon,
  CardTitle,
  CardDescription,
  TravelHistory,
  HistoryTitle,
  HistoryList,
  HistoryCard,
  HistoryImage,
  HistoryContent,
  HistoryDestination,
  HistoryDate,
} from './Dashboard.styles';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const travelHistory = [
    {
      id: '1',
      destination: 'Paris, France',
      image: '/images/paris.jpg',
      visitedDate: 'June 2023',
    },
    {
      id: '2',
      destination: 'Dubai, UAE',
      image: '/images/dubai.jpg',
      visitedDate: 'December 2023',
    },
    {
      id: '3',
      destination: 'Goa, India',
      image: '/images/goa.jpg',
      visitedDate: 'March 2024',
    },
  ];

  return (
    <DashboardContainer>
      <Sidebar>
        <SidebarTitle>Dashboard</SidebarTitle>
        <SidebarList>
          <SidebarItem>
            <i className="fas fa-user"></i>
            Profile
          </SidebarItem>
          <SidebarItem>
            <i className="fas fa-suitcase-rolling"></i>
            My Trips
          </SidebarItem>
          <SidebarItem>
            <i className="fas fa-star"></i>
            Reviews
          </SidebarItem>
          <SidebarItem>
            <i className="fas fa-cog"></i>
            Settings
          </SidebarItem>
          <SidebarItem onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </SidebarItem>
        </SidebarList>
      </Sidebar>

      <MainContent>
        <DashboardHeader>
          <h1>Welcome, {user?.name || 'User'}</h1>
        </DashboardHeader>

        <Cards>
          <Card>
            <CardIcon>
              <i className="fas fa-map"></i>
            </CardIcon>
            <CardTitle>Plan a Trip</CardTitle>
            <CardDescription>Create and organize your upcoming adventures.</CardDescription>
          </Card>
          <Card>
            <CardIcon>
              <i className="fas fa-heart"></i>
            </CardIcon>
            <CardTitle>Saved Places</CardTitle>
            <CardDescription>Check out your favorite destinations.</CardDescription>
          </Card>
          <Card>
            <CardIcon>
              <i className="fas fa-comment"></i>
            </CardIcon>
            <CardTitle>Write a Review</CardTitle>
            <CardDescription>Share your travel experiences with others.</CardDescription>
          </Card>
        </Cards>

        <TravelHistory>
          <HistoryTitle>Travel History</HistoryTitle>
          <HistoryList>
            {travelHistory.map((trip) => (
              <HistoryCard key={trip.id}>
                <HistoryImage src={trip.image} alt={trip.destination} />
                <HistoryContent>
                  <HistoryDestination>{trip.destination}</HistoryDestination>
                  <HistoryDate>Visited: {trip.visitedDate}</HistoryDate>
                </HistoryContent>
              </HistoryCard>
            ))}
          </HistoryList>
        </TravelHistory>
      </MainContent>
    </DashboardContainer>
  );
};

export default Dashboard;