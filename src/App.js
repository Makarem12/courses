import Home from "./Components/Home";
import { Routes, Route} from "react-router-dom";
import Header from "./Components/Header";
import Register from "./Components/Register";
import Login from "./Components/Login";
import FAQ from "./Components/FAQ";
import Footer from "./Components/footer";
import Courses from "./Components/Courses";
import HomeCourse from "./Components/homeCourse";
import CourseSelector from "./Components/CourseSelector";
import ContactUs from "./Components/ContactUs";
import Pricing from "./Components/Pricing";
import Trainers from "./Components/Trainers";
import CourseDetails from "./Components/CourseDetails";
import DownloadPopup from "./Components/DownloadPopup";


function App() {
  return (
  <>
     <Header/>
     <Routes>
        <Route path="/" element={
          <>
          <Home /> 
          <HomeCourse />
          <Trainers />
          </>
          } />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courseselector" element={<CourseSelector />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        {/* <Route path="/download/:id" element={<DownloadPopup />} /> */}
      </Routes>
      <Footer/>
  </>
  );
}

export default App;
