import User from "../models/user.js";

const renderSignupFrom = (req,res) => {
    res.render("users/signup.ejs");
};

const signup = async(req,res) => {
    try{
        let { username , email , password} = req.body;
        const newUser = new User({ username , email});
        const registeredUser = await User.register(newUser , password);
        console.log(registeredUser);
        req.flash("success" , "Welcome To WanderLust!");
        res.redirect("/listings");
    }
    catch(e){
        req.flash("error" , e.message);
        res.redirect("/signup");
    }
};

const renderLoginForm = async(req,res) => {
    res.render("users/login.ejs");
};

const login = async(req,res) => {
    req.flash("success","Welcome back to WanderLust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};


const logout = (req,res,next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success" , "You are logged out!");
        res.redirect("/listings");
    })
};

export default { renderSignupFrom , signup  , renderLoginForm , login , logout };