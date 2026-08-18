const Navigation = () => {
  return (
    <nav className="container">
      <div className="logo">
        <a href="#home">
          <img src="/images/brand_logo.png" alt="Nike Logo" />
        </a>
      </div>

      <ul>
        <li>
          <a href="#home">Menu</a>
        </li>

        <li>
          <a href="#location">Location</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <a
        href="https://www.nike.com/in/"
        target="_blank"
        rel="noopener noreferrer"
        className="login-btn"
      >
        Login
      </a>
    </nav>
  );
};

export default Navigation;