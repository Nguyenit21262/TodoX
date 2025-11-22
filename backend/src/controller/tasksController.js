import Task from "../models/Task.js"

export const getAllTasks = async (req, res) => {
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks);
    }catch(error){
            console.error("Lỗi khi lấy danh sách công việc:", error);
            res.status(500).json({ message: "Lỗi server" });
    }
}

export const createTasks = async (req, res) => {
    try{
        const {title} =req.body; //lấy dữ liệu từ body
        const task = new Task({title}); //tạo mới 1 công việc
        const newTask = await task.save(); //lưu vào db
        res.status(201).json(newTask);
    }catch(error){
            console.error("Lỗi khi tạo công việc:", error);
            res.status(500).json({ message: "Lỗi server" });
    }
}

export const updateTasks = async (req, res) => {
    try{
        const {title, status,  completeAt} = req.body;
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                status,
                completeAt,
            },
            {
                new: true, //trả về document đã được cập nhật
            }
        );
        if(!updatedTask){
            return res.status(404).json({ message: "Không tìm thấy công việc" });
        }
    }catch(error){
            console.error("Lỗi khi cập nhật công việc:", error);
            res.status(500).json({ message: "Lỗi server" });
    }
}

export const deleteTasks = async (req, res) => {
    try{
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if(!deletedTask){
            return res.status(404).json({ message: "Không tìm thấy công việc" });
        }
        res.status(200).json({ message: "Xóa công việc thành công" });
    }catch(error){
            console.error("Lỗi khi xóa công việc:", error);
            res.status(500).json({ message: "Lỗi server" });
    }
}