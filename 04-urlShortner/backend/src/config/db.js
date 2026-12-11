import mongoose from "mongoose"
import config from "./config.js"

export async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("Mongodb Connected")
    } catch (error) {
        console.error("Mongodb Connection Failed:", error.message)
        process.exit(1)
    }
}