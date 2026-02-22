import Listing from "../models/listing.js";


const index = async (req, res) => {
    const listings = await Listing.find();
    res.render("./listings/index.ejs", { listings });
}

const renderNewForm = (req, res) => {
  res.render("./listings/new.ejs");
}

const createNewListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  console.log(url +".."+filename);
  const listing = new Listing(req.body.listing);
  listing.owner = req.user._id;
  listing.image = { url , filename };
  await listing.save();
  req.flash("success" , "New Listing Created!");
  res.redirect("/listings");
}

const showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews" , populate : { path : "author"}}).populate("owner");
    if(!listing){
      req.flash("error" , "Listing you requested for does not exists!")
      return res.redirect("/listings");
    }
    res.render("./listings/show.ejs", { listing });
}

const editListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
      req.flash("error" , "Listing you requested for does not exists!")
      return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload" , "/upload/w_250/"); // Adjust the URL to request a smaller image
    res.render("./listings/edit.ejs", { listing , originalImageUrl });
}

const updateListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, {
      new: true,
      runValidators: true,
    });
    if(typeof req.file !== "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      console.log(url +".."+filename);
      listing.image = { url , filename };
      await listing.save();
    }
    req.flash("success" , "Listing Edited!");
    res.redirect(`/listings/${id}`);
}

const destroyListing = async (req, res) => {
    const { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Deleted Listing:", deletedListing);
    req.flash("success" , "Listing Deleted!");
    res.redirect("/listings");
}

export default { index , renderNewForm , createNewListing , showListing , editListing , updateListing , destroyListing};
