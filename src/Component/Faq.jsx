import React, { useState } from "react";
import "../Styles/Faq.css";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Who can register as an investor in Elite Club?",
      answer:
        "Elite Club is open to angel investors, VCs, AIFs, HNIs, NBFCs, family offices and institutional investors. If you're looking to invest in credible, vetted and growth-oriented Indian businesses, you can register and get access to a curated deal flow tailored to your investment profile.",
    },
    {
      question: "How does Elite Club select the businesses?",
      answer:
        "We follow a strict selection process based on financial health, growth potential, market traction and regulatory compliance. Only companies with audited financials, validated business models and clear fundraising goals are shortlisted, ensuring you get access to quality, investor-ready opportunities.",
    },
    {
      question: "What kind of businesses are listed?",
      answer:
        "Our network includes profitable MSMEs, fast-scaling startups and private companies preparing for IPO. These businesses come from sectors like manufacturing, tech, FMCG, healthcare and more, all selected based on stability, scalability and investor interest.",
    },
    {
      question: "Do startups go through due diligence?",
      answer:
        "Yes, every startup or company listed on the Elite Club undergoes a multi-stage screening process. We verify legal, financial and business metrics through documents, audits and expert review. Only those who pass basic due diligence and align with investor expectations are brought forward.",
    },
    {
      question: "Can I co-invest with others?",
      answer:
        "Yes. We enable co-investment opportunities for investors who want to pool capital with others. Syndicates, family offices and venture partners often co-invest, reducing individual risk while participating in promising deals. You can express your co-investment interest during onboarding or deal evaluation.",
    },
    {
      question: "Do I get post-investment support?",
      answer:
        "While Elite Club doesn’t manage portfolios, we facilitate post-investment communication between investors and companies. You’ll get updates on business performance, reporting schedules and potential follow-on rounds if applicable. We ensure the relationship stays professional and information-rich post-funding.",
    },
    {
      question: "Can I invest anonymously?",
      answer:
        "You remain anonymous until you choose to engage with a business. Initial browsing is confidential. Once you express interest in a deal, we introduce you to the company, with your consent, for further discussion. Your privacy is respected throughout the process.",
    },
    {
      question: "Is there any registration fee for investors?",
      answer:
        "No, registering as an investor on the Elite Club is free. Once you're onboarded and verified, you get access to our private deal flow, investor dashboard and exclusive business introductions without any upfront cost.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="main-faq">
      <h1>Frequently Asked Questions</h1>
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <div className="icon-circle">
                <span className="icon">
                  {activeIndex === index ? "▲" : "▼"}
                </span>
              </div>
            </div>
            {activeIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
