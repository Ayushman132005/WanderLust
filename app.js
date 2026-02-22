import dotenv from "dotenv";
if(process.env.NODE_ENV!== "production"){
    dotenv.config();
}

import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import methodOverride from "method-override";
import ejsMate from 'ejs-mate';
import ExpressError from "./utils/ExpressError.js";
import listingRouter from "./routes/listing.js";
import reviewRouter from "./routes/review.js";
import userRouter from "./routes/user.js";

import session from 'express-session';
import MongoStore from "connect-mongo";
import flash from "connect-flash";

import passport from "passport";
import LocalStrategy from "passport-local";
import User from "./models/user.js";

const app = express();
const port = 8080;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.engine("ejs" , ejsMate); 

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"views"));

app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(express.static(path.join(__dirname , "public")));
app.use(methodOverride("_method"));


const dbUrl= process.env.ATLASDB_URL;
const sessionSecret = process.env.SECRET ;

async function main() {
    await mongoose.connect(dbUrl);
}

main()
.then( () => {
    console.log("Connected to MongoDB");
})
.catch( (err) => {
    console.log("Error connecting to MongoDB: " + err);
});



const store = MongoStore.create({
    mongoUrl: dbUrl,
    touchAfter: 24 * 60 * 60,
});


const sessionOptions = {
    store,
    secret : sessionSecret,
    resave : false,
    saveUninitialized : true,
    cookie :{
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,//Miliseconds
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    }

}

store.on("error" , function(e){
    console.log("Session Store Error: " + e);
});

// start --------------------------------------------------------------------------------

app.get("/" , (req,res) => {
    res.redirect("/listings");
})

app.get("/favicon.ico", (req, res) => {
    res.status(204).end();
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
  
app.use((req,res,next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.use("/listings" , listingRouter);
app.use("/listings/:id/reviews" , reviewRouter);
app.use("/", userRouter);




//Error Handling Middleware--------------------------------------------------------------------------------
app.use((req,res,next) => {
    next(new ExpressError(404 , "Page Not Found"));
});

app.use((err,req,res,next) => {
    console.error("Error caught by error handler:", err);
    if (res.headersSent) {
        return next(err);
    }
    let { status = 500 , message = "Something went wrong!"} = err; 
    res.status(status).render("./error.ejs" , {message});
    // res.status(status).send(message);
});

//listening on port
app.listen(port , () => {
    console.log("Server is running on port " + port);
});