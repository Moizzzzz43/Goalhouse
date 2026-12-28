import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, LockKeyhole, CheckCircle2 } from "lucide-react";
import { useShop } from "../store/ShopContext";
import Jersey from "../components/Jersey";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useShop();
  const [method, setMethod] = useState("cod");
  const [form, setForm] = useState({name:"",email:"",phone:"",address:"",city:"Islamabad"});
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState("");
  const navigate = useNavigate();
  const shipping = subtotal >= 8000 ? 0 : 250;
  const total = subtotal + shipping;
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => {
    e.preventDefault();
    const next = {};
    ["name","email","phone","address","city"].forEach(k => { if (!form[k].trim()) next[k] = "This field is required."; });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.phone && form.phone.replace(/\D/g,"").length < 10) next.phone = "Enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const ref = `GH${Math.floor(100000 + Math.random()*900000)}`;
    setOrder(ref);
    clearCart();
  };
  if (order) return <main className="inner-page success-page"><div className="success-mark"><CheckCircle2 size={42}/></div><span className="eyebrow">ORDER RECEIVED</span><h1>YOU'RE IN<br/><em>THE GAME.</em></h1><p>Thanks, {form.name.split(" ")[0]}. Your demo order has been placed successfully.</p><div className="order-reference"><span>ORDER REFERENCE</span><b>{order}</b></div><p className="demo-note">This is an academic demo. No payment was processed and no real order was sent to a store.</p><Link to="/" className="button button-lime">Back to Goalhouse <ArrowRight size={16}/></Link></main>;
  if (!cart.length) return <main className="inner-page empty-cart"><h2>Your bag is empty.</h2><Link to="/#shop" className="button button-lime">Shop jerseys</Link></main>;
  return <main className="inner-page checkout-page">
    <div className="page-top"><Link to="/cart"><ArrowLeft size={16}/> BACK TO BAG</Link><span><LockKeyhole size={13}/> SECURE DEMO CHECKOUT</span></div>
    <div className="cart-heading"><span className="eyebrow">ONE LAST STEP</span><h1>CHECK <em>OUT.</em></h1></div>
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={submit} noValidate>
        <section className="form-section"><div className="form-title"><span>01</span><div><h2>Where should we send it?</h2><p>Delivery details</p></div></div>
          <div className="form-grid">
            <label className="full">Full name<input name="name" value={form.name} onChange={update} placeholder="Your full name"/>{errors.name && <small className="field-error">{errors.name}</small>}</label>
            <label>Email address<input name="email" value={form.email} onChange={update} placeholder="you@example.com"/>{errors.email && <small className="field-error">{errors.email}</small>}</label>
            <label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+92 300 1234567"/>{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
            <label className="full">Delivery address<textarea name="address" value={form.address} onChange={update} placeholder="House, street, area…" rows="3"/>{errors.address && <small className="field-error">{errors.address}</small>}</label>
            <label className="full">City<select name="city" value={form.city} onChange={update}>{["Islamabad","Rawalpindi","Lahore","Karachi","Peshawar","Quetta","Multan","Faisalabad","Other"].map(c=><option key={c}>{c}</option>)}</select></label>
          </div>
        </section>
        <section className="form-section"><div className="form-title"><span>02</span><div><h2>How would you like to pay?</h2><p>Choose a demo payment method</p></div></div>
          <div className="payment-options">
            <label className={method==="cod"?"payment-option selected":"payment-option"}><input type="radio" name="payment" value="cod" checked={method==="cod"} onChange={()=>setMethod("cod")}/><span className="radio-dot"/><span><b>Cash on delivery</b><small>Pay when your shirt arrives</small></span><strong>COD</strong></label>
            <label className={method==="card"?"payment-option selected":"payment-option"}><input type="radio" name="payment" value="card" checked={method==="card"} onChange={()=>setMethod("card")}/><span className="radio-dot"/><span><b>Debit / credit card</b><small>Demo selection only — no card details needed</small></span><strong>VISA</strong></label>
            <label className={method==="wallet"?"payment-option selected":"payment-option"}><input type="radio" name="payment" value="wallet" checked={method==="wallet"} onChange={()=>setMethod("wallet")}/><span className="radio-dot"/><span><b>Mobile wallet</b><small>JazzCash / Easypaisa (demo)</small></span><strong>WALLET</strong></label>
          </div>
          <p className="payment-disclaimer">Academic prototype: payment choices are simulated. Connect a verified payment gateway and backend before accepting real payments.</p>
        </section>
        <button type="submit" className="button button-lime place-order">Place demo order · Rs. {total.toLocaleString("en-PK")} <ArrowRight size={17}/></button>
      </form>
      <aside className="summary-card checkout-summary"><span className="eyebrow">YOUR LINEUP</span><h2>IN THE BAG.</h2>{cart.map(item=><div className="mini-order" key={`${item.id}-${item.size}`}><div className="mini-jersey"><Jersey product={item} compact/></div><div><b>{item.name}</b><small>{item.player} · #{item.number} / {item.size} × {item.qty}</small></div><strong>Rs. {(item.price*item.qty).toLocaleString("en-PK")}</strong></div>)}<div className="summary-line"><span>Subtotal</span><b>Rs. {subtotal.toLocaleString("en-PK")}</b></div><div className="summary-line"><span>Shipping</span><b>{shipping ? `Rs. ${shipping}` : "FREE"}</b></div><div className="summary-total"><span>Total</span><strong>Rs. {total.toLocaleString("en-PK")}</strong></div></aside>
    </div>
  </main>;
}
