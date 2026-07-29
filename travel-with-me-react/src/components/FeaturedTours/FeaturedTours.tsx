import React from 'react';
import type { Tour } from '../../types';
import {
  ToursContainer,
  MainTitle,
  SubTitle,
  TourCards,
  TourCard,
  CardImage,
  CardContent,
  InformationCapsules,
  PriceCapsule,
  RateCapsule,
  TourInformation,
  TourDescription,
  TourLocation,
} from './FeaturedTours.styles';

const FeaturedTours: React.FC = () => {
  const tours: Tour[] = [
    {
      id: '1',
      title: "A good traveler has no fixed plans and is not intent on arriving.",
      location: 'Kuala Lumpur, Malaysia',
      price: 2500,
      rating: 2,
      image: '/images/tour1.jpg',
      description: "A good traveler has no fixed plans and is not intent on arriving.",
    },
    {
      id: '2',
      title: "The journey of a thousand miles begins with a single step.",
      location: 'Sentosa Island, Singapore',
      price: 3000,
      rating: 3,
      image: '/images/tour2.jpg',
      description: "The journey of a thousand miles begins with a single step.",
    },
    {
      id: '3',
      title: "Travel is the only thing you buy that makes you richer.",
      location: 'Phuket, Thailand',
      price: 5000,
      rating: 4,
      image: '/images/tour3.jpg',
      description: "Travel is the only thing you buy that makes you richer.",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i
          key={i}
          className={i <= rating ? 'fas fa-star' : 'far fa-star'}
        />
      );
    }
    return stars;
  };

  return (
    <ToursContainer>
      <MainTitle>Featured Tours</MainTitle>
      <SubTitle>Most Popular Tours</SubTitle>
      <TourCards>
        {tours.map((tour) => (
          <TourCard key={tour.id}>
            <CardImage src={tour.image} alt={tour.title} />
            <CardContent>
              <InformationCapsules>
                <PriceCapsule>From ₹{tour.price}</PriceCapsule>
                <RateCapsule>{renderStars(tour.rating)}</RateCapsule>
              </InformationCapsules>
              <TourInformation>
                <TourDescription>{tour.description}</TourDescription>
                <TourLocation>{tour.location}</TourLocation>
              </TourInformation>
            </CardContent>
          </TourCard>
        ))}
      </TourCards>
    </ToursContainer>
  );
};

export default FeaturedTours;