import React from 'react';

function SpecialOffers() {
  const offers = [
    {
      id: 1,
      title: 'Professional Web Package',
      originalPrice: '$999',
      discountPrice: '$799',
      discount: '20% OFF',
      features: ['Custom Website Design', 'Mobile Responsive', 'SEO Optimization', 'Basic Analytics'],
      validUntil: 'Limited Time',
      icon: '💼'
    },
    {
      id: 2,
      title: 'Business Growth Bundle',
      originalPrice: '$1499',
      discountPrice: '$1199',
      discount: '20% OFF',
      features: ['Website + Mobile App', 'Branding Package', 'Marketing Campaign', '6 Months Support'],
      validUntil: 'Limited Time',
      icon: '🚀'
    },
    {
      id: 3,
      title: 'Digital Marketing Suite',
      originalPrice: '$799',
      discountPrice: '$599',
      discount: '25% OFF',
      features: ['Social Media Campaign', 'Email Marketing', 'Content Creation', 'Analytics Dashboard'],
      validUntil: 'Limited Time',
      icon: '📊'
    }
  ];

  return (
    <>
      <style>{`
        .special-offers {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
          padding: 80px 20px;
          position: relative;
          overflow: hidden;
        }

        .special-offers::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="white" opacity="0.1"/></svg>') repeat;
          background-size: 50px 50px;
          animation: float 20s linear infinite;
        }

        @keyframes float {
          0% { transform: translateY(-100px) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(360deg); }
        }

        .offers-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .offers-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .offers-title {
          font-size: 3rem;
          color: #fff;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from { text-shadow: 2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(255,255,255,0.3); }
          to { text-shadow: 2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(255,255,255,0.5); }
        }

        .offers-subtitle {
          font-size: 1.3rem;
          color: #fbbf24;
          margin-bottom: 30px;
        }

        .offers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }

        .offer-card {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 30px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .offer-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          border-color: #3b82f6;
        }

        .offer-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6);
          color: white;
          padding: 8px 15px;
          border-radius: 25px;
          font-weight: bold;
          font-size: 0.9rem;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .offer-icon {
          font-size: 3rem;
          margin-bottom: 20px;
          display: block;
          animation: bounce 3s infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .offer-title {
          font-size: 1.5rem;
          color: #1e3c72;
          margin-bottom: 15px;
          font-weight: bold;
        }

        .price-container {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .original-price {
          font-size: 1.2rem;
          color: #6b7280;
          text-decoration: line-through;
        }

        .discount-price {
          font-size: 2rem;
          color: #3b82f6;
          font-weight: bold;
        }

        .features-list {
          list-style: none;
          padding: 0;
          margin: 20px 0;
        }

        .features-list li {
          padding: 8px 0;
          color: #374151;
          position: relative;
          padding-left: 25px;
        }

        .features-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #10b981;
          font-weight: bold;
        }

        .validity {
          background: rgba(59, 130, 246, 0.1);
          padding: 10px 15px;
          border-radius: 10px;
          color: #1e40af;
          font-size: 0.9rem;
          text-align: center;
          margin-top: 15px;
        }

        .cta-button {
          width: 100%;
          padding: 15px;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 20px;
        }

        .cta-button:hover {
          background: linear-gradient(45deg, #2563eb, #7c3aed);
          transform: scale(1.02);
        }

        .footer-note {
          text-align: center;
          color: #fbbf24;
          font-size: 1.1rem;
          margin-top: 40px;
          padding: 20px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-radius: 15px;
        }

        @media (max-width: 768px) {
          .offers-title {
            font-size: 2rem;
          }
          
          .offers-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .offer-card {
            padding: 20px;
          }
        }
      `}</style>

      <section id="special-offers" className="special-offers">
        <div className="offers-container">
          <div className="offers-header">
            <h2 className="offers-title">Special Offers</h2>
            <p className="offers-subtitle">Limited Time Deals - Grow Your Business Today!</p>
          </div>

          <div className="offers-grid">
            {offers.map((offer) => (
              <div key={offer.id} className="offer-card">
                <span className="offer-badge">{offer.discount}</span>
                <span className="offer-icon">{offer.icon}</span>
                <h3 className="offer-title">{offer.title}</h3>
                
                <div className="price-container">
                  <span className="original-price">{offer.originalPrice}</span>
                  <span className="discount-price">{offer.discountPrice}</span>
                </div>
                
                <ul className="features-list">
                  {offer.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                
                <div className="validity">
                  ⏰ {offer.validUntil}
                </div>
                
                <button className="cta-button">
                  Get This Deal →
                </button>
              </div>
            ))}
          </div>

          <div className="footer-note">
            💼 All packages include priority support and a 30-day money-back guarantee!
            <br />
            Contact us today to secure your special discount!
          </div>
        </div>
      </section>
    </>
  );
}

export default SpecialOffers;
