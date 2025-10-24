import React, { useState, useRef, useEffect } from 'react';
import type { Destination } from '../../types';
import {
  DestinationsContainer,
  Title,
  SliderWindow,
  SliderContainer,
  SliderTrack,
  ImageContainer,
  DestinationCaption,
  PrevButton,
  NextButton,
} from './Destinations.styles';

const Destinations: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const destinations: Destination[] = [
    { id: '1', name: 'Kerala', image: '/images/keral.jpg' },
    { id: '2', name: 'Manali', image: '/images/manal.jpg' },
    { id: '3', name: 'Goa', image: '/images/goa.jpg' },
    { id: '4', name: 'Jaipur', image: '/images/jaipur.jpg' },
    { id: '5', name: 'Rishikesh', image: '/images/rishikesh.jpg' },
    { id: '6', name: 'New Delhi', image: '/images/newdelhi.jpg' },
    { id: '7', name: 'Coorg', image: '/images/coorgupdated.jpg' },
    { id: '8', name: 'Lakshdweep', image: '/images/lakshdweep.jpg' },
    { id: '9', name: 'Pahalgham', image: '/images/pahalgham.jpg' },
    { id: '10', name: 'Mysore', image: '/images/mysore.jpg' },
  ];

  const updateSlider = () => {
    if (!trackRef.current || !sliderRef.current) return;

    const slideWidth = 280; // Fixed width for each slide
    const visibleSlides = Math.floor(sliderRef.current.offsetWidth / slideWidth);
    const maxIndex = Math.max(destinations.length - visibleSlides, 0);

    let newIndex = currentIndex;
    if (newIndex < 0) {
      newIndex = maxIndex;
    } else if (newIndex > maxIndex) {
      newIndex = 0;
    }

    trackRef.current.style.transform = `translateX(-${slideWidth * newIndex}px)`;
    setCurrentIndex(newIndex);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex(prev => prev + 1);
  };

  useEffect(() => {
    updateSlider();
  }, [currentIndex]);

  useEffect(() => {
    const handleResize = () => updateSlider();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <DestinationsContainer>
      <Title>Best Selling Destinations</Title>
      <SliderWindow ref={sliderRef}>
        <SliderContainer>
          <PrevButton onClick={handlePrev}>&#10094;</PrevButton>
          <SliderTrack ref={trackRef}>
            {destinations.map((destination) => (
              <ImageContainer key={destination.id}>
                <img src={destination.image} alt={destination.name} />
                <DestinationCaption>{destination.name}</DestinationCaption>
              </ImageContainer>
            ))}
          </SliderTrack>
          <NextButton onClick={handleNext}>&#10095;</NextButton>
        </SliderContainer>
      </SliderWindow>
    </DestinationsContainer>
  );
};

export default Destinations;