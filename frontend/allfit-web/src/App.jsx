import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Aanbod from "./pages/Aanbod";
import Locaties from "./pages/Locaties";
import Community from "./pages/Community";
import LidWorden from "./pages/LidWorden";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import { useState } from "react";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aanbod" element={<Aanbod />} />
        <Route path="/locaties" element={<Locaties />} />
        <Route path="/community" element={<Community />} />
        <Route path="/lid-worden" element={<LidWorden />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={<Login setLoggedInUser={setLoggedInUser} />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard loggedInUser={loggedInUser} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;