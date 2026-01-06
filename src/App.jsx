import { Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage.jsx";
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import About from "./components/AboutPage";
import Faqpage from './components/Faqpage';
import Contactpage from './components/Contactpage';
import Services from "./components/Services.jsx";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<HomePage />} />

        {/* About */}
        <Route path="/about" element={<About />} />
        <Route path="/about/admin" element={<About />} />

        <Route path="/faq" element={<Faqpage />} />
        <Route path="/faq/admin" element={<Faqpage />} />

        <Route path="/contact" element={<Contactpage />} />
        <Route path="/contact/admin" element={<Contactpage />} />

        <Route path="/services" element={<Services />} />
        <Route path="/services/admin" element={<Services />} />

      </Routes>
      <Footer />
    </>
  );
}

{/* <Route path="/" element={<HomeHero />} />
      <Route path="/admin" element={<HomeHero />} /> */}