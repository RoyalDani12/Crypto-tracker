import React, { useEffect, useState } from 'react'
import {  fetchCrptos} from '../api/CoinGecko'
import CryptoCard from '../component/CryptoCard';
// import '../style/loading.css'

const Home = () => {
  const [cryptoList , setCryptodata] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewmode ,setViewmode] =useState("Grid");
  const [sortBy ,setSortBy] =useState("market_cap_rank");
  const [FiltteredList , setFiltteredList] = useState([]);
  const [search , setSarch] = useState("");

  const fetchCryptoData = async()=>{
    try {
      const data = await fetchCrptos();
      setCryptodata(data);
    } catch (error) {
      console.error("faild to fetch data",error);
    }finally{
      setIsLoading(false);
    }
  }

  const sortAndFilter=()=>{
    let filtterd = cryptoList.filter((crypto)=> crypto.name.toLowerCase().includes(search.toLowerCase()))
    filtterd.sort((a,b)=>{
      switch(sortBy){
        case "name":
        return a.name.localeCompare(b.name);
        case "price":
        return a.current_price - b.current_price
        case "price_desc":
        return b.current_price - a.current_price
        case "change":
        return a.price_change_percentage_24 - b.price_change_percentage_24
        case "markete_cap":
          return a.market_cap - b.market_cap
        default :
          return a.market_cap_rank -b.market_cap_rank
      }
    })
    setFiltteredList(filtterd);
   }

   useEffect(()=>{
      sortAndFilter();
   },[sortBy,cryptoList,search])

  useEffect(()=>{
     fetchCryptoData();
  },[])

  return (
    <div className='app min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300'>
      {/* Premium Header */}
      <header className='header bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800'>
        <div className='header-content max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row justify-between items-center gap-6'>
          <div className='logo-section text-center lg:text-left'>
            <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              ✈️ Crypto Tracker
            </h1>
            {/* Dark mode fix: added dark:text-slate-400 */}
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1 uppercase tracking-wider">
              Market Intelligence Hub
            </p>
          </div>
          
          <div className='search-bar relative w-full lg:w-[450px] group'>
            <input 
              type="text" 
              placeholder='Search by coin name...'  
              className="w-full pl-5 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm group-hover:border-blue-300 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200 text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
              value={search} 
              onChange={(e)=>setSarch(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className='max-w-7xl mx-auto px-6 py-10'>
        {/* Controls Bar */}
        <div className='controler flex flex-col md:flex-row justify-between items-center gap-6 mb-10'>
          <div className='filter-group flex items-center gap-4 bg-white dark:bg-slate-900 px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800'>
            <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Sort By</label>
            <select 
              className="bg-transparent text-slate-700 dark:text-slate-200 font-bold outline-none cursor-pointer hover:text-blue-600 transition-colors"
              value={sortBy} 
              onChange={(e)=> setSortBy(e.target.value)}
            >
              <option value="market_cap_rank">Market Rank</option>
              <option value="name">Alphabetical</option>
              <option value="price">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="change">24h Performance</option>
              <option value="market_cap">Market Cap</option>
            </select>
          </div>
          
          <div className='flex items-center gap-1 bg-slate-200/50 dark:bg-slate-800 p-1.5 rounded-2xl w-full md:w-auto'>
            <button 
              className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${viewmode === "Grid" ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md ring-1 ring-black/5" : "text-slate-500 hover:bg-white/50 dark:hover:bg-slate-700/50"}`} 
              onClick={()=>setViewmode("Grid")}
            >
              Grid View
            </button>
            <button 
              className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${viewmode === "List" ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md ring-1 ring-black/5" : "text-slate-500 hover:bg-white/50 dark:hover:bg-slate-700/50"}`} 
              onClick={()=>setViewmode("List")}
            >
              List View
            </button>
          </div>
        </div>      

        {isLoading ? (
          <div className='loading flex flex-col items-center justify-center py-32'>
             <div className='spinner relative h-16 w-16'>
                <div className='absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800'></div>
                <div className='absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin'></div>
             </div>
             <p className="mt-6 text-slate-400 font-bold animate-pulse tracking-widest uppercase text-xs">Fetching Market Data</p>
          </div>
        ) : (
          <div className={`crypto-container transition-all duration-500 ${
            viewmode === "Grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" 
            : "flex flex-col gap-5"
          }`}>
            {FiltteredList.map((crypto,key)=>(
              <CryptoCard crypto={crypto} key={crypto.id || key} viewMode={viewmode} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Home