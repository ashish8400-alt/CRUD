import Task from "../models/task.model.js";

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


export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
    user: req.user.id
});

        res.status(200).json({
            success: true,
            totalTasks: tasks.length,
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


