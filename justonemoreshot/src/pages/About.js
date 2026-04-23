import React, { useEffect } from 'react';
//import './About.css';

const About = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollValue = window.scrollY;
      const bg = document.querySelector('.background-image');
      if (bg) {
        bg.style.transform = `scale(${1 + scrollValue * 0.0003})`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    {
      title: "Our Philosophy",
      content: "Great photography is not about taking pictures — it is about understanding moments. We focus on timing, natural expressions, and authentic storytelling to create images that feel real and timeless."
    },
    {
      title: "What We Do",
      content: "From candid captures to creatively composed shots, we specialize in delivering visuals that combine artistic vision with technical excellence. Every project is approached with extreme attention to detail."
    },
    {
      title: "Our Approach",
      content: "We follow a simple yet effective approach — observe, connect, and capture. By understanding the subject and environment, we create photographs that reflect genuine emotion rather than staged perfection."
    },
    {
      title: "Why Choose Us",
      content: "We prioritize trust, reliability, and professionalism. Our goal is to provide not just photographs, but an experience that clients can depend on with absolute confidence and peace of mind."
    },
    {
      title: "The Studio",
      content: "Equipped with industry-leading gear and a passion for light, our studio environment is designed for creativity. We blend classic techniques with modern post-processing to deliver a signature look."
    },
    {
      title: "Client Focus",
      content: "Your story is the heartbeat of our work. We collaborate closely with every individual to ensure their personality shines through, resulting in a gallery that is deeply personal and unique."
    }
  ];

  return (
    <div className="about-wrapper">
      <div className="background-image"></div>
      <div className="content-overlay"></div>

      <div className="about-container">
        <header className="about-header">
          <span className="subtitle">Visual Excellence</span>
          <h1>JustOneMoreShot</h1>
          <div className="divider"></div>
        </header>

        {/* 6-Item Grid Layout */}
        <div className="about-grid">
          {sections.map((item, index) => (
            <div key={index} className="info-card">
              <span className="card-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </div>
          ))}
        </div>

        <footer className="about-footer">
          <h2>Our Vision</h2>
          <p>To build a creative space where photography becomes a powerful medium of storytelling, connecting people through shared moments.</p>
          <p className="tagline">Where every frame matters, and every moment lives on.</p>
        </footer>
      </div>
    </div>
  );
};

export default About;