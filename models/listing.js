import mongoose from 'mongoose';
import Review from "./review.js";
import User from "./user.js";
const { Schema } = mongoose;

const listingSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10
    },

    image: {
        url : String,
        filename : String,
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    country: {
      type: String,
      required: true,
      trim: true
    },
    reviews : [
      {
        type : Schema.Types.ObjectId,
        ref : "Review"
      }
    ],
    owner : {
      type : Schema.Types.ObjectId,
      ref : "User",
    }
  }
);

listingSchema.post("findOneAndDelete" , async (listing) => {
  if(listing && listing.reviews.length){
    await Review.deleteMany({_id : {$in : listing.reviews}});
  }
});

const Listing = mongoose.model("Listings",listingSchema);

export default Listing;