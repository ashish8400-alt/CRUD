import Task from "../models/task.model.js";
import cloudinary from "../config/cloudinary.js";
import { unlink } from "node:fs/promises";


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
        
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

         // Filtering
        const { status, priority } = req.query;

        const filter = {
            user: req.user.id
        };

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }


        const tasks = await Task.find(
            // {user: req.user.id}
             filter )
     .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit);

        const totalTasks = await Task.countDocuments(
            // {user: req.user.id}
             filter
        );

        //Searching
        const { search } = req.query;
        if (search) {
    filter.title = {
        $regex: search,
        $options: "i"
    };
}


        res.status(200).json({
            success: true,
            totalTasks,
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            tasks
        });

    } catch (error) {
        next(error);
    }
};




export const getSingleTask = async (req, res) => {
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



export const updateTask = async (req, res) => {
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



export const deleteTask = async (req, res) => {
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