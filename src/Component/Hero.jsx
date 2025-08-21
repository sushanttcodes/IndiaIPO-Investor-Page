import React from 'react';
import '../Styles/Hero.css'
import heroImage from "../assets/images/Website Banner (3).jpg";
const Hero = () => {
  return (
    <>
      <section className="hero" id="home">
        <img src={heroImage} alt="Background" className="hero-bg" />
        <div className="hero-content">
          <h1 style={{ color: "white" }}>
            Connect with India’s Top Founders - Invest with Confidence
          </h1>
          <p style={{ textAlign: "center", color: "rgb(2, 2, 2)" }}>
            Invest Directly in Verified, Top-Performing Businesses through Elite Club.
          </p>
          <p style={{ textAlign: "center", color: "rgb(2, 2, 2)" }}>
            Elite Club is your gateway to investing in India’s most credible private companies.
            We connect investors <br /> like you with a curated pipeline of growth-ready startups,
            MSMEs and emerging businesses actively seeking <br /> capital, all audited, all vetted,
            all investor-ready.
          </p>
          <button className="cta-btn">
            <a
              href="#form-container"
              style={{ textDecoration: "none", color: "white" }}
            >
              START INVESTING NOW!
            </a>
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
