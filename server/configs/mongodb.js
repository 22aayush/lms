import mongoose from "mongoose";

// Connect to the MongoDB database
const connectDB = async ()=> {
    mongoose.connection.on("connected", ()=> console.log("database connected"));
    
    await mongoose.connect(`${process.env.MONGODB_URL}/edemy`)
}

export default connectDB;