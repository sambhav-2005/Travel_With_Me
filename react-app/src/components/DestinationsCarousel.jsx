import React, { useEffect, useMemo, useRef, useState } from 'react';

const DESTS = [
  { src: '/images/keral.jpg', label: 'Kerela' },
  { src: '/images/manal.jpg', label: 'Manali' },
  { src: '/images/goa.jpg', label: 'Goa' },
  { src: '/images/jaipur.jpg', label: 'Jaipur' },
  { src: '/images/rishikesh.jpg', label: 'Rishikesh' },
  { src: '/images/newdelhi.jpg', label: 'New Delhi' },
  { src: '/images/coorgupdated.jpg', label: 'Coorg' },
  { src: '/images/lakshdweep.jpg', label: 'Lakshdweep' },
  { src: '/images/pahalgham.jpg', label: 'Pahalgham' },
  { src: '/images/mysore.jpg', label: 'Mysore' },
];

function DestinationsCarousel() {
  const trackRef = useRef(null);
  const windowRef = useRef(null);
  const [index, setIndex] = useState(0);

  const slideWidth = useMemo(() => {
    if (!windowRef.current) return 0;
    const first = windowRef.current.querySelector('.img-container');
    if (!first) return 0;
    const style = window.getComputedStyle(first);
    return first.offsetWidth + parseInt(style.marginRight, 10);
  }, [windowRef.current?.offsetWidth]);

  const visibleSlides = useMemo(() => {
    if (!windowRef.current || !slideWidth) return 1;
    return Math.max(Math.floor(windowRef.current.offsetWidth / slideWidth), 1);
  }, [slideWidth]);

  useEffect(() => {
    function onResize() {
      setIndex((prev) => {
        const maxIndex = Math.max(DESTS.length - visibleSlides, 0);
        return Math.min(prev, maxIndex);
      });
    }
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, [visibleSlides]);

  const maxIndex = Math.max(DESTS.length - visibleSlides, 0);

  function prev() {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }
  function next() {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${index * (slideWidth || 0)}px)`;
    }
  }, [index, slideWidth]);

  return (
    <div className="slider-window" ref={windowRef}>
      <div className="slider-container">
        <button className="prev" onClick={prev}>&#10094;</button>
        <div className="slider-track" ref={trackRef}>
          {DESTS.map((d, idx) => (
            <div key={idx} className="img-container">
              <img src={d.src} alt={d.label} />
              <div className="dest-caption">{d.label}</div>
            </div>
          ))}
        </div>
        <button className="next" onClick={next}>&#10095;</button>
      </div>
    </div>
  );
}

export default DestinationsCarousel;
