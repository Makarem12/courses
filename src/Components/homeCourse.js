import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Courses.css'; 
import achievpic from '../assets/achievpic.png'; 
import achievpic2 from '../assets/achievpic2.png'; // Background decoration image

function HomeCourse() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');  // get token from localStorage

        const response = await axios.get('http://localhost:3000/courses', {
          headers: {
            Authorization: `Bearer ${token}`,   // send token in header
          },
        });

        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
        if (error.response && error.response.status === 401) {
          console.log('Unauthorized: Please login again');
          // Optionally handle redirect or message here
        }
      }
    };

    fetchCourses();
  }, []);

  return (
    <>
      <div>
        <h1 style={{ textAlign: 'center', marginTop: '30px' }}>
          <span style={{ color: '#2e4878' }}>Popular</span>{' '}
          <span style={{ color: 'orange' }}>Courses</span>
        </h1>

        <div className="courses-grid">
          {courses.map((course) => (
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
                  <button className="btn btn-primary">Live Demo</button>
                  <button className="btn btn-primary">Enroll Now</button>
                </div>
                <button className="download">Download Curriculum</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button
            style={{
              backgroundColor: '#2e4878',
              color: 'white',
              borderRadius: '10px',
              padding: '12px 24px',
              fontSize: '18px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            View All Courses
          </button>
        </div>
      </div>

      {/* Our Achievements section */}
      <div
        style={{
          backgroundColor: '#eeeeee',
          position: 'relative',
          padding: '60px 40px',
        }}
        className="achievements"
      >
        <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ color: '#2e4878' }}>Our</span>{' '}
          <span style={{ color: 'orange' }}>Achievements</span>
        </h1>

        <div
          className="achievements-row"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '60px',
          }}
        >
          {/* Image on the left */}
          <div className="achievement-img">
            <img
              src={achievpic}
              alt="Achievement"
              style={{ width: '400px', height: 'auto' }}
            />
          </div>

          {/* Right section: cards in column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {/* Top row: two cards side-by-side */}
            <div style={{ display: 'flex', gap: '40px' }}>
              {/* First card */}
              <div
                style={{
                  backgroundColor: '#f9f9f9',
                  borderRadius: '12px',
                  padding: '40px 49px',
                  textAlign: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  minWidth: '170px',
                }}
              >
                <h1 style={{ fontSize: '48px', color: 'orange', margin: 0 }}>100</h1>
                <a
                  href="#"
                  style={{
                    marginTop: '10px',
                    display: 'block',
                    fontWeight: 'bold',
                    color: '#333',
                    textDecoration: 'none',
                  }}
                >
                  Trained Students
                </a>
              </div>

              {/* Second card */}
              <div
                style={{
                  backgroundColor: '#f9f9f9',
                  borderRadius: '12px',
                  padding: '40px 49px',
                  textAlign: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  minWidth: '170px',
                }}
              >
                <h1 style={{ fontSize: '48px', color: 'orange', margin: 0 }}>50</h1>
                <a
                  href="#"
                  style={{
                    marginTop: '10px',
                    display: 'block',
                    fontWeight: 'bold',
                    color: '#333',
                    textDecoration: 'none',
                  }}
                >
                  Courses Available
                </a>
              </div>
            </div>

            {/* Bottom card: 70% secured jobs */}
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '12px',
                padding: '30px 40px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                minWidth: '460px',
                gap: '20px',
                justifyContent: 'flex-start',
              }}
            >
              <h1 style={{ fontSize: '64px', color: '#2e4878', margin: 0 }}>70%</h1>
              <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#333' }}>
                70% Students Secured<br />Jobs in Level 1 Companies
              </div>
            </div>
          </div>
        </div>

        {/* Bottom right background image */}
        <img
          src={achievpic2}
          alt="Background Decoration"
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '200px',
            height: 'auto',
            opacity: 0.2,
            pointerEvents: 'none',
            userSelect: 'none',
            marginBottom: '20px',
          }}
        />
      </div>
    </>
  );
}

export default HomeCourse;
