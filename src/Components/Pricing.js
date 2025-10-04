import React, { useEffect, useState } from 'react';
import './Pricing.css';

const Pricing = () => {
  const [pricingData, setPricingData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/pricing')
      .then((res) => res.json())
      .then((data) => setPricingData(data))
      .catch((err) => console.error('Error fetching pricing data:', err));
  }, []);

  return (
     <>
           <h1 style={{textAlign:'center'}} className="pricing-header"><span style={{color:'black'}}>Our</span> <span style={{color:'#FF8B36'}}>Pricing</span></h1>

    <div className="pricing-container">
      {pricingData.map((item) => (
        <div key={item.id} className="pricing-item">
          {/* Styled program name above the card */}
          <div
            style={{
              color: '#FF8B36',
              alignContent: 'center',
              backgroundColor: 'white',
            }}
            className="program-name-top"
          >
            {item.program_name}
          </div>

          <div className="pricing-card small-card">
            <div className="price-section">
              <span className="price">
                ₹ {item.price.toLocaleString()} <span style={{ fontSize: '17px' }}>+ Tax</span>
              </span>
              <p>(Exclusive of GST &Taxes)</p>
            </div>

            <div className="card-footer">
              <span>{item.target_audience}</span>
              <span>{item.description}</span>
            </div>

            <button className="choose-plan-btn">Choose Plan</button>
          </div>
        </div>
      ))}
    </div>
  </>
  );
};

export default Pricing;
