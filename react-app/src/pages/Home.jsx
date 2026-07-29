import { useState, useEffect } from 'react';
import './Home.css';
import WhatsAppButton from '../components/WhatsAppButton';

const Home = () => {
  const [heading, setHeading] = useState('Where to?');
  const [searchPlaceholder, setSearchPlaceholder] = useState('Places to go, things to do, hotels...');
  const [showFlightSearch, setShowFlightSearch] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderIndex, setSliderIndex] = useState(0);

  const slides = [
    { image: '/images/caption1.jpg', caption: '@John C' },
    { image: '/images/caption2.jpg', caption: '@Sarah M' },
    { image: '/images/caption3.jpg', caption: '@David K' },
    { image: '/images/caption4.jpg', caption: '@Emily R' },
  ];

  const destinations = [
    { image: '/images/keral.jpg', name: 'Kerela' },
    { image: '/images/manal.jpg', name: 'Manali' },
    { image: '/images/goa.jpg', name: 'Goa' },
    { image: '/images/jaipur.jpg', name: 'Jaipur' },
    { image: '/images/rishikesh.jpg', name: 'Rishikesh' },
    { image: '/images/newdelhi.jpg', name: 'New Delhi' },
    { image: '/images/coorgupdated.jpg', name: 'Coorg' },
    { image: '/images/lakshdweep.jpg', name: 'Lakshdweep' },
    { image: '/images/pahalgham.jpg', name: 'Pahalgham' },
    { image: '/images/mysore.jpg', name: 'Mysore' },
  ];

  const tours = [
    {
      image: '/images/tour1.jpg',
      price: 2500,
      stars: 2,
      description: 'A good traveler has no fixed plans and is not intent on arriving.',
      location: 'Kuala Lumpur, Malaysia',
    },
    {
      image: '/images/tour2.jpg',
      price: 3000,
      stars: 3,
      description: 'The journey of a thousand miles begins with a single step.',
      location: 'Sentosa Island, Singapore',
    },
    {
      image: '/images/tour3.jpg',
      price: 5000,
      stars: 4,
      description: 'Travel is the only thing you buy that makes you richer.',
      location: 'Phuket, Thailand',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = (title, placeholder, isFlight) => {
    if (!title || title.toLowerCase() === 'search all') {
      setHeading('Where to?');
      setSearchPlaceholder('Places to go, things to do, hotels...');
      setShowFlightSearch(false);
    } else {
      setHeading(title);
      if (isFlight) {
        setShowFlightSearch(true);
      } else {
        setSearchPlaceholder(placeholder || 'Places to go, things to do, hotels...');
        setShowFlightSearch(false);
      }
    }
  };

  const handlePrevSlider = () => {
    setSliderIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextSlider = () => {
    const maxIndex = Math.max(0, destinations.length - 4);
    setSliderIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const renderStars = (count) => {
    return Array.from({ length: 4 }, (_, i) => (
      <i key={i} className={i < count ? 'fas fa-star' : 'far fa-star'}></i>
    ));
  };

  return (
    <div className="home">
      <section className="header">
        <h1 id="temp_text">{heading}</h1>
        <div className="choices">
          <ul>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('', '', false)}
            >
              <i className="fa fa-list" aria-hidden="true">&nbsp;</i>Search All
            </li>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('Stay somewhere Great', 'Hotel name or destination', false)}
            >
              <i className="fa fa-bed" aria-hidden="true">&nbsp;</i>Hotels
            </li>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('Do something fun', 'Attraction, activity or destination', false)}
            >
              <i className="fa fa-camera" aria-hidden="true">&nbsp;</i>Things to Do
            </li>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('Find places to eat', 'Restaurant or Destination', false)}
            >
              <i className="fa fa-cutlery" aria-hidden="true">&nbsp;</i>Restaurants
            </li>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('Find the best flight', '', true)}
            >
              <i className="fa fa-plane" aria-hidden="true">&nbsp;</i>Flights
            </li>
            <li
              className="underlined"
              onClick={() => handleCategoryClick('Explore places to rent', 'Destination', false)}
            >
              <i className="fa fa-home" aria-hidden="true">&nbsp;</i>Holiday Homes
            </li>
          </ul>
          {!showFlightSearch ? (
            <div className="search-container default-search">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                id="search_element"
                type="text"
                name="search_bar"
                placeholder={searchPlaceholder}
              />
              <button className="search-button">Search</button>
            </div>
          ) : (
            <div className="flights-container flights-search">
              <form id="search-flight">
                <div className="input-group">
                  <i className="fas fa-plane-departure"></i>
                  <span className="fixed-text">&nbsp;From:</span>
                  <input type="text" className="input-placeholder" placeholder="Origin" />
                </div>
                <div className="input-group">
                  <i className="fas fa-plane-arrival"></i>
                  <span className="fixed-text">&nbsp;To:</span>
                  <input type="text" className="input-placeholder" placeholder="Destination" />
                </div>
                <div className="input-group">
                  <i className="fas fa-calendar-alt"></i>
                  <input type="text" className="input-placeholder" placeholder="&nbsp;1 Jan → 10 Jan" />
                </div>
                <div className="input-group">
                  <i className="fas fa-user-friends"></i>
                  <input type="number" className="input-placeholder" placeholder="&nbsp;1 Traveler" />
                </div>
                <button type="submit" className="search-button" id="btn-src">
                  Search
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      <section className="hero">
        <div className="left">
          <div className="slideshow">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="slide"
                style={{ display: index === slideIndex ? 'block' : 'none' }}
              >
                <img src={slide.image} alt={`slide-${index}`} />
              </div>
            ))}
          </div>
          <div className="mention-capsule">
            <p id="caption-text">{slides[slideIndex].caption}</p>
          </div>
        </div>
        <div className="partition">&nbsp;</div>
        <div className="right">
          <div className="content">
            <h1 className="heading">Find things to do for everything you're into</h1>
            <p>Browse 400,000+ experiences and book with us.</p>
            <button id="btn-book-now">Book now</button>
          </div>
        </div>
      </section>

      <section className="destinations">
        <h1>Best Selling Destinations</h1>
        <div className="slider-window">
          <div className="slider-container">
            <button className="prev" onClick={handlePrevSlider}>
              &#10094;
            </button>
            <div className="slider-track" style={{ transform: `translateX(-${sliderIndex * 262}px)` }}>
              {destinations.map((dest, index) => (
                <div key={index} className="img-container">
                  <img src={dest.image} alt={dest.name} />
                  <div className="dest-caption">{dest.name}</div>
                </div>
              ))}
            </div>
            <button className="next" onClick={handleNextSlider}>
              &#10095;
            </button>
          </div>
        </div>
      </section>

      <section className="featured-tours">
        <h1>Featured Tours</h1>
        <h2>Most Popular Tours</h2>
        <div className="tour-cards">
          {tours.map((tour, index) => (
            <div key={index} className="first-tour">
              <img src={tour.image} alt={`tour-${index}`} />
              <div className="card-content">
                <div className="information-capsules">
                  <div className="price-capsule">From &#8377;{tour.price}</div>
                  <div className="rate-capsule">{renderStars(tour.stars)}</div>
                </div>
                <div className="tour-information">
                  <p>{tour.description}</p>
                  <p className="tour-location">{tour.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
};

export default Home;
