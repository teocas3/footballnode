import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>⚽ Football Portal</h3>
            <p>Il tuo negozio ufficiale per tutto ciò che riguarda il calcio. Maglie, scarpe, accessori e molto altro.</p>
          </div>
          
          <div className="footer-section">
            <h3>Categorie</h3>
            <a href="/products?category=maglie">Maglie</a>
            <a href="/products?category=scarpe">Scarpe</a>
            <a href="/products?category=accessori">Accessori</a>
          </div>
          
          <div className="footer-section">
            <h3>Squadre</h3>
            <a href="/products?team=AC Milan">AC Milan</a>
            <a href="/products?team=Juventus">Juventus</a>
            <a href="/products?team=Inter Milano">Inter Milano</a>
          </div>
          
          <div className="footer-section">
            <h3>Supporto</h3>
            <a href="#help">Centro Assistenza</a>
            <a href="#shipping">Spedizioni</a>
            <a href="#returns">Resi</a>
            <a href="#contact">Contatti</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Football Portal. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
