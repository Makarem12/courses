import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Courses.css';
import { useNavigate } from 'react-router-dom';
import DownloadPopup from './DownloadPopup'; // Make sure this file exists

function Courses() {
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await axios.get('http://localhost:3000/courses', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
        if (error.response && error.response.status === 401) {
          console.log('Unauthorized: Please login again');
        }
      }
    };

    fetchCourses();
  }, []);

  const handleEnroll = async (courseId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to enroll.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:3000/subscribe',
        { courseId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message);
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || 'Subscription failed');
      } else {
        alert('Subscription failed');
      }
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="courses-container">
        <h1>
          <span style={{ color: '#2e4878' }}>Courses</span>{' '}
          <span style={{ color: 'orange' }}>List</span>
        </h1>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          marginBottom: '20px',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ position: 'relative', width: '220px' }}>
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '10px',
              transform: 'translateY(-50%)',
              color: '#aaa',
              fontSize: '16px',
            }}
          >
            🔍
          </span>
          <input
            type="text"
            placeholder="Search The Course Here"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '8px 12px 8px 32px',
              borderRadius: '20px',
              border: '1px solid #ccc',
              fontSize: '14px',
              width: '100%',
            }}
          />
        </div>

        <div
          className="filter-options"
          style={{
            display: 'flex',
            gap: '15px',
            justifyContent: 'center',
            flexGrow: 1,
          }}
        >
          <a href="#" className="filter-btn">All</a>
          <a href="#" className="filter-btn">Opened</a>
          <a href="#" className="filter-btn">Coming Soon</a>
          <a href="#" className="filter-btn">Archived</a>
        </div>

        <div style={{ marginLeft: '20px' }}>
          <label htmlFor="sortSelect" style={{ marginRight: '10px', fontWeight: 'bold' }}>
            Sort by
          </label>
          <select id="sortSelect" className="sort-select">
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {filteredCourses.map((course) => (
          <div key={course.id} className="card">
            <img
              src={course.img_url}
              className="card-img-top"
              alt={course.title}
            />
            <div className="card-inner">
              <h5 className="card-title">{course.title}</h5>
              <p className="card-text">{course.text}</p>
              <div className="button-group">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  Live Demo
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => handleEnroll(course.id)}
                >
                  Enroll Now
                </button>
              </div>
              <button
                className="download"
                onClick={() => setSelectedCourse(course)}
              >
                Download Curriculum
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Download Popup Component (appears only if selectedCourse exists) */}
      {selectedCourse && (
        <DownloadPopup
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </>
  );
}

export default Courses;
