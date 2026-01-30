import React from 'react'
import { formatPrice, formatMarketcap } from '../utils/formatter'
import { Link } from 'react-router-dom'

const CryptoCard = ({ crypto, viewMode }) => {
  const isGrid = viewMode === "Grid";

  return (
    <Link to={`/coin/${crypto.id}`} className="block group decoration-0">
      <div className={`
        bg-white transition-all duration-500 ease-out border border-slate-100
        hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:-translate-y-2
        ${isGrid ? "rounded-[2.5rem] p-8 flex flex-col h-full" : "rounded-3xl p-5 flex flex-row items-center justify-between gap-6"}
      `}>
        {/* Identity Section */}
        <div className={`flex items-center gap-5 ${isGrid ? "mb-8" : "w-1/4"}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-100 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img src={crypto.image} alt={crypto.name} className={`relative ${isGrid ? "w-16 h-16" : "w-12 h-12"} rounded-2xl group-hover:scale-110 transition-transform duration-500`} />
          </div>
          <div className="overflow-hidden">
            <h3 className="font-black text-slate-900 truncate text-xl tracking-tighter leading-none">{crypto.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className='text-[10px] font-black text-blue-600 uppercase tracking-widest'>{crypto.symbol}</span>
              <span className='bg-slate-50 text-slate-400 text-[9px] px-2 py-0.5 rounded-lg font-bold'>#{crypto.market_cap_rank}</span>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className={`flex flex-col ${isGrid ? "mb-8" : "w-1/4 items-end"}`}>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Current Price</p>
          <p className={`font-black text-slate-900 tracking-tighter ${isGrid ? "text-3xl" : "text-xl"}`}>
            {formatPrice(crypto.current_price)}
          </p>
        </div>

        {/* Change Section */}
        <div className={`flex gap-3 ${isGrid ? "mb-8" : "w-1/4 justify-center"}`}>
          <div className={`flex items-center px-4 py-2 rounded-2xl font-black text-xs ${
            crypto.price_change_percentage_24h >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
          }`}>
            {crypto.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
          </div>
        </div>

        {/* Market Cap (Hidden on small list view) */}
        {!isGrid && (
          <div className="hidden lg:flex flex-col items-end w-1/4">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Market Cap</p>
            <p className="font-black text-slate-700 text-sm">${formatMarketcap(crypto.market_cap)}</p>
          </div>
        )}

        {isGrid && (
          <div className="mt-auto pt-6 border-t border-slate-50 flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Market Cap</span>
            <span className="text-sm font-black text-slate-900">${formatMarketcap(crypto.market_cap)}</span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default CryptoCard;