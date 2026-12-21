import dotenv from "dotenv";

dotenv.config();

const { default: app } = await import("./server.js");
const { default: connectDB } = await import("./config/db.js");

const PORT = process.env.PORT || 6000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});