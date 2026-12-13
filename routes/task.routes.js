import express from "express";

import {
    createTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    deleteTask
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.middleware.js";


import {
    createTaskSchema,
    updateTaskSchema
} from "../validators/task.validation.js";



const router = express.Router();

router.post("/", validate(createTaskSchema), createTask);
router.get("/", getAllTasks);
router.get("/:id", getSingleTask);
router.patch("/:id", validate(updateTaskSchema), updateTask);
router.delete("/:id", deleteTask);


export default router;