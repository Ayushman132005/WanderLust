import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import  {isLoggedIn , isOwner , validateListing} from "../middleware.js";
import listingController from "../controllers/listing.js";
import multer from "multer";
import { storage } from "../cloudConfig.js";
const upload = multer({storage});

const router = express.Router();

// Index route & Create new listing
router.route("/")
 .get(wrapAsync( listingController.index ))
 .post(
   isLoggedIn, 
   validateListing, 
   upload.single("listing[image]"),
   wrapAsync( listingController.createNewListing )
  );

// New listing form
router.get("/new", isLoggedIn , listingController.renderNewForm );

// Show listing details & Update listing & Delete listing
router.route("/:id")
 .get(wrapAsync( listingController.showListing))
 .put( 
   isLoggedIn, 
   isOwner, 
   validateListing, 
   upload.single("listing[image]"),
   wrapAsync( listingController.updateListing )
  )
 .delete( 
    isLoggedIn,
    isOwner, 
    wrapAsync( listingController.destroyListing )
  );

// Edit listing form
router.get("/:id/edit",isLoggedIn, isOwner, wrapAsync( listingController.editListing ) );


export default router;
