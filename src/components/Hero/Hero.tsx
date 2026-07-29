import React, { useState, useEffect } from 'react';
import {
  HeroContainer,
  LeftSection,
  Slideshow,
  Slide,
  MentionCapsule,
  Partition,
  RightSection,
  Content,
  Heading,
  Description,
  BookButton,
} from './Hero.styles';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { image: '/images/caption1.jpg', caption: '@John C' },
    { image: '/images/caption2.jpg', caption: '@Sarah M' },
    { image: '/images/caption3.jpg', caption: '@David K' },
    { image: '/images/caption4.jpg', caption: '@Emily R' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <HeroContainer>
      <LeftSection>
        <Slideshow>
          {slides.map((slide, index) => (
            <Slide
              key={index}
              className={index === currentSlide ? 'active' : ''}
            >
              <img src={slide.image} alt={`Slide ${index + 1}`} />
            </Slide>
          ))}
        </Slideshow>
        <MentionCapsule>
          <p>{slides[currentSlide].caption}</p>
        </MentionCapsule>
      </LeftSection>

      <Partition>&nbsp;</Partition>

      <RightSection>
        <Content>
          <Heading>Find things to do for everything you're into</Heading>
          <Description>Browse 400,000+ experiences and book with us.</Description>
          <BookButton>Book now</BookButton>
        </Content>
      </RightSection>
    </HeroContainer>
  );
};

export default Hero;