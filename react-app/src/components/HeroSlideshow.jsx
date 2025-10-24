import React, { useEffect, useState } from 'react';

const CAPTIONS = ['@John C', '@Sarah M', '@David K', '@Emily R'];
const IMAGES = [
  '/images/caption1.jpg',
  '/images/caption2.jpg',
  '/images/caption3.jpg',
  '/images/caption4.jpg',
];

function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % IMAGES.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="slideshow" style={{ position: 'relative' }}>
      {IMAGES.map((src, i) => (
        <div key={i} className="slide" style={{ display: i === index ? 'block' : 'none' }}>
          <img src={src} alt={`slide-${i}`} />
        </div>
      ))}
      <div className="mention-capsule">
        <p id="caption-text">{CAPTIONS[index]}</p>
      </div>
    </div>
  );
}

export default HeroSlideshow;
