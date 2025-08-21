import React from 'react'
import '../Styles/Services.css'
import image01 from "../assets/images/service01.jpg";
import image02 from "../assets/images/angel-01 (1).jpg";
import image03 from "../assets/images/due-diligence20210120160646 (1).jpg";
import image04 from "../assets/images/Portfolio-Management-1024x576 (1).png";
import image05 from "../assets/images/ligal.jpeg";
import image06 from "../assets/images/social-network-people-connecting-all-over-the-world-flat-illustration-free-vector (1).jpg";
import investor from "../assets/images/for-investor.jpg";
import startup from "../assets/images/startup.jpg";

const Services = () => {
  return (
    <>
      <section className="services-section" id="services">
  <div className="services-container"> 
    <div className="services-header">
      <div>
        <span className="services-subtitle">OUR SERVICES</span>
        <h2 className="services-title">How Can We Help</h2>
      </div>
    </div>

    <div className="services-grid">
    
      <div className="service-card">
        <img src={image01} alt="Startup Deal Access" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Startup Deal Access</h3>
          <p className="service-text">Gain early access to vetted, high-potential Indian startups across sectors like fintech, SaaS, healthtech, edtech and consumer tech.</p>
        </div>
      </div>

      <div className="service-card">
        <img src={image02} alt="Investor-Founder Matchmaking" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Investor-Founder Matchmaking</h3>
          <p className="service-text">We match investors with founders based on funding stage, industry and strategic fit, ensuring aligned growth interests.</p>
        </div>
      </div>

      <div className="service-card">
        <img src={image03} alt="Due Diligence Support" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Due Diligence Support</h3>
          <p className="service-text">We provide comprehensive profiles, pitch decks, traction data and risk assessments to help you make informed investment decisions.</p>
        </div>
      </div>

      <div className="service-card">
        <img src={image04} alt="Portfolio Management Tools" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Portfolio Management Tools</h3>
          <p className="service-text">Track your startup investments, performance metrics and key updates through our intuitive investor dashboard.</p>
        </div>
      </div>

      <div className="service-card">
        <img src={image05} alt="Legal & Compliance Guidance" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Legal & Compliance Guidance</h3>
          <p className="service-text">Access support for cross-border investments, regulatory compliance and deal structuring through our legal partners.</p>
        </div>
      </div>

      <div className="service-card">
        <img src={image06} alt="Community & Networking" className="service-image" />
        <div className="service-content">
          <h3 className="service-heading">Community & Networking</h3>
          <p className="service-text">Join an exclusive network of investors, founders and advisors through our events, webinars and curated introductions.</p>
        </div>
      </div>

    </div>
  </div>
</section>

<div className="service2nd-container" id="news">
    <div className="right">
      <img src={investor} alt="Team Illustration" /> 
    </div>
    <div className="left couts">
      <span>FOR INVESTORS</span>
      <h2>Investment Opportunities with IPO-Ready Potential</h2>
      <p>India IPO Elite Club offers a unique chance to not only build a high-growth, diversified portfolio but also to invest in companies on the verge of public listing. As a member, you gain privileged access to IPO-bound startups, pre-IPO placements and private market deals across emerging sectors.</p>
      <p>We co-invest, mentor and build alongside our investors — so you’re not just betting on the future, you're actively shaping it.</p>
      <ul>
        <li>	Discover & Invest in Curated IPO-Ready Deals</li>
        <li>	Track with a Tech-Driven Investor Dashboard</li>
        <li>	Build a Network with Founders, Funds & Family Offices</li>
      </ul>
    </div>
  </div>
<div className="service2nd-container">
    <div className="left">
      <span>FOR STARTUP FOUNDERS</span>
      <h2>UNLOCK Capital- ACCELERATE Your IPO Journey</h2>
      <p>Partner with the right capital ecosystem at India IPO Elite Club — where we don't just fund your vision, we help you scale it. Whether you're gearing up for growth, a pre-IPO round, or seeking strategic support, we back you with clarity, capital and connections.</p>
      <p>From first pitch to IPO bell, we’re with you through every milestone.</p>
      <ul>
        <li>	Growth & Pre-IPO Capital</li>
        <li>	Strategic Guidance for Listing Readiness</li>
        <li>  Investor Syndicates & Mentor Network</li>
        <li>	You Build. We Power Your Path to Public Markets.</li>
        <li>	Raise Smart. List Strong. Scale India-Wide.</li>
      </ul>
    </div>
    <div className="right">
      <img src={startup} alt="Team Illustration" />
    </div>
  </div>

    </>
  )
}

export default Services
