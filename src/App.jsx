import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login.jsx";
import Signup from "./signup.jsx";
import LandingPage from "./landingpage.jsx"
import ReadingTest from "./readingtest.jsx"
import ReadingResult from "./readingresult.jsx"
import './App.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/landingpage" element={<LandingPage />} />
        <Route path="/ReadingTest" element={<ReadingTest />} />
        <Route path="/readingresult" element={<ReadingResult />} />
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;
