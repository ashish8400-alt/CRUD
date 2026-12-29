import dotenv from "dotenv";
import redisClient from "./config/redis.js";


dotenv.config();

const { default: app } = await import("./server.js");
const { default: connectDB } = await import("./config/db.js");
const { default: Task } = await import("./models/task.model.js");

const PORT = process.env.PORT || 6000;

connectDB().then(async () => {


     await redisClient.connect();

    console.log("Redis is ready!");

    // Create indexes
    await Task.createIndexes();

    // Verify indexes
    const indexes = await Task.collection.indexes();

    // console.log("Task Collection Indexes:", indexes);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

}).catch((error) => {
    console.log("Database connection failed:", error);
});