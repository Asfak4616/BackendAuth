import dotenv from "dotenv"

dotenv.config({ path: new URL("../../.env", import.meta.url) })


const config ={
    MONGO_URI:process.env.MONGO_URI
}

export default config;