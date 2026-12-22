import mongoose from "mongoose";



const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
         description: {
        type: String
    },
    status: {
        type: String,
        enum: ["pending", "completed"],
        default: "pending"
    },
     priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "low"
    },
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
},
file: {
    type: String,
    default: null
},
    dueDate: {
        type: Date
    }
   } , { timestamps: true });


const Task = mongoose.model("Task", taskSchema);
export default Task;
    