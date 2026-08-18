const HeroSection = () => {
  return (
    <main id="home" className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>

        <p>
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          SHOES. YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH
          OUR SHOES.
        </p>

        <div className="hero-btn">
          <a
            href="https://www.nike.com/in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Shop Now
          </a>

          <a
            href="https://www.nike.com/in/w/"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            Category
          </a>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icons">
            <a
              href="https://www.amazon.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/images/amazon.png" alt="Amazon" />
            </a>

            <a
              href="https://www.flipkart.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/images/flipkart.png" alt="Flipkart" />
            </a>
          </div>
        </div>
      </div>

      <div className="shoe-image">
        <img src="/images/shoe_image.png" alt="Nike Shoe" />
      </div>
    </main>
  );
};

export default HeroSection;