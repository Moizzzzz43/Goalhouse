import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useShop } from "../store/ShopContext";
import Jersey from "../components/Jersey";

export default function Cart() {
  const { cart, subtotal, removeFromCart, updateQty } = useShop();
  const navigate = useNavigate();
  const shipping = subtotal > 0 ? (subtotal >= 8000 ? 0 : 250) : 0;
  return <main className="inner-page">
    <div className="page-top"><Link to="/"><ArrowLeft size={16}/> CONTINUE SHOPPING</Link><span>YOUR BAG / {cart.length.toString().padStart(2,"0")}</span></div>
    <div className="cart-heading"><span className="eyebrow">GOOD TASTE. GREAT SHIRTS.</span><h1>YOUR <em>BAG.</em></h1></div>
    {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={42}/><h2>It's a little empty in here.</h2><p>Your next favourite shirt is waiting.</p><Link to="/#shop" className="button button-lime">Explore jerseys <ArrowRight size={16}/></Link></div> :
      <div className="cart-layout">
        <div className="cart-items">{cart.map(item=><article className="cart-item" key={`${item.id}-${item.size}`}>
          <div className="cart-thumb"><Jersey product={item} compact/></div>
          <div className="cart-item-info"><span className="eyebrow">{item.club}</span><h3>{item.name}</h3><p>{item.player} · #{item.number}</p><span className="size-pill">SIZE {item.size}</span></div>
          <div className="cart-item-actions"><strong>Rs. {(item.price * item.qty).toLocaleString("en-PK")}</strong><div className="qty-control"><button onClick={()=>updateQty(item.id,item.size,item.qty-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>updateQty(item.id,item.size,item.qty+1)} aria-label="Increase quantity"><Plus size={13}/></button></div><button className="remove-btn" onClick={()=>removeFromCart(item.id,item.size)}><Trash2 size={14}/> Remove</button></div>
        </article>)}</div>
        <aside className="summary-card"><span className="eyebrow">ORDER SUMMARY</span><h2>THE TOTAL.</h2><div className="summary-line"><span>Subtotal</span><b>Rs. {subtotal.toLocaleString("en-PK")}</b></div><div className="summary-line"><span>Shipping</span><b>{shipping === 0 ? "FREE" : `Rs. ${shipping}`}</b></div><p className="shipping-note">{subtotal >= 8000 ? "You've unlocked free delivery." : `Add Rs. ${Math.max(0,8000-subtotal).toLocaleString("en-PK")} for free delivery.`}</p><div className="summary-total"><span>Total</span><strong>Rs. {(subtotal+shipping).toLocaleString("en-PK")}</strong></div><button className="button button-lime checkout-button" onClick={()=>navigate("/checkout")}>Go to checkout <ArrowRight size={17}/></button><small>Secure demo checkout · No real payment is taken</small></aside>
      </div>}
  </main>;
}
