const BASE_URL ="https://api.coingecko.com/api/v3/"

export const fetchCrptos =async()=>{
  const response = await fetch(`${BASE_URL}/coins/markets?vs_currency=usd&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h`)
  if(!response){
    throw new Error("failde fetch data")
  }
  return response.json();
}