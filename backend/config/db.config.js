import mongoose from "mongoose";


export const connectDB = async() => {
    if (mongoose.connection.readyState === 1) return;
    try {
       await mongoose.connect(process.env.DB_URL) 
       console.log("connected to database successfully")
    } catch (error) {
        console.error("error while connecting the database",error)        
    }
}