import React, { useEffect, useState } from 'react';
import './Trainers.css';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [userRatings, setUserRatings] = useState({});

  useEffect(() => {
    fetch('http://localhost:3000/trainers')
      .then((res) => res.json())
      .then((data) => setTrainers(data))
      .catch((err) => console.error('Error fetching trainers:', err));
  }, []);

  const handleStarClick = (trainerId, rating) => {
    setUserRatings((prev) => ({
      ...prev,
      [trainerId]: rating,
    }));

    // OPTIONAL: send POST request to backend here
    // fetch('/reviews', {...})
  };

  const renderStars = (rating, trainerId) => {
    const stars = [];
    const filled = Math.round(userRatings[trainerId] || rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`star ${i <= filled ? '' : 'empty'}`}
          style={{ cursor: 'pointer' }}
          onClick={() => handleStarClick(trainerId, i)}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <>
      <div className="header" style={{ textAlign: 'center' }}>
        <h2>
          <span style={{ color: '#003F7D' }}>Meet Our Professional </span>
          <br />
          <span style={{ color: 'orange' }}>Mentors & Trainers</span>
        </h2>
      </div>

      <div className="trainers-row">
        {trainers.map((trainer) => (
          <div className="trainer-profile-card" key={trainer.id}>
            <div className="trainer-top">
              <img className="trainer-image" src={trainer.img_url} alt={trainer.name} />

              <div className="trainer-info">
                <div className="trainer-header">
                  <h1 className="trainer-name">{trainer.name}</h1>
                  <h2 className="trainer-specialty">{trainer.position}</h2>
                </div>

                <div className="trainer-rating">
                  <div className="stars">{renderStars(trainer.average_rating, trainer.id)}</div>
                  <span className="review-count">{trainer.total_comments} Reviews</span>
                </div>

                <div className="trainer-stats">
                  <span className="stat">27 Modules</span>
                  <span className="stat-icon">💬</span>
                  <span className="stat">169 Students</span>
                </div>
              </div>
            </div>

            <div className="trainer-bio">{trainer.description}</div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Trainers;
