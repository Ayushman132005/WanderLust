import Listing from "./models/listing.js";
import Review from "./models/review.js"; 
import ExpressError from "./utils/ExpressError.js";
import { listingSchema , reviewSchema } from "./schema.js";

export const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        if (req.method === "GET") {
            req.session.redirectUrl = req.originalUrl;
        } else {
            req.session.redirectUrl = req.headers.referer || "/listings";
        }

        req.flash("error", "You must be logged in first!");
        return res.redirect("/login");
    }
    next();
};



export const saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}


export const isOwner = async(req,res,next) => {
    const { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(req.user._id)){
      req.flash("error","You are not the owner of this listing.");
      return res.redirect(`/listings/${id}`);
    }
    next();
}

export const validateListing = (req, res, next) => {
  console.log(req.body);

  const { error } = listingSchema.validate(req.body);
  console.log(error);

  if (error) {
    const errDetail = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errDetail);
  }

  next();
};


export const validateReview = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body);
    console.log(error); 
    if(error){
        let errDetail = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400 , errDetail);
    }
    else{
        next();
    }
};

export const isReviewAuthor = async(req,res,next) => {
    const { id , reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author._id.equals(req.user._id)){
      req.flash("error","You are not the author of this review.");
      return res.redirect(`/listings/${id}`);
    }
    next();
}