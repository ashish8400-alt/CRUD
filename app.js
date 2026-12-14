import app from "./server.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";



dotenv.config();

const PORT = process.env.PORT || 6000;

connectDB().then(()=>{
  app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);
})
})
