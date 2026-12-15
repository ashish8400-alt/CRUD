import express from "express";

import {
    createTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    deleteTask
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import authMiddleware from "../middleware/auth.middleware.js";


import {
    createTaskSchema,
    updateTaskSchema
} from "../validators/task.validation.js";



const router = express.Router();


router.post("/", authMiddleware, validate(createTaskSchema), createTask);

router.get("/", authMiddleware, getAllTasks);

router.get("/:id", authMiddleware, getSingleTask);

router.patch("/:id", authMiddleware, validate(updateTaskSchema), updateTask);

router.delete("/:id", authMiddleware, deleteTask);


export default router;