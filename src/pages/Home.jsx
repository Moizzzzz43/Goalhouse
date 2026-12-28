import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck, Truck, RefreshCw, Zap } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Jersey from "../components/Jersey";

const filters = ["All shirts", "Premier League", "La Liga", "Bundesliga", "National Teams", "MLS", "Other"];

function LiveLeagues() {
  const [teams, setTeams] = useState([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    fetch("https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League")
      .then(response => { if (!response.ok) throw new Error("Could not reach the football feed."); return response.json(); })
      .then(data => { if (!active) return; setTeams((data.teams || []).filter(t => t.strTeamBadge).slice(0, 6)); setStatus("success"); })
      .catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, []);
  return <section className="league-strip">
    <div className="league-heading"><span className="eyebrow">THE WORLD OF FOOTBALL</span><span className="live-dot"/> <small>CLUB DIRECTORY · LIVE API</small></div>
    {status === "loading" && <p className="api-state">Loading club directory…</p>}
    {status === "error" && <p className="api-state">Club feed is taking a breather. The jersey collection is still ready to shop.</p>}
    {status === "success" && <div className="team-row">{teams.map(team => <div className="team-chip" key={team.idTeam}><img src={team.strTeamBadge} alt="" loading="lazy"/><span>{team.strTeam}</span></div>)}</div>}
    <p className="api-credit">Team badges and directory supplied by TheSportsDB.</p>
  </section>;
}

export default function Home() {
  const [filter, setFilter] = useState("All shirts");
  const [search, setSearch] = useState("");
  const shown = useMemo(() => products.filter(p => (filter === "All shirts" || p.category === filter) && `${p.name} ${p.player} ${p.club}`.toLowerCase().includes(search.toLowerCase())), [filter, search]);
  const featured = products[0];
  return <>
    <main>
      <section className="hero">
        <div className="hero-grain"/>
        <div className="hero-copy">
          <div className="hero-kicker"><span/> THE 2025/26 COLLECTION <span className="kicker-line"/></div>
          <h1>MORE THAN<br/><em>A</em> <span>SHIRT.</span><br/>IT'S A <i>FEELING.</i></h1>
          <p>From the terraces to the streets. Find the colours, names and numbers that mean everything.</p>
          <div className="hero-buttons"><a className="button button-lime" href="#shop">Shop the collection <ArrowUpRight size={17}/></a><a className="text-link" href="#story">Our story <ArrowRight size={16}/></a></div>
          <div className="hero-meta"><span><b>12</b> ICONIC DESIGNS</span><span><b>01</b> BIG LOVE FOR FOOTBALL</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-sticker">THE<br/>FAN<br/>CULTURE <span>✳</span></div>
          <div className="hero-shirt-wrap"><Jersey product={featured}/></div>
          <div className="hero-side-note">BUILT FOR<br/>THE 90 MINUTES<br/>AND THE 90 AFTER.</div>
          <div className="hero-index">GH—001 / 026</div>
        </div>
        <a href="#shop" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        <div className="hero-vertical">FOOTBALL IS A LANGUAGE. SPEAK IT LOUD.</div>
      </section>
      <div className="ticker"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>YOUR CLUB. YOUR COLOURS. YOUR STORY. <b>✳</b> WEAR THE GAME. <b>✳</b></span>)}</div></div>
      <LiveLeagues/>
      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div><span className="eyebrow">THE LINEUP / 001—012</span><h2>FIND YOUR <em>XI.</em></h2></div>
          <p>Big names. Legendary numbers.<br/>One place to rep your team.</p>
        </div>
        <div className="shop-toolbar">
          <div className="filter-list">{filters.map(item => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search player or club…" aria-label="Search player or club"/>
        </div>
        <div className="product-grid">{shown.map((product,i)=><ProductCard key={product.id} product={product} index={i}/>)}</div>
        {shown.length === 0 && <div className="empty-state">No shirts found. Try another player or club.</div>}
      </section>
      <section className="manifesto">
        <div className="manifesto-left"><span className="eyebrow">WHY GOALHOUSE?</span><h2>THE GAME<br/>DOESN'T STOP<br/><em>AT FULL TIME.</em></h2></div>
        <div className="manifesto-right"><p>It's the shirt you wore when your team won. The name on your back. The colours you carry everywhere. Goalhouse is built around that feeling.</p><div className="perks"><div><Truck/><b>DELIVERY</b><span>Pakistan-wide shipping</span></div><div><ShieldCheck/><b>FAN FIRST</b><span>Easy, secure checkout</span></div><div><RefreshCw/><b>NO STRESS</b><span>Simple order support</span></div></div></div>
        <div className="manifesto-watermark">GH.</div>
      </section>
    </main>
  </>;
}
