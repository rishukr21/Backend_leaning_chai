// ================= DATABASE CONNECTION =================

// Is function ka purpose Node.js application ko MongoDB
// database ke saath connect karna aur connection errors handle karna hai.

import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        // .env se MongoDB URI lekar specified database se connect karna.
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

        // Connection successful hone par database ka host print karna.
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);

    } catch (error) {
        // Connection fail hone par error print karna.
        console.log("MONGODB connection FAILED ", error);

        // Database connect nahi hua toh Node.js process terminate kar do.
        // 1 indicate karta hai ki process error ki wajah se terminate hua.
        process.exit(1)
    }
}

export default connectDB