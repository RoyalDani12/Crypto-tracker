import React from 'react'
import { formatPrice, formatMarketcap } from '../utils/formatter'
import { Link } from 'react-router-dom'

const CryptoCard = ({ crypto, viewMode }) => {
  const isGrid = viewMode === "Grid";

  return (
    <Link to={`/coin/${crypto.id}`} className="block group">
      <div className={`
        relative bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
        border border-slate-200/60 overflow-hidden
        hover:border-blue-500/50 hover:shadow-[0_30px_70px_-15px_rgba(59,130,246,0.15)] hover:-translate-y-3
        ${isGrid ? "rounded-[3rem] p-8 flex flex-col h-full" : "rounded-4xl p-6 flex flex-row items-center justify-between gap-6"}
      `}>
        
        {/* Abstract Background Gradient - Only visible on hover */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

        {/* Identity Section */}
        <div className={`flex items-center gap-6 ${isGrid ? "mb-10" : "w-1/4"}`}>
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative p-1 bg-white rounded-2xl shadow-sm border border-slate-100">
                <img 
                src={crypto.image} 
                alt={crypto.name} 
                className={`${isGrid ? "w-16 h-16" : "w-12 h-12"} rounded-xl group-hover:rotate-10 transition-transform duration-500`} 
                />
            </div>
            {/* Rank Badge for Grid */}
            {isGrid && (
                <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-[8px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-lg">
                    {crypto.market_cap_rank}
                </span>
            )}
          </div>

          <div className="overflow-hidden">
            <h3 className="font-black text-slate-900 truncate text-2xl tracking-tight leading-none mb-2">
              {crypto.name}
            </h3>
            <span className='text-[10px] font-black text-blue-600 bg-blue-50/80 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-[0.2em] inline-block'>
                {crypto.symbol}
            </span>
          </div>
        </div>

        {/* Pricing Section */}
        <div className={`flex flex-col ${isGrid ? "mb-10" : "w-1/4 items-end"}`}>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
            <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.2em]">
                Live Price
            </p>
          </div>
          <p className={`font-black text-slate-900 tracking-tighter leading-none ${isGrid ? "text-4xl" : "text-2xl"}`}>
            {formatPrice(crypto.current_price)}
          </p>
        </div>

        {/* Change Section */}
        <div className={`flex ${isGrid ? "mb-10" : "w-1/4 justify-center"}`}>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-black text-sm transition-transform group-hover:scale-110 ${
            crypto.price_change_percentage_24h >= 0 
              ? "bg-emerald-500 text-white shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)]" 
              : "bg-rose-500 text-white shadow-[0_10px_20px_-5px_rgba(244,63,94,0.3)]"
          }`}>
            <span>{crypto.price_change_percentage_24h >= 0 ? "↑" : "↓"}</span>
            {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
          </div>
        </div>

        {/* Market Cap Detail */}
        {isGrid ? (
          <div className="mt-auto pt-8 border-t border-slate-100/80 flex justify-between items-end">
            <div>
                <span className="block text-[9px] font-black text-green-500 uppercase tracking-widest mb-1">Market Capital</span>
                <span className="text-base font-black text-slate-900 tracking-tight">${formatMarketcap(crypto.market_cap)}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
            </div>
          </div>
        ) : (
          <div className="hidden lg:flex flex-col items-end w-1/4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Market Cap</p>
            <p className="font-black text-slate-800 text-lg tracking-tight">${formatMarketcap(crypto.market_cap)}</p>
          </div>
        )}
      </div>
    </Link>
  )
}

export default CryptoCard;