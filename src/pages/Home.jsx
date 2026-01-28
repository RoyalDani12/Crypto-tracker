import React, { useEffect, useState } from 'react'
import {  fetchCrptos} from '../api/CoinGecko'
import CryptoCard from '../component/CryptoCard';
import '../style/loading.css'
const Home = () => {

  const [cryptoList , setCryptodata] = useState([]);
  const [isLoading, setIsLoading] = useState(true);


  const fetchCryptoData = async()=>{
    try {
      
      const data = await fetchCrptos();
      console.log(data);
      setCryptodata(data);

    } catch (error) {
      console.error("faild to fetch data",error);
      
    }finally{
      setIsLoading(false);
    }

  }

  useEffect(()=>{
     fetchCryptoData();
  },[])
  return (
    <div className='app'>

      <div className='controller'>
        <div className='filter-togle'>
          <div className='view-toggle'>
            <h1 className=' font-serif text-4xl mb-15 flex justify-start text-slate-100 ml-2 mt-3'>CryptoTracker</h1>
          </div>

        </div>

      </div>
      {isLoading ?(
        <div className='loading'>
           <div className='spinner'></div>
           <p>Loading crypto data...</p>
        </div>
      ):(
        <div className='crypto-container'>
          {cryptoList.map((crypto,key)=>(
            <CryptoCard crypto={crypto} key={key}/>
          ))}
        </div>
      )}
      
    </div>
  )
}

export default Home
