
import mongoose from "mongoose";
import config from "./user.config.js";

async function connectDB() {
    await mongoose.connect(config.MONGO_URI)
    console.log("Server connected to db")
    
}
export default connectDB;