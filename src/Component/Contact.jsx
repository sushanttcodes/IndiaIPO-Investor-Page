import React from 'react'
import '../Styles/Contact.css'
const Contact = () => {
  return (
    <>
      <div className="contact-container">
    <div className="contact-info">
      <h2>Contact Us</h2>
      <p>Pitch virtually in front of our India IPO Elite Club investment team.</p>
      <div className="icon-label">
        <div className="contact-icon">
          <i className="fa-solid fa-location-dot"></i>
        </div>
        <div>
          <h4>Corporate Address:</h4>
          <p>808, 8th Floor, D-Mall, Netaji Subhash Place, Pitampura, Delhi-110034</p>
        </div>
      </div>

      <div className="icon-label">
        <div className="contact-icon">
          <i className="fa-solid fa-location-dot"></i>
        </div>
        <div>
          <h4>Regional Address:</h4>
          <p>Office No. 601, Shagun Insignia, Ulwe, Sector-19, Navi Mumbai-410206</p>
        </div>
      </div>

      <div className="icon-label">
        <div className="contact-icon">
          <i className="fas fa-mobile-alt"></i>
        </div>
        <div>
          <h4>Calling Support:</h4>
          <p>Mobile: <a href="#">+91-74283-37280</a><br/>
             Telephone: <a href="#"> 011-47008280</a></p>
        </div>
      </div>

      <div className="icon-label">
        <div className="contact-icon">
          <i className="fa-solid fa-envelope"></i>
        </div>
        <div>
          <h4>Email Information: </h4>
          <p><a href="#">info@indiaipo.in</a><br/>
          <a href="#">indiaiposervices@gmail.com</a></p>
        </div>
      </div>
    </div>

        <div className="form-container" id="form-container">
                <form method="POST" action="" id="createInvestorForm" className="investor-form p-4 bg-white rounded ">

                    <div className="form-grid row">
                        <div className="form-group col-md-6">
                            <label><i className=""></i>Your Good Name</label>
                            <input type="text" name="name" className="form-control" placeholder="Your Good Name" required />
                        </div>
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Mobile No.</label>
                            <input type="text" name="mobile" className="form-control" placeholder="Mobile No" required />
                            <span className="invalid-feedback text-danger" id="mobileError"></span>
                        </div>
                    </div>

                    <div className="form-grid row">
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Email</label>
                            <input type="email" name="email" className="form-control" placeholder="Email Address" required />
                            <span className="invalid-feedback text-danger" id="emailError"></span>
                        </div>
                        <div className="form-group col-md-6">
                            <label>Ticket Size</label>
                            <select name="ticket_size" className="form-control" required>
                                <option value="" disabled selected hidden>Select Ticket Size</option>
                                <option value="Less than 50 Lakh">Less than 50 Lakh</option>
                                <option value="50 Lakh to 1 Crore">50 Lakh to 1 Crore</option>
                                <option value="1 Crore to 5 Crore">1 Crore to 5 Crore</option>
                                <option value="More than 5 Crore">More than 5 Crore</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-grid row">
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Preferred Industry</label>
                            <input type="text" name="preferred_industry" className="form-control" placeholder="Fintech, Healthcare..."/>
                        </div>
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Expected ROI (%)</label>
                            <input type="number" step="0.1" name="expected_roi" className="form-control" placeholder="e.g. 15"/>
                        </div>
                    </div>

                    <div className="form-grid row">
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Tenure of Investment</label>
                            <input type="text" name="tenure" className="form-control" placeholder="e.g. 3 Years"/>
                        </div>
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Type</label>
                            <select name="investment_type" className="form-control" required>
                                <option value="" disabled selected hidden>Select Investment Type</option>
                                <option value="debt">Debt</option>
                                <option value="equity">Equity</option>
                                <option value="hybrid">Hybrid</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-grid row">
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Type of Business</label>
                            <input type="text" name="business_type" className="form-control" placeholder="Startup, SME, etc."/>
                        </div>
                        <div className="form-group col-md-6">
                            <label><i className=""></i> Vintage (In Years)</label>
                            <input type="number" name="vintage" className="form-control" placeholder="e.g. 2"/>
                        </div>
                    </div>

                    <div className="text-center mt-4">
                      <button type="submit" className="theme-btn px-4 py-2" style={{backgroundColor: "#ff3c3c", 
  color: "white", border: "none"}}>Submit Now <i className="fas fa-arrow-right ms-1"></i></button>
                    </div>
                </form>
            </div>
  </div>
    </>
  )
}

export default Contact
