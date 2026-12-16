import mongoose from "mongoose";
import shortId from "shortid"

const shortUrlSchema = mongoose.Schema({
    fullUrl:{
        type:String,
        required:true
    },
    short:{
        type:String,
        required:true,
        default:shortId.generate
    },
    clicks:{
        type:Number,
        required:true,
        default:0
    }
})

const shortUrl = new mongoose.model("shortUrl",shortUrlSchema);
export default shortUrl;