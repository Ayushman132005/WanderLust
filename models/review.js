import mongoose from "mongoose";
import User from "./user.js";

const { Schema } = mongoose;


const reviewSchema = new Schema({
    comment : String,
    rating : {
        type : Number,
        min : 1,
        max : 5
    },
    createdAt : {
        type : Date,
        default : Date.now()
    },
    author : {
        type : Schema.Types.ObjectId,
        ref : "User",
    }
});


export default mongoose.model("Review" , reviewSchema);