import "./App.css";
import HeroSection from "./components/Hero";
import Navigation from "./components/Navigation";

const App = () => {
  return (
    <>
      <Navigation />

      <HeroSection />

      <section id="location" className="info-section">
        <h2>Location</h2>
        <p>Find our stores near you.</p>
      </section>

      <section id="about" className="info-section">
        <h2>About</h2>
        <p>
          We provide comfortable and stylish shoes designed for everyday use.
        </p>
      </section>

      <section id="contact" className="info-section">
        <h2>Contact</h2>
        <p>Email: support@example.com</p>
        <p>Phone: +91 98765 43210</p>
      </section>
    </>
  );
};

export default App;