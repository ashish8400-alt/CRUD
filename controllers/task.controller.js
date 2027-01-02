import Task from "../models/task.model.js";
import cloudinary from "../config/cloudinary.js";
import { unlink } from "node:fs/promises";
import mongoose from "mongoose";
import redisClient from "../config/redis.js";
import { calculateSkip } from "../utils/pagination.js";


export const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            user: req.user.id

        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
       next(error);
    }
};


// export const getAllTasks = async (req, res) => {
//     try {
//         const tasks = await Task.find({
//     user: req.user.id
// });

//         res.status(200).json({
//             success: true,
//             totalTasks: tasks.length,
//             tasks
//         });

//     } catch (error) {
//       next(error);
//     }
// };




//Pagination   
export const getAllTasks = async (req, res, next) => {
    try {
        // 1. Pagination
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        // const skip = (page - 1) * limit;
        const skip = calculateSkip(page, limit);

        // 2. Filtering
        const { status, priority, search } = req.query;

        // 3. Redis Cache Key
        const cacheKey = `tasks:${req.user.id}:${JSON.stringify([
            page, limit, status, priority, search
        ])}`;

        console.log("\n---------- REDIS CACHE CHECK ----------");

        // 4. Check Redis
        console.log("Redis Ready:", redisClient.isReady);
        console.log("Cache Key:", cacheKey);

        const cachedData = await redisClient.get(cacheKey);

        // console.log("Cached Data:", cachedData);

        // 5. Cache Hit
        if (cachedData) {
            console.log("Cache Hit: Data Found in Redis");

            return res.status(200).json(JSON.parse(cachedData));
        }

        // 6. Cache Miss
        console.log("Cache Miss: Fetching Data from MongoDB");

        const filter = {
            user: req.user.id
        };

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // 7. Get Tasks from MongoDB
        const tasks = await Task.find(filter)
            .populate("user", "name email")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit);

        const totalTasks = await Task.countDocuments(filter);

        // 8. Prepare Response
        const response = {
            success: true,
            totalTasks,
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            tasks
        };

        // 9. Store Response in Redis
        const setResult = await redisClient.set(
            cacheKey,
            JSON.stringify(response),
            {
                EX: 600
            }
        );

        console.log("SET Result:", setResult);

        // 10. Immediately Verify Redis Data
        const checkData = await redisClient.get(cacheKey);

        console.log(
            "Immediate GET:",
            checkData ? "Data Found Successfully" : "Data Not Found"
        );

        console.log("---------- REDIS CACHE END ----------\n");

        // 11. Send Response
        return res.status(200).json(response);

    } catch (error) {
        console.log("getAllTasks Error:", error.message);
        next(error);
    }
};




export const getSingleTask = async (req, res,next) => {
    try {
        const { id } = req.params;

        const task = await Task.findOne({
    _id: req.params.id,
    user: req.user.id
});

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task
        });

    } catch (error) {
        next(error);
    }
};



export const updateTask = async (req, res,next) => {
    try {
        const { id } = req.params;

     const task = await Task.findOneAndUpdate(
    {
        _id: req.params.id,
        user: req.user.id
    },
    req.body,
    { new: true }
);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        // res.status(500).json({
        //     success: false,
        //     message: error.message
        // });
        next(error);
    }
};



export const deleteTask = async (req, res,next) => {
    try {
        const { id } = req.params;

       const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
});

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        // res.status(500).json({
        //     success: false,
        //     message: error.message
        // });
        next(error);
    }
};


//Multer for file upload
// export const uploadTaskFile = async (req, res, next) => {
//     try {
//         const task = await Task.findOne({
//             _id: req.params.id,
//             user: req.user.id
//         });

//         if (!task) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Task not found"
//             });
//         }

//         if (!req.file) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please upload a file"
//             });
//         }

//         task.file = req.file.path;

//         await task.save();

//         res.status(200).json({
//             success: true,
//             message: "File attached to task successfully",
//             task
//         });

//     } catch (error) {
//         next(error);
//     }
// };



//Cloudinary
export const uploadTaskFile = async (req, res, next) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a file"
            });
        }

        // Upload file to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path);

        // Save Cloudinary URL
        task.file = result.secure_url;
        task.filePublicId = result.public_id;
        task.fileResourceType = result.resource_type;


        await task.save();
          
        await unlink(req.file.path);
        
        res.status(200).json({
            success: true,
            message: "File uploaded to Cloudinary successfully",
            file: result.secure_url,
            task
        });

    } catch (error) {
        next(error);
    }
};


// Delete files from cloudinary
export const deleteTaskFile = async (req, res, next) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (!task.filePublicId) {
            return res.status(404).json({
                success: false,
                message: "No file found"
            });
        }

        await cloudinary.uploader.destroy(
            task.filePublicId,
            {
                resource_type: task.fileResourceType || "image"
            }
        );

        task.file = null;
        task.filePublicId = null;
        task.fileResourceType = null;

        await task.save();

        res.status(200).json({
            success: true,
            message: "File deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// MongoDB Aggregation Pipeline
// Simple language mein, Aggregation ka use database ke data ko process karke useful information nikalne ke liye hota hai


// Isko ek factory ki tarah samjho.

// Data alag-alag stages se pass hota hai:
// 1. $match → Data filter karna.
// 2. $group → Data ko groups mein divide karna.
// 3. $sort → Data sort karna.
// 4. $project → Required fields dikhana.


export const getTaskStats = async (req, res, next) => {
    try {
        const stats = await Task.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id: "$status",
                    total: { $sum: 1 }
                }
            },
            {
                $sort: {
                    total: -1
                }
            },
            {
                $project: {
                    _id: 0,
                    status: "$_id",
                    total: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            stats
        });

    } catch (error) {
        next(error);
    }
};



export const getPriorityStats = async (req, res, next) => {
    try {
        const stats = await Task.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id: "$priority",
                    total: { $sum: 1 }
                }
            },
            {
                $sort: {
                    total: -1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            stats
        });

    } catch (error) {
        next(error);
    }
};