import Review from "../models/review.js";
import Listing from "../models/listing.js"

const addReview = async (req,res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success" , "New Review Created!");

    console.log("New Review: " , newReview);
    res.redirect("/listings/" + req.params.id);
}

const destroyReview = async (req,res) => {
    let {id , reviewId} = req.params;
      
    await Listing.findByIdAndUpdate(id , {$pull : {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success" , "Review Deleted!");

    res.redirect("/listings/" + id);
};

export default { addReview , destroyReview };