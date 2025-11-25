import Task from "../models/Task.js"

export const getAllTasks = async (req, res) => {
    try{

        // //nếu chạy 3 query này sẽ khá tốn thời gian nên cần giải pháp cho việc 3 nhiệm vụ này chạy cùng lúc
        // const tasks = await Task.find().sort({createAt: -1});//lấy các nhiệm vụ và sắp sếp(lọc)
        // const activeCount = await Task.countDocuments({status: "active"}); //đếm số nhiệm vụ chưa làm(lọc)
        // const completedCount = await Task.countDocuments({status:"complete"})//đếm số nhiệm vụ hoàn thành(lọc)

        //giải pháp là dùng aggregation pipeline để chạy nhiều việc cùng lúc
        const result = await Task.aggregate([
            {
                $facet:{
                    tasks:[{$sort: {createdAt:-1}}],//pipeline 1
                    activeCount:[{$match: {status:"active"}} ,{$count:"count"}],//pipeline2
                    completeCount:[{$match: {status:"complete"}} ,{$count:"count"}],//pipeline3
                }
            }
        ]);

        //facet luôn trả về 1 mảng với duy nhất 1 phần tử
        const tasks = result[0].tasks;
        const activeCount = result[0].activeCount[0]?.count || 0;
        const completeCount = result[0].completeCount[0]?.count || 0;

        res.status(200).json({tasks, activeCount, completeCount});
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