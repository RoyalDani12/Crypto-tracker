import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react'; // Make sure to import this for the icon
import { fetchCrptos } from '../api/CoinGecko';
import CryptoCard from '../component/CryptoCard';
import Footer from '../component/Footer';

const Home = () => {
  const [cryptoList, setCryptodata] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewmode, setViewmode] = useState("Grid");
  const [sortBy, setSortBy] = useState("market_cap_rank");
  const [search, setSearch] = useState("");
  const [filteredList, setFilteredList] = useState([]);

  const fetchCryptoData = async () => {
    try {
      const data = await fetchCrptos();
      setCryptodata(data);
    } catch (error) {
      console.error("failed to fetch data", error);
    } finally {
      setIsLoading(false);
    }
  };

  const sortAndFilter = () => {
    let filtered = cryptoList.filter((crypto) => 
      crypto.name.toLowerCase().includes(search.toLowerCase())
    );
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name": return a.name.localeCompare(b.name);
        case "price": return a.current_price - b.current_price;
        case "price_desc": return b.current_price - a.current_price;
        case "change": return a.price_change_percentage_24h - b.price_change_percentage_24h;
        case "market_cap": return a.market_cap - b.market_cap;
        default: return a.market_cap_rank - b.market_cap_rank;
      }
    });
    setFilteredList(filtered);
  };

  useEffect(() => { sortAndFilter(); }, [sortBy, cryptoList, search]);
  useEffect(() => { fetchCryptoData(); }, []);

  return (
    <div className='min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-100 flex flex-col'>
      
      {/* Header with Dark Footer Color */}
      <header className='sticky top-0 z-50 bg-[#0f172a] shadow-xl shadow-blue-900/10'>
        <div className='max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row justify-between items-center gap-8'>
          <div className='logo-section text-left w-full lg:w-auto'>
            <h1 className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
              <span className="bg-blue-600 p-1.5 rounded-xl text-lg">✈️</span>
              CryptoTracker
            </h1>
          </div>
          
          {/* BEAUTIFUL SEARCH BAR */}
          <div className='relative w-full lg:w-1/2 group'>
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder='Search by asset name or symbol...'  
              className="w-full pl-14 pr-6 py-4 rounded-2xl border-none bg-slate-400/40 text-white placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/20 focus:bg-slate-800 outline-none transition-all duration-300 font-medium text-lg shadow-inner"
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
            {/* Shortcut indicator for beauty */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex gap-1">
              <kbd className="px-2 py-1 bg-slate-700 text-slate-400 rounded text-[10px] font-bold border border-slate-600">CMD</kbd>
              <kbd className="px-2 py-1 bg-slate-700 text-slate-400 rounded text-[10px] font-bold border border-slate-600">K</kbd>
            </div>
          </div>
        </div>
      </header>

      <main className='grow max-w-7xl mx-auto px-6 py-12 w-full'>
        {/* Sub-header controls */}
        <div className='flex flex-col md:flex-row justify-between items-center gap-6 mb-12'>
          <div className='flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-200'>
            <span className="pl-2 text-[10px] font-black uppercase text-slate-400 tracking-widest">Market Filter</span>
            <select 
              className="bg-slate-50 px-4 py-2 rounded-xl text-sm font-black text-slate-700 outline-none cursor-pointer hover:bg-white border border-transparent hover:border-slate-200 transition-all"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="market_cap_rank">Market Rank</option>
              <option value="price_desc">Highest Price</option>
              <option value="change">Best 24h</option>
            </select>
          </div>
          
          <div className='flex bg-slate-200/50 p-1 rounded-2xl'>
            <button 
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black transition-all ${viewmode === "Grid" ? "bg-white text-blue-600 shadow-md" : "text-slate-500"}`} 
              onClick={() => setViewmode("Grid")}
            >GRID</button>
            <button 
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black transition-all ${viewmode === "List" ? "bg-white text-blue-600 shadow-md" : "text-slate-500"}`} 
              onClick={() => setViewmode("List")}
            >LIST</button>
          </div>
        </div>      

        {isLoading ? (
          <div className='flex flex-col items-center justify-center py-40'>
             <div className='w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin'></div>
          </div>
        ) : (
          <div className={`${viewmode === "Grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" : "flex flex-col gap-4"}`}>
            {filteredList.map((crypto, key) => (
              <CryptoCard crypto={crypto} key={crypto.id || key} viewMode={viewmode} />
            ))}
          </div>
        )}
      </main>
      <Footer/>
    </div>
  );
};

export default Home;