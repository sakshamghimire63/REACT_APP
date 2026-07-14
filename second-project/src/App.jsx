import heroImage from './assets/image.png';

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo-area">
          <span className="logo-text">Juliann Mapletoft</span>
        </div>
        <nav className="nav-links">
          <a href="#" className="nav-link btn-work">Work</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Contact</a>
        </nav>
      </header>

      <main className="main-content">
        <div className="text-content">
          <h1 className="greeting">Hi there, I'm Juliann!</h1>
          <h2 className="passion">I love to <span className="highlight">design</span></h2>
          <p className="description">
            I'm a UI/UX designer based in New Jersey with a background in digital media technology. My focus is to create simple and clean designs that are functional and reliable with a splash of creativity. Check out my work, let's connect and bring ideas to life!
          </p>
        </div>
        <div className="image-content">
          <img
            src={heroImage}
            alt="Illustration placeholder"
            className="hero-image"
            style={{ borderRadius: '5%', width: '400px', height: '400px', objectFit: 'cover' }}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
