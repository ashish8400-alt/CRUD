import express from "express";

import {
    createTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    deleteTask, deleteTaskFile, getTaskStats, getPriorityStats
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import authMiddleware from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

import {
    createTaskSchema,
    updateTaskSchema
} from "../validators/task.validation.js";

import { uploadTaskFile } from "../controllers/task.controller.js";


const router = express.Router();


router.post("/", authMiddleware, validate(createTaskSchema), createTask);

router.get("/", authMiddleware, getAllTasks);



router.get("/stats", authMiddleware, getTaskStats);

router.get("/priority-stats", authMiddleware, getPriorityStats);

router.get("/:id", authMiddleware, getSingleTask);

router.patch("/:id", authMiddleware, validate(updateTaskSchema), updateTask);

router.delete("/:id", authMiddleware, deleteTask);

//Multer
router.post("/upload",authMiddleware, upload.single("file"), (req, res) => {
        res.status(200).json({
            success: true,
            message: "File uploaded successfully",
            file: req.file
        });
    }
);



//single file upload
router.post("/:id/upload", authMiddleware, upload.single("file"), uploadTaskFile);


//multiple file upload

// router.post(
//     "/:id/upload",
//     authMiddleware,
//     upload.array("files", 5),
//     uploadTaskFile
// );

router.delete( "/:id/file",authMiddleware, deleteTaskFile);





export default router;