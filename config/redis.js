import { createClient } from "redis";

const redisClient = createClient({
    url: "redis://localhost:6379"
});

redisClient.on("error", (error) => {
    console.log("Redis Error:", error);
});

redisClient.on("connect", () => {
    console.log("Redis Connected Successfully");
});

export default redisClient;