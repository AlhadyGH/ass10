import mongoose from "mongoose";
import { DB_URI } from "../config/config.service.js";
import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");

const connectDB = async () => {
    try {

        await mongoose.connect(DB_URI, {
            serverSelectionTimeoutMS: 5000
        });

        console.log("MongoDB connected success");

    } catch(error) {

        console.log("MongoDB not connected", error);

    }
}

export default connectDB;