import "./App.css";import ProductSection from "./ProductSection";
import Admin from "./Admin";

function App() {
  if (window.location.pathname === "/admin") {
    return <Admin />;
  }

  return (
    <div className="website">

      <div className="topbar">
        PREMIUM MENSWEAR • WHOLESALE COLLECTION
      </div>

      <header className="header">
        <div className="logo">
          BLACK<span>THROWN</span>
          <small>M E N S W E A R — W H O L E S A L E</small>
        </div>

        <nav>
          <a href="#home">HOME</a>
          <a href="#collection">ROYAL COLLECTION</a>
          <a href="#shirts">SHIRTS</a>
          <a href="#tshirts">T-SHIRTS</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">THE ART OF PREMIUM MENSWEAR</p>

          <h1>
           SHIRTS THAT
           <br />
           <span>DEFINE STYLE.</span>
          </h1>

          <p className="hero-text">
            Redefining everyday fashion with timeless style,
            premium designs and uncompromising quality.
          </p>

          <a href="#collection" className="gold-button">
            EXPLORE COLLECTION
          </a>

          <div className="hero-number">01 / 02</div>
        </div>
      </section>
       
      <section className="intro">
        <p className="eyebrow">WELCOME TO BLACKTHROWN</p>
        <h2>THE ROYAL STANDARD OF MENSWEAR. <span>PRESTIGE.</span></h2>
        <p>
          Discover premium men's shirts crafted for
          modern style, timeless elegance and confidence.
      
        </p>
      </section>

      <section className="collections" id="collection">

        <div className="section-heading">
          <p className="eyebrow">BLACKTHROWN SIGNATURE EDITION</p>
          <h2>THE ROYAL SHIRT COLLECTION</h2>
        </div>

        <div className="collection-grid">

          <div className="collection-card" id="shirts">
            <div className="card-image shirt-image"></div>
            <div className="card-info">
              <p>01 — ROYAL COLLECTION</p>
              <h3>MEN'S SHIRTS</h3>
              <a href="#contact">DISCOVER MORE ↗</a>
            </div>
          </div>

          <div className="collection-card" id="tshirts">
            <div className="card-image tshirt-image"></div>
            <div className="card-info">
              <p>02 — EVERYDAY LUXURY</p>
              <h3>MEN'S T-SHIRTS</h3>
              <a href="#contact">DISCOVER MORE ↗</a>
            </div>
          </div>

        </div>
      </section>
<ProductSection
  category="MEN'S SHIRTS"
  id="shirts-products"
/>

<ProductSection
  category="MEN'S T-SHIRTS"
  id="tshirts-products"
/>
      <section className="wholesale">
  <p className="eyebrow">EXCLUSIVE WHOLESALE COLLECTION</p>

  <h2>
    THE ROYAL.<br />
    <span>SHIRT EXPERIENCE.</span>
  </h2>

  <p>
    Explore wholesale fashion with BLACKTHROWN.
    Quality, style and value — together.
  </p>

  <a
    href="https://wa.me/919373267726?text=Hello%20BLACKTHROWN,%20I%20am%20interested%20in%20your%20wholesale%20collection."
    target="_blank"
    rel="noopener noreferrer"
    className="gold-button"
  >
    ENQUIRE ON WHATSAPP
  </a>
</section>
      <footer id="contact">
  <h2>BLACK<span>THROWN</span></h2>

  <p>PREMIUM MEN'S SHIRTS & T-SHIRTS • WHOLESALE</p>

  <div className="footer-line"></div>

  <p>CONTACT US FOR WHOLESALE ENQUIRIES</p>

  <a
    href="https://wa.me/919373267726"
    target="_blank"
    rel="noopener noreferrer"
    className="gold-button"
  >
    CHAT ON WHATSAPP
  </a>

  <p className="footer-copy">
    © 2026 BLACKTHROWN. ALL RIGHTS RESERVED.
  </p>
</footer>

    </div>
  );
}

export default App;