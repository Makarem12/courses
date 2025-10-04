import React from 'react';
import './DownloadPopup.css'; // optional CSS

function DownloadPopup({ course, onClose }) {
  if (!course) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Download Curriculum for: {course.title}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert(`Downloading curriculum for ${course.title}`);
            onClose();
          }}
        >
          <label>
            Your Name*<br />
            <textarea
              rows="2"
              placeholder="Enter your full name"
              required
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
          </label>

          <label>
            Email*<br />
            <input
              type="email"
              placeholder="Enter your email"
              required
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
          </label>

          <label>
            Mobile Number*<br />
            <input
              type="tel"
              placeholder="Enter your mobile number"
              required
              style={{ width: '100%', marginBottom: '15px', padding: '8px' }}
            />
          </label>

          <button type="submit" className="submit-btn">Download</button>
        </form>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default DownloadPopup;
