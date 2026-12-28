import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useShop } from "../store/ShopContext";
import Jersey from "./Jersey";

export default function ProductCard({ product, index = 0 }) {
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const { addToCart } = useShop();
  const add = () => { addToCart(product, size); setAdded(true); window.setTimeout(() => setAdded(false), 1400); };
  return <article className="product-card" style={{ animationDelay: `${index * 65}ms` }}>
    <div className="product-art">
      <span className="product-tag">{product.tag}</span>
      <Jersey product={product}/>
      <button className="quick-add" onClick={add} aria-label={`Add ${product.name} to bag`}><Plus size={18}/></button>
    </div>
    <div className="product-info">
      <div className="product-topline"><span>{product.club}</span><span>{product.season.split("•")[0].trim()}</span></div>
      <h3>{product.name}</h3>
      <p className="player-line">{product.player} <b>#{product.number}</b></p>
      <div className="product-bottom">
        <strong>Rs. {product.price.toLocaleString("en-PK")}</strong>
        <div className="card-controls">
          <select value={size} onChange={e => setSize(e.target.value)} aria-label="Choose size">
            {["S","M","L","XL","XXL"].map(s => <option key={s}>{s}</option>)}
          </select>
          <button onClick={add} className={added ? "add-btn added" : "add-btn"}>{added ? "Added ✓" : "Add"} <ArrowUpRight size={15}/></button>
        </div>
      </div>
    </div>
  </article>;
}
