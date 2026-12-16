import { useState } from "react"
import Axios from "axios"
import {Clipboard,SeparatorHorizontal,ClipboardCheckIcon,CircleArrowOutUpRight} from "lucide-react"
import { Toaster } from "react-hot-toast"
import toast from "react-hot-toast"



// ()=>{
//     const saved = localStorage.getItem("lastUrl");
//     return saved ? JSON.parse(saved): null ; 
//   }

function App() {
  const [count,setCount] = useState(0)
  // const [isinput,setIsInput] = useState(false);
  const [data,setData] = useState();
  const [value,setValue] = useState("")
 

  const handleChange = (e)=>{
setValue(e.target.value)
  }
  const handleSubmit = async(e)=>{
    e.preventDefault();

    if(value == null){
    return toast.success("Hey");
   }

   try{
     const res = await Axios.post('http://localhost:3000/api/short',{
       fullUrl:value
      });
     //  console.log(res.data);
      setData(res.data)
    //  localStorage.setItem("lastUrl",JSON.stringify(res.data))
   toast.success("Url Shortened successfully!")
   }catch(error){
    toast.error("Something seems off.");
    console.log(error);
    
   }
   }
  // Copy The url
  const Copy = async()=>{
    const text =data.short;
    await navigator.clipboard.writeText(text)
    // alert("Copied")
  }
  return(
<>
 <Toaster 
    position="top-right" 
    toastOptions={{
      style: {
        background: '#1f2937', // dark background to match your theme
        color: '#fff',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      },
    }} 
  />
<div className="flex w-auto bg-blue-500 p-5 flex-row gap-1 justify-center flex-row align-center">
  <div><SeparatorHorizontal color="black" size={40}/></div>
  <div><h1  className="text-center text-4xl   text-white font-extrabold"> URL  Shortner</h1></div>

</div>
<div className="flex justify-center items-space gap-4 pt-10 ">
  {/* <span>Input your Url</span> */}
<form onSubmit={handleSubmit}>
    <input type="text" className="outline-2 outline-blue-600  w-auto h-10 pl-3 rounded-sm mr-2" placeholder="Enter Your Url" onChange={handleChange} value={value}/>
  <button className="bg-blue-500 px-5 py-2.5 rounded-sm cursor-pointer" type="submit">Short</button>
</form>
</div>
{
data &&(
<div className="flex justify-center pt-5 flex-col items-center w-auto ">
<h4 className="font-bold">Shortened URL  </h4>
<div className="flex flex-row gap-[2em] justify-around  py-3 mt-5 bg-gray-200 min-w-[40%] sm:max-w-[10%]  px-9 rounded-sm drop-shadow-lg" key={data._id}>
  <div>
    <span> <b>Clicks: </b>{count}</span>
  </div>
    <div>
        <a href={`http://localhost:3000/${data.short}`} onClick={()=>{setCount(count + 1)}} rel="noreferrer"  target="_blank" className="text-blue-500">
          localhost:3000/{data.short}
      </a>
      </div>
  <div><Clipboard className="cursor-pointer" onClick={Copy} /></div>
</div>
</div>
)
}
<h1  className="text-center pt-7 text-3xl font-bold ">Welcome TO URL Shortner</h1>
<p className="text-center text-gray-500 text-xx p-5">Url Shortner lets you shorten any long url from any platform,All you have to do is paste the url and click the <b>short button</b></p>
<div className="flex flex-col gap-[2em] justify-between items-center px-5 py-7">
  {/* Step1 */}
  <div>
    <div className="flex gap-1 ">
      <div> <ClipboardCheckIcon size={35} className="text-blue-500 bg-gray-300 rounded-full px-2"/> </div>
    <div> <h1 className="text-2xl font-bold">Step 1</h1></div>
    </div>
    <div className="">
    <p className="pl-9 py-4">The first step in shortening your url is to paste the long url in to the input box and click the short button.</p>
    </div>
    <div>
      <img src="./pic1.jpg" alt=""  className="object-cover h-auto w-[100%]" />
    </div>
  </div>
    {/* Step1 */}
  <div>
      <div className="flex gap-1">
      <div> <CircleArrowOutUpRight size={35} className="text-blue-500 bg-gray-300 rounded-full px-2"/> </div>
    <div> <h1 className="text-2xl font-bold">Step 2</h1></div>
    </div>
    <p className="px-7 py-4">After generating the short url you can then proceed to copy the shorturl and share with teams or simply click the link.</p>
  </div>
  <div>
    <img src="./pic2.jpg" alt=""  className="object-cover h-auto w-[100%]" />
  </div>
    {/* Step1 */}
  <div>
     <div className="flex gap-1">
      <div> <CircleArrowOutUpRight size={35} className="text-blue-500 bg-gray-300 rounded-full px-2"/> </div>
    <div> <h1 className="text-2xl font-bold">Step 3</h1></div>
    </div>
    <div>
    <p className="px-7 py-4"> Once the url is generated, the url shortner keeps track of times which the link is clicked. once it get to five clicks it refresh the page.</p>
    </div>
  </div>
  <div>
    <img src="./pic2.jpg" alt=""  className="object-cover h-auto w-[100%]" />
  </div>
</div>
<footer className="text-center pt-20 pb-3 text-gray-500">This project is Developed by <a href="https://sultanresume.netlify.app" className="text-blue-500">Sultan</a></footer>
    </>
)}

export default App
