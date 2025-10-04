import "./Home.css";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";
import pic4 from '../assets/pic4.png';


function Home() {
  return (
    <>
      <div className="home-container">
        <div className="text-content">
          <h1>
            Skill your way up <br />
            to success <br />
            with us
          </h1>
          <p style={{fontSize:'20px'}} className="subtext">
            Get the skills you need for <br />
            the future of work.
          </p>

          <div className="search-section">
            <input type="text" placeholder="Search courses..." />
            <button>Search</button>
          </div>
        </div>

        <div className="image-overlay-container">
  <img src={pic2} alt="Background" className="bottom-image" />
<img src={pic3} alt="Overlay" className="top-image" />
<img src={pic4} alt="Bottom Left Overlay" className="bottom-left-image" />

</div>

      </div>

      <div>
        <h1 className="ai-platform-section">
          World’s<br />
          First AI Based <br />
          <span style={{ color: "orange" }}>Online Learning<br />Platform</span>{' '}
        </h1>
      </div>
    </>
  );
}

export default Home;
