import express from "express";
import taskRoutes from "./routes/task.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import limiter from "./middleware/rate-limit.middleware.js";
import helmet from "helmet";
import cors from "cors";



const app = express();

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));



app.use(express.json());

app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
    res.send("Task Manager API is running");
});

app.use("/api/auth",limiter, authRoutes);

app.use("/api/admin", adminRoutes);

app.use(errorMiddleware);



export default app;