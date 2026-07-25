import mongoose from "mongoose";

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected");
  } catch (error) {
    console. log ("Database connection failed");
    console.log  ("Name:", error.name);
    console.log  ("Message:", error.message);
    console.log ("Stack:", error.stack);
    process.exit(1);
  }
};

export default connectdb;