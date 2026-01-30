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
    <div>
       <p>this is the coinDetail  page</p>
    </div>
  )
}

export default CoinDetail