import mongoose, { Mongoose } from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!;

interface MongooseConn {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
}

let cached: MongooseConn = (global as { mongoose?: MongooseConn }).mongoose ?? { conn: null, promise: null };

if (!cached) {
    cached = ((global as typeof globalThis & { mongoose?: MongooseConn }).mongoose = {
        conn: null,
        promise: null,
    });
}

export const connect = async () => {
    if (cached.conn) return cached.conn;

    try {
        cached.promise =
            cached.promise ||
            mongoose.connect(MONGODB_URL, {
                dbName: "clerk_users",
                bufferCommands: false,
                connectTimeoutMS: 30000,
            });

        cached.conn = await cached.promise;

        console.log("Connected to MongoDB successfully");
        return cached.conn;
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
};