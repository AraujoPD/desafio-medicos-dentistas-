import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Voluntario from "./pages/Voluntario/Voluntario";
import "./globalStyle.scss";
function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voluntario" element={<Voluntario />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
