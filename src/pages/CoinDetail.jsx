import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchCoinData, fetchChartData } from '../api/CoinGecko'
import { formatMarketcap, formatPrice } from '../utils/formatter'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"
import Footer from '../component/Footer'

const CoinDetail = () => {
  const [coinData, setCoinData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [chartData, setChartData] = useState([])
  const navigate = useNavigate()
  const { id } = useParams()

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [details, history] = await Promise.all([
        fetchCoinData(id),
        fetchChartData(id)
      ])

      setCoinData(details)

      const formatted = history.prices.map((price) => ({
        time: new Date(price[0]).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        price: price[1],
      }))
      setChartData(formatted)
      
    } catch (error) {
      console.error("Failed to fetch data", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [id])

  if (isLoading) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-white'>
        <div className='relative h-16 w-16'>
          <div className='absolute inset-0 rounded-full border-4 border-blue-50'></div>
          <div className='absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin'></div>
        </div>
        <p className="mt-6 text-slate-400 font-black animate-pulse tracking-[0.4em] uppercase text-[10px]">
          Securing Market Feed
        </p>
      </div>
    )
  }

  if (!coinData) return null

  return (
    <div className='min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100'>
      <header className='bg-white/80 backdrop-blur-2xl sticky top-0 z-50 border-b border-slate-100'>
        <div className='max-w-7xl mx-auto px-6 py-6 flex justify-between items-center'>
          <div className='flex items-center gap-3 cursor-pointer' onClick={() => navigate("/")}>
            <div className='w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-blue-500/20'>✈️</div>
            <h1 className="text-2xl font-black tracking-tighter">CryptoTracker</h1>
          </div>
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-2 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-all"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Market
          </button>
        </div>
      </header>

      <main className='max-w-6xl mx-auto px-6 py-12'>
        {/* Header Section */}
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12'>
          <div className='flex items-center gap-8'>
            <img src={coinData.image?.large} alt={coinData.name} className="w-20 h-20 drop-shadow-xl" />
            <div>
              <div className='flex items-center gap-3 mb-2'>
                <span className='bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded font-bold'>Rank #{coinData.market_cap_rank}</span>
                <span className='text-slate-400 font-bold text-sm uppercase'>{coinData.symbol}</span>
              </div>
              <h1 className="text-5xl font-black tracking-tight">{coinData.name}</h1>
            </div>
          </div>
          <div className='text-right'>
            <p className='text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1'>Current Price</p>
            <h2 className='text-5xl font-black tracking-tighter'>{formatPrice(coinData.market_data?.current_price?.usd)}</h2>
          </div>
        </div>

        {/* Chart Card */}
        <div className='bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 mb-8'>
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-black uppercase text-[10px] tracking-[0.4em] text-slate-400">Market Performance (7D)</h3>
          </div>
          
          <div className='h-[400px] w-full'>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} minTickGap={30} />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [formatPrice(value), "Price"]}
                />
                <Area type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Grid */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
          {[
            { label: 'Market Cap', value: `$${formatMarketcap(coinData.market_data.market_cap.usd)}` },
            { label: 'Volume (24h)', value: `$${formatMarketcap(coinData.market_data.total_volume.usd)}` },
            { label: 'Circulating Supply', value: coinData.market_data.circulating_supply?.toLocaleString() },
            { label: 'Total Supply', value: coinData.market_data.total_supply?.toLocaleString() }
          ].map((stat, idx) => (
            <div key={idx} className='bg-white border border-sky-300 p-6 rounded-[2rem] hover:shadow-lg hover:shadow-slate-200/50 transition-all'>
              <span className='block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2'>{stat.label}</span>
              <span className='text-xl font-black text-slate-900 tracking-tight'>
                {stat.value || "N/A"}
              </span>
            </div>
          ))}
        </div>
      </main>
      <Footer/>
    </div>
  )
}

export default CoinDetail