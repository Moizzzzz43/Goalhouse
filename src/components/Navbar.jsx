import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X, Trophy } from "lucide-react";
import { useShop } from "../store/ShopContext";
import { useState } from "react";

export default function Navbar() {
  const { count } = useShop();
  const [open, setOpen] = useState(false);
  return <header className="navbar">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Trophy size={19}/></span>GOAL<span>HOUSE</span></Link>
    <nav className={open ? "nav-links open" : "nav-links"}>
      <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
      <a href="/#shop" onClick={() => setOpen(false)}>Shop jerseys</a>
      <a href="/#story" onClick={() => setOpen(false)}>Our story</a>
    </nav>
    <div className="nav-actions">
      <Link to="/cart" className="cart-link"><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
