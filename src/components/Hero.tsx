
import React from 'react';
import Slideshow from './Slideshow';
import './Hero.css';
import NewYearCountdown from './NewYearCountdown';

const Hero: React.FC = () => {
    const showNewYear = true;

  if (showNewYear) {
    return <NewYearCountdown />;
  }
  const heroImages = [
  '/images/home/slide1.jpg',
  '/images/home/slide2.jpg',
  '/images/home/slide3.jpg',
  '/images/home/slide4.jpg',
  '/images/home/slide5.jpg',
  //'/images/home/slide6.jpg'
];

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-branding">
            <h1 className="brand-name">WishIn Bloom</h1>
            <p className="brand-slogan">Where Every Gift Blooms with Meaning.</p>
          </div>
          <p className="hero-description">
            From delicate hands to heartfelt moments
            we craft treasures that feel like wishes come true.
            {/* <br />
            <span className="hero-highlight">
              This week, our creations come to life in person.
              we’ll be at the ByWard Market from May 27–31.
            </span> */}
          </p>

          {/* <div className="hero-buttons">
            <a href="/learn-more" className="btn btn-secondary">Learn More</a>
          </div> */}
        </div>
        
        <div className="hero-slideshow">
          <Slideshow 
            images={heroImages}
            autoPlay={true}
            autoPlayInterval={4000}
            showControls={true}
            showIndicators={true}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
