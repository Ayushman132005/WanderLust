import mongoose from "mongoose";
import initData from "./data.js";
import Listing from "../models/listing.js";

const MONGO_URL = "mongodb://127.0.0.1:27017/WanderLust";

async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
.then(() => {
    console.log("Connected to MongoDB for data initialization");
})
.catch((err) => {
    console.log("Error connecting to MongoDB: " + err);
});

const intiDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj , owner : "69907606c42934568e020ab5"}));
    await Listing.insertMany(initData.data);
    console.log("Database initialized with data");
};

intiDB();

