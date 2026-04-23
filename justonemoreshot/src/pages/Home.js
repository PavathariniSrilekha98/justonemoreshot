import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {

  // 🔥 FINAL alignment tuning (balanced view)
  const collections = [
    { title: "Architecture", img: "/images/pava1.jpeg", pos: "center" },
    { title: "Wild Souls", img: "/images/pava2.jpeg", pos: "center" },
    { title: "Urban Pulse", img: "/images/pava3.jpg", pos: "50% 25%" }, // ✅ balanced
    { title: "Quiet Nature", img: "/images/pava4.jpg", pos: "center" },
    { title: "Humanity", img: "/images/pava5.jpg", pos: "50% 20%" },   // ✅ balanced
    { title: "Ethereal Light", img: "/images/pava6.jpg", pos: "center" }
  ];

  return (
    <div className="home-wrapper">
      
      {/* HERO */}
      <section className="hero-v2">
        <div className="hero-video-container">
          <img 
            src="/images/pava10.jpg" 
            alt="Cinematic Landscape" 
            className="hero-media"
          />
        </div>

        <div className="hero-overlay-v2"></div>

        <div className="hero-content-v2">
          <p className="hero-pretitle">The Art of Observation</p>
          <h1 className="hero-main-title">JustOneMoreShot</h1>

          <div className="hero-cta-group">
            <Link to="/gallery" className="btn-primary">View Gallery</Link>
            <Link to="/contact" className="btn-secondary">Inquire</Link>
          </div>
        </div>
      </section>

      {/* SELECTED STORIES */}
      <section className="curated-section">
        <div className="section-intro">
          <h2>Selected Stories</h2>
          <p>Every frame is a choice. Every shadow is a secret.</p>
        </div>

        <div className="editorial-grid">
          {collections.map((item, index) => (
            <div key={index} className="grid-box">
              <div className="inner-box">
                <img 
                  src={item.img} 
                  alt={item.title}
                  style={{ objectPosition: item.pos }}  // 🔥 KEY FIX
                />
                <div className="box-hover">
                  <span className="box-category">Portfolio</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer-minimal">
        <div className="footer-bg-overlay"></div> {/* 🔥 The new background element */}
        <div className="footer-content">
          <h3>Let's capture the unseen.</h3>
          <Link to="/contact" className="contact-link">Get in touch</Link>
        </div>
      </footer>
    </div>
  );
}

export default Home;