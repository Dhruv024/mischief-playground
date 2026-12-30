// City-level weather only. Vercel derives these headers from the connection.
// Cache weather by rounded grid cell, never cache a visitor's city response.
const forecasts=new Map()
async function conditions(lat,lon){
 const key=lat+','+lon,hit=forecasts.get(key)
 if(hit&&hit.expires>Date.now())return hit.value
 const params=new URLSearchParams({latitude:lat,longitude:lon,current:'weather_code,wind_speed_10m,rain,showers,snowfall',wind_speed_unit:'kmh'})
 const value=fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:AbortSignal.timeout(6500)})
  .then(async res=>{
   if(!res.ok)throw Error('Weather unavailable')
   const {current}=await res.json()
   if(!Number.isFinite(current?.weather_code)||!Number.isFinite(current.wind_speed_10m))throw Error('Invalid weather')
   return current
  })
 if(forecasts.size>=256)forecasts.delete(forecasts.keys().next().value)
 forecasts.set(key,{expires:Date.now()+10*60000,value})
 try{return await value} catch(err){forecasts.delete(key);throw err}
}
function coordinate(value,limit){
 if(typeof value!=='string'||!value.trim()||!(Math.abs(Number(value))<=limit))return null
 return Number(value).toFixed(1)
}
module.exports=async function localWeather(req,res){
 res.setHeader('Cache-Control','private, no-store, max-age=0')
 res.setHeader('X-Content-Type-Options','nosniff')
 if(req.method!=='GET')return res.status(405).end()
 const lat=coordinate(req.headers['x-vercel-ip-latitude'],90)
 const lon=coordinate(req.headers['x-vercel-ip-longitude'],180)
 let city=''
 try{city=decodeURIComponent(req.headers['x-vercel-ip-city']||'').trim().slice(0,90)}catch{}
 if(lat===null||lon===null)return res.status(200).json({unavailable:true})
 try{
  const current=await conditions(lat,lon)
  return res.status(200).json({city:city||'Nearby',current})
 }catch{
  return res.status(503).json({unavailable:true})
 }
}
