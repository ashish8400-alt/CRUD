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
// for single file upload
file: {
    type: String,
    default: null
},

//for multiple files upload
// files: {
//     type: [String],
//     default: []
// },
filePublicId: {
    type: String,
    default: null
},
fileResourceType: {
    type: String,
    default: null
},
    dueDate: {
        type: Date
    }
   } , { timestamps: true });

   // Indexing (Yahan add karo)
taskSchema.index({
    user: 1,
    status: 1
});


const Task = mongoose.model("Task", taskSchema);
export default Task;
    