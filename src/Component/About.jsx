import React from 'react'
import '../Styles/About.css'
import aboutImage from "../assets/images/about-1.png";
const About = () => {
  return (
    <>
      <div className="about-section" id="about">
    <div className="right">
      <img src={aboutImage} alt="Team Illustration" /> 
    </div>
    <div className="left couts">
      <h2>About Us</h2>
      <p>India IPO Elite Club is a curated investor network by <b>India IPO,</b> designed exclusively for selective investors looking to participate in high-potential <b>IPO-bound companies, pre-IPO deals and fast-scaling startups.</b></p>
      <p>Whether you're a seasoned investor, HNI, family office, or institutional player — we give you access to vetted, growth-stage companies ready to scale, list, or raise expansion capital.</p>
      <p>Join the league of strategic investors fueling India's next unicorns and IPO champions with India IPO having a legacy of over 120 successful IPOs and fundraising of ₹650+ crores.</p>
    </div>
    
  </div>
    </>
  )
}

export default About;
