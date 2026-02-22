import express from 'express';
import Listing from "../models/listing.js";
import wrapAsync from '../utils/wrapAsync.js';
import Review from "../models/review.js";
import  { validateReview} from "../middleware.js";
import {isLoggedIn , isReviewAuthor} from "../middleware.js";
import reviewController from "../controllers/review.js";

const router = express.Router({mergeParams : true});


//Add Reviews Route--------------------------------------------------------------------------------
router.post("/" , isLoggedIn , validateReview , wrapAsync( reviewController.addReview ));

//Add Reviews Route--------------------------------------------------------------------------------
router.delete("/:reviewId" , isLoggedIn ,isReviewAuthor , wrapAsync( reviewController.destroyReview ));


export default router;