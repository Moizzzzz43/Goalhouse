import React from "react";

export default function Jersey({ product, compact = false }) {
  return (
    <div className={`jersey-stage ${compact ? "compact" : ""} kit-${product.color}`}>
      <div className="jersey-glow" />
      <svg className="jersey-svg" viewBox="0 0 300 330" role="img" aria-label={`${product.club} jersey mockup`}>
        <defs>
          <linearGradient id={`fabric-${product.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,.26)" />
            <stop offset="48%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,.18)" />
          </linearGradient>
          <pattern id={`texture-${product.id}`} width="9" height="9" patternUnits="userSpaceOnUse">
            <path d="M0 0 L9 9 M9 0 L0 9" stroke="rgba(255,255,255,.075)" strokeWidth=".6"/>
          </pattern>
        </defs>
        <path className="shirt-shadow" d="M92 35 L119 18 Q150 40 181 18 L208 35 L276 78 L245 137 L217 120 L220 300 Q150 320 80 300 L83 120 L55 137 L24 78 Z"/>
        <path className="shirt-body" d="M92 35 L119 18 Q150 40 181 18 L208 35 L276 78 L245 137 L217 120 L220 300 Q150 320 80 300 L83 120 L55 137 L24 78 Z"/>
        <path className="shirt-texture" d="M92 35 L119 18 Q150 40 181 18 L208 35 L276 78 L245 137 L217 120 L220 300 Q150 320 80 300 L83 120 L55 137 L24 78 Z"/>
        <path className="shirt-collar" d="M119 19 Q150 48 181 19 L170 52 Q150 66 130 52 Z"/>
        <path className="shirt-seam" d="M83 120 L80 300 M217 120 L220 300"/>
        <path className="shirt-stripe" d="M104 55 L104 300 M196 55 L196 300" />
        <text x="150" y="144" textAnchor="middle" className="shirt-club">{product.club}</text>
        <text x="150" y="240" textAnchor="middle" className="shirt-number">{product.number}</text>
        <text x="150" y="258" textAnchor="middle" className="shirt-player">{product.player.toUpperCase()}</text>
        <path className="shirt-hem" d="M84 294 Q150 309 216 294"/>
        <path className="shirt-sleeve" d="M29 83 L56 133 M271 83 L244 133"/>
        <path d="M92 35 L119 18 Q150 40 181 18 L208 35 L276 78 L245 137 L217 120 L220 300 Q150 320 80 300 L83 120 L55 137 L24 78 Z" fill={`url(#fabric-${product.id})`}/>
      </svg>
      <span className="kit-season">{product.season}</span>
    </div>
  );
}
