import express from "express"
import cors from "cors"
import mongoose from "mongoose";
import shortUrl from "./model/shortUrl.js"

const app = express();
app.use(express.json());
app.use(cors())


app.get("/",async(req,res)=>{
    const Urls = await shortUrl.find();
    res.status(200).json({Urls})
})

app.post("/api/short",async(req,res)=>{
   const data=req.body.fullUrl;
    const newData = await shortUrl.insertOne({fullUrl:data});
    res.status(200).json(newData);
})

app.delete("/",async(req,res)=>{
    const deleted = await shortUrl.deleteMany();
    res.status(200).json({message:"Deleted Successfully"});
})

// Redirect  short url to full url route

app.get("/:short",async(req,res)=>{
   const short = req.params.short;
   const shorturl = await shortUrl.findOne({short:short});
   let url = shorturl.fullUrl
if(!url.startsWith("http://") && !url.startsWith("https://")){
    url = "https://" + url;
}
   if(shorturl == null){
    return
     res.status(400).json({message:"You entered the wrong Url"});
   }
   shorturl.clicks++;
   await shorturl.save();
res.redirect(url);
})


mongoose.connect("mongodb://localhost:27017/URL-Shortner").then(()=>{
    console.log("MongoDb Connected Successfully!!!");
        app.listen(3000,()=>{
    console.log("Server is Up and Running!!!");
})

})
    

