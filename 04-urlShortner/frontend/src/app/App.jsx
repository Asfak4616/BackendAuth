import { useState ,useEffect} from "react";
import axios from "axios";


import "./App.css"

const dummyUrls  = [
  {
    _id:"1",
    originalUrl:"https://www.amazon.in/HEELIUM-Odour-Free-Breathable-Anti-Bacterial-Multicolor/dp/B093C3DNXH/ref=lp_217099008031_1_7?pf_rd_p=9e034799-55e2-4ab2-b0d0-eb42f95b2d05&pf_rd_r=844NYEQBTKRVWTXCVQE7&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D&th=1",
    shortCode:"UsJeDe",
    clicks:9
  },
  {
    _id:"2",
    originalUrl:"https://www.amazon.in/HEELIUM-Odour-Free-Breathable-Anti-Bacterial-Multicolor/dp/B093C3DNXH/ref=lp_217099008031_1_7?pf_rd_p=9e034799-55e2-4ab2-b0d0-eb42f95b2d05&pf_rd_r=844NYEQBTKRVWTXCVQE7&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D&th=1",
    shortCode:"UsJeDe",
    clicks:5
  },
  {
    _id:"3",
    originalUrl:"https://www.amazon.in/HEELIUM-Odour-Free-Breathable-Anti-Bacterial-Multicolor/dp/B093C3DNXH/ref=lp_217099008031_1_7?pf_rd_p=9e034799-55e2-4ab2-b0d0-eb42f95b2d05&pf_rd_r=844NYEQBTKRVWTXCVQE7&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D&th=1",
    shortCode:"UsJeDe",
    clicks:8
  }
]

function App(){

  const [urls,setUrls] = useState(dummyUrls)
  const [inputValue,setInputValue] = useState("")
  const [currentUrl,setCurrentUrl] = useState(null)

  async function fetchUrls() {
   const response = await axios.get("http://localhost:5173/api/url")
   
   const responseData = response.data
   setUrls(responseData.data.urls)
   console.log(responseData)
  }

async function createShortUrl() {
  const response = axios.post("http://localhost:5173/api/url",{
    url: inputValue
  })
  setCurrentUrl({
    originalUrl:response.data.data.originalUrl,
    shortCode:response.data.data.shortCode
  })
fetchUrls()
}

async function deleteUrl(id) {
  await axios.delete(`http://localhost:5173/api/url/${id}`)
  fetchUrls()
}

useEffect(()=>{ 
  fetchUrls()
},[])


  return (
   <main className="p-10 flex flex-col gap-4">
    <div className="w-full max-w-4xl p-2 flex gap-2">
      <input type="text" value={inputValue} placeholder="Enter long URL" className="border rounded w-full p-2 " onChange={(e)=>{setInputValue(e.target.value)}} />
      <button className="rounded p-2 bg-orange-500 text-white cursor-pointer" onClick={createShortUrl}>Shorten</button>
    </div>
    <div className="w-full max-w-4xl p-2"></div>
    <div className="w-full max-w-4xl p-2 flex flex-col gap-2">
      {
        urls.map(url=>{
          return (
            <div className="border border-neutral-200 p-2 flex gap-8 justify-evenly items-center">

              <a href={`http://localhost:3000/${url.shortCode}`} target="_blank" >{url.shortCode}</a>
              <p className="truncate">{url.originalUrl}</p>

              <p>{url.clicks}</p>
              <div className="flex gap-2">
                <button className="p-2 rounded bg-orange-500 text-white cursor-pointer">Copy</button>
                <button onClick={()=>deleteUrl(url._id)} className="p-2 rounded bg-orange-500 text-white cursor-pointer">Delete</button>
              </div>

            </div>
          )
        })
      }
    </div>
   </main>
  )
}
export default App;