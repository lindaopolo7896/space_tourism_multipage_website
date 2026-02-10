import "./App.css";
import NavBar from "./components/NavBar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DestinationPage from "./pages/DestinationPage";

import TechnologyPage from "./pages/TechnologyPage";

import CrewPage from "./pages/CrewPage";

function App() {
  return (
    <div className="main">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/destination" element={<DestinationPage />} />

        <Route path="/crew" element={<CrewPage />} />

        <Route path="/technology" element={<TechnologyPage />} />
      </Routes>
    </div>
  );
}

export default App;
