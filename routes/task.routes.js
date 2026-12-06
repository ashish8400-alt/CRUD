import express from "express";

import {
    createTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    deleteTask
} from "../controllers/task.controller.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getAllTasks);
router.get("/:id", getSingleTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);


export default router;