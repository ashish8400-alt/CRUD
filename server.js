import express from "express";
import taskRoutes from "./routes/task.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

app.use(express.json());

app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
    res.send("Task Manager API is running");
});

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

app.use(errorMiddleware);



export default app;