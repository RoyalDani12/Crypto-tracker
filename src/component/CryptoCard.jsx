import React from 'react'
import '../style/card.css'
import { formatPrice } from '../utils/formatter'
import { formatMarketcap } from '../utils/formatter'

const CryptoCard = ({ crypto }) => {
  return (
    <div className='crypto-card'>
      <div className='crypto-header'>
        <div className='crypto-info'>
          <img src={crypto.image} alt={crypto.name} />
          <div>
            <h3>{crypto.name}</h3>
            <p className='symbole'>{crypto.symbol.toUpperCase()}</p>
            <span className='rank'>#{crypto.market_cap_rank}</span>
          </div>
        </div>
      </div>

      {/* Tailwind applied only to this section */}
      <div className='crypto-price p-5 mt-4 flex flex-col space-y-4 border-t border-slate-100'>
        <div>
          <p className='price font-extrabold text-3xl text-slate-900'>
            {formatPrice(crypto.current_price)}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <p className='text-slate-500 text-sm font-medium'>Price change (1h):</p>
          <span className={`text-sm font-bold px-3 py-1 rounded-full ${
            crypto.price_change_percentage_1h_in_currency >= 0 
            ? "bg-emerald-100 text-emerald-700" 
            : "bg-rose-100 text-rose-700"
          }`}>
            {crypto.price_change_percentage_1h_in_currency >= 0 ? '+' : ''}
            {formatPrice(crypto.price_change_percentage_1h_in_currency)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className='text-slate-500 text-sm font-medium'>Price change (24h):</p>
          <span className={`text-sm font-bold px-3 py-1 rounded-full ${
            crypto.price_change_percentage_24h >= 0 
            ? "bg-green-100 text-green-500" 
            : "bg-rose-100 text-rose-700"
          }`}>
            {crypto.price_change_percentage_24h >= 0 ? '+' : '-'}
            {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
          </span>
        </div>
      </div>
       <div className='crypto-stats'>
        <div className='stat m-5 flex justify-between' >
          <span className=' text-slate-500 text-sm font-medium '>Market cap : </span>
          <span className=' bg-green-100 p-2 rounded-3xl  text-green-500'>${formatMarketcap(crypto.market_cap)}</span>
        </div>
        <div className='m-5 flex justify-between'>
          <span className=' text-slate-500 text-sm font-medium '>Volume  : </span>
          <span className=' bg-green-100 p-2 rounded-3xl text-green-500'>${formatMarketcap(crypto.total_volume)}</span>
        </div>
      </div> 
    </div>
  )
}

export default CryptoCard