import express from "express";
import User from "../models/user.js";
import wrapAsync from "../utils/wrapAsync.js"
import passport from "passport";
import { saveRedirectUrl } from "../middleware.js"; 
import userController from "../controllers/user.js";

const router = express.Router();

router.get("/signup" , userController.renderSignupFrom);


router.post("/signup" , wrapAsync( userController.signup ));



router.get("/login" , wrapAsync( userController.renderLoginForm ))

router.post("/login", saveRedirectUrl,
    passport.authenticate("local" , {
        failureRedirect : '/login' ,
        failureFlash : true 
    }), 
    wrapAsync( userController.login)
);

router.get("/logout" , userController.logout ); 

export default router;