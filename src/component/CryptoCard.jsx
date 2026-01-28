import React from 'react'
import '../style/card.css'
import { formatPrice } from '../utils/formatter'
import { formatMarketcap } from '../utils/formatter'

const CryptoCard = ({ crypto, viewMode }) => {
  const isGrid = viewMode === "Grid";

  return (
    <div className="group">
      <div className={`
        bg-white dark:bg-slate-900 transition-all duration-300 ease-in-out
        border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xl hover:-translate-y-1
        ${isGrid 
          ? "rounded-3xl p-6 flex flex-col h-full" 
          : "rounded-2xl p-4 flex flex-row items-center justify-between gap-6"
        }
      `}>
        {/* Header Section */}
        <div className={`crypto-header ${isGrid ? "mb-6" : "flex-shrink-0 w-48"}`}>
          <div className='crypto-info flex items-center gap-4'>
            <img 
              src={crypto.image} 
              alt={crypto.name} 
              className={`${isGrid ? "w-14 h-14" : "w-10 h-10"} rounded-full shadow-sm group-hover:scale-110 transition-transform`}
            />
            <div className="overflow-hidden text-left">
              <h3 className="font-black text-slate-800 dark:text-slate-100 truncate text-lg leading-tight">
                {crypto.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <p className='symbole text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter'>
                  {crypto.symbol.toUpperCase()}
                </p>
                <span className='rank bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] px-2 py-0.5 rounded-md font-bold'>
                  #{crypto.market_cap_rank}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Section */}
        <div className={`
          crypto-price border-slate-100 dark:border-slate-800
          ${isGrid ? "border-t pt-6 flex flex-col space-y-4" : "flex-1 flex flex-row items-center justify-between px-4"}
        `}>
          <div className={!isGrid ? "min-w-[120px]" : ""}>
            <p className={`price font-black text-slate-900 dark:text-white tracking-tight ${isGrid ? "text-3xl" : "text-xl"}`}>
              {formatPrice(crypto.current_price)}
            </p>
          </div>

          <div className={`flex ${isGrid ? "flex-col space-y-3" : "flex-row gap-4"}`}>
            <div className="flex items-center justify-between gap-3">
              {isGrid && <p className='text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest'>1h Change</p>}
              <span className={`text-xs font-black px-3 py-1.5 rounded-xl ${
                crypto.price_change_percentage_1h_in_currency >= 0 
                ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400" 
                : "bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400"
              }`}>
                {crypto.price_change_percentage_1h_in_currency >= 0 ? '▲' : '▼'}
                {formatPrice(Math.abs(crypto.price_change_percentage_1h_in_currency))}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              {isGrid && <p className='text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest'>24h Change</p>}
              <span className={`text-xs font-black px-3 py-1.5 rounded-xl ${
                crypto.price_change_percentage_24h >= 0 
                ? "bg-green-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400" 
                : "bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400"
              }`}>
                {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                {crypto.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className={`
          crypto-stats 
          ${isGrid ? "mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3" : "hidden lg:flex flex-row items-center gap-8 border-l border-slate-100 dark:border-slate-800 pl-8"}
        `}>
          <div className='stat flex items-center justify-between gap-4'>
            <span className='text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest'>Market Cap</span>
            <span className='text-slate-700 dark:text-slate-300 font-extrabold text-sm'>${formatMarketcap(crypto.market_cap)}</span>
          </div>
          <div className='flex items-center justify-between gap-4'>
            <span className='text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest'>Volume</span>
            <span className='text-slate-700 dark:text-slate-300 font-extrabold text-sm'>${formatMarketcap(crypto.total_volume)}</span>
          </div>
        </div> 
      </div>
    </div>
  )
}

export default CryptoCard