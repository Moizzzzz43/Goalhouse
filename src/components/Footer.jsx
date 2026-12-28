import { Instagram, ArrowUpRight } from "lucide-react";
export default function Footer() {
  return <footer className="footer" id="story">
    <div className="footer-main">
      <div><a href="/" className="brand footer-brand">GOAL<span>HOUSE</span></a><p>For the love of the badge.<br/>For the love of the game.</p></div>
      <div className="footer-note"><span className="eyebrow">THE BEAUTIFUL GAME, EVERY DAY</span><h2>Wear your<br/><em>colours.</em></h2></div>
      <div className="footer-links"><a href="/#shop">Shop collection <ArrowUpRight size={15}/></a><a href="mailto:hello@goalhouse.example">Contact us <ArrowUpRight size={15}/></a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <Instagram size={15}/></a></div>
    </div>
    <div className="footer-bottom"><span>© 2026 GOALHOUSE. MADE FOR FANS.</span><span>INDEPENDENT FAN CONCEPT STORE · NOT AFFILIATED WITH CLUBS</span></div>
  </footer>;
}
