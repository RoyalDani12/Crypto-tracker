import React, { useEffect, useState } from 'react';
import { fetchCrptos } from '../api/CoinGecko';
import CryptoCard from '../component/CryptoCard';
import Footer from '../component/Footer';

const Home = () => {
  const [cryptoList, setCryptodata] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewmode, setViewmode] = useState("Grid");
  const [sortBy, setSortBy] = useState("market_cap_rank");
  const [search, setSearch] = useState(""); // Fixed the state variable typo: setSarch to setSearch
  const [filteredList, setFilteredList] = useState([]); // Fixed the state variable name: FiltteredList to filteredList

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
        case "name":
          return a.name.localeCompare(b.name);
        case "price":
          return a.current_price - b.current_price;
        case "price_desc":
          return b.current_price - a.current_price;
        case "change":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        case "market_cap":
          return a.market_cap - b.market_cap;
        default:
          return a.market_cap_rank - b.market_cap_rank;
      }
    });
    setFilteredList(filtered); // Fixed the variable name: setFiltteredList to setFilteredList
  };

  useEffect(() => { sortAndFilter(); }, [sortBy, cryptoList, search]);
  useEffect(() => { fetchCryptoData(); }, []);

  return (
    <div className='min-h-screen bg-[#FFFFFF] text-slate-900 font-sans selection:bg-blue-100'>
      {/* Decorative Gradient Blob */}
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <header className='sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100'>
        <div className='max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row justify-between items-center gap-8'>
          <div className='logo-section'>
            <h1 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center gap-2">
              <span className="bg-blue-600 text-white p-1.5 rounded-xl text-xl">✈️</span>
              CryptoTracker
            </h1>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-1 ml-10">
              Global Market Intelligence
            </p>
          </div>
          
          <div className='relative w-full lg:w-120 group'>
            <input 
              type="text" 
              placeholder='Search by asset name...'  
              className="w-full pl-6 pr-4 py-4 rounded-2xl border-2 border-slate-50 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-8 focus:ring-blue-500/5 outline-none transition-all duration-300 font-bold placeholder:text-slate-300"
              value={search} 
              onChange={(e) => setSearch(e.target.value)} // Fixed typo in the event handler
            />
          </div>
        </div>
      </header>

      <main className='relative max-w-7xl mx-auto px-6 py-12'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-6 mb-12'>
          <div className='flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100'>
            <span className="pl-3 text-[10px] font-black uppercase text-slate-400 tracking-widest">Sort By</span>
            <select 
              className="bg-white px-4 py-2 rounded-xl text-sm font-black text-slate-700 shadow-sm border-none outline-none cursor-pointer hover:text-blue-600 transition-colors"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="market_cap_rank">Market Rank</option>
              <option value="name">Alphabetical</option>
              <option value="price_desc">Highest Price</option>
              <option value="change">Best Performance</option>
            </select>
          </div>
          
          <div className='flex bg-slate-100 p-1.5 rounded-2xl shadow-inner'>
            <button 
              className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all duration-300 ${viewmode === "Grid" ? "bg-white text-blue-600 shadow-md" : "text-slate-400 hover:text-slate-600"}`} 
              onClick={() => setViewmode("Grid")}
            >GRID</button>
            <button 
              className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all duration-300 ${viewmode === "List" ? "bg-white text-blue-600 shadow-md" : "text-slate-400 hover:text-slate-600"}`} 
              onClick={() => setViewmode("List")}
            >LIST</button>
          </div>
        </div>      

        {isLoading ? (
          <div className='flex flex-col items-center justify-center py-40'>
            <div className='w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin'></div>
            <p className="mt-6 text-slate-300 font-black uppercase tracking-[0.4em] text-[10px]">Updating Market</p>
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