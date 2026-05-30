import React from "react";

import Navbar from "./assets/Navbar.jsx";
import Hero from "./assets/components/Hero.jsx";
import TopSelling from "./assets/components/topselling/TopSelling.jsx";
import Reviewpage from "./assets/components/Reviews/Reviewpage.jsx";
import Best from "./assets/components/Best.jsx";
import Footer from "./assets/Footer.jsx";

function App() {
  return (
    <div>

      {/* HOME */}
      <section id="home">
        <Navbar />
        <Hero />
      </section>

      {/* PLANTS */}
      <section id="plants">
        <TopSelling />
      </section>

      {/* MORE */}
      <section id="more">
        <Reviewpage />
        <Best />
      </section>

      {/* CONTACT */}
      <section id="contact">
        <Footer />
      </section>

    </div>
  );
}

export default App;