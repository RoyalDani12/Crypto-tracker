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
