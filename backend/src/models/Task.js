import mongoose from "mongoose";


//schema cua task
const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim : true,
        },

        status:{
            type: String,
            enum:["active", "completed"],
            default: "active",
        },

        completeAt:{
            type: Date,
            default: null,
        }
    },
    {
        timestamps: true, // tự động tạo createdAt và updatedAt
    }
);

//tao model
const Task = mongoose.model("Tasks", taskSchema);

export default Task;