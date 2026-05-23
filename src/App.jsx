import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import SignIn from "./SignIn";
import Signup from "./signup";
import AdminDashboard from "./admindashboard";
import CaptainDashboard from "./captaindashboard";
import PlayerDashboard from "./playerdashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/captaindashboard" element={<CaptainDashboard />} />
        <Route path="/playerdashboard" element={<PlayerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
