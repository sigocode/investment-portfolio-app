import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar_temp";
import Home from "./pages/Home";
import Portfolio from "./pages/Portofolio";

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}
