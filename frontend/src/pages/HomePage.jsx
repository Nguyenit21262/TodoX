import AddTask from "@/components/AddTask";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import api from "@/lib/axios";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";


const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]);
  // taskbuffer chứa dữ liệu là các task có trong database

  const [activeTaskCount, setActiveTaskCount] = useState(0);
  const [completeTaskCount, setCompleTaskCount] = useState(0);

  //biến lưu bộ lọc hiện tại(tất cả or hoàn thành or chưa hoàn thành)
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks"); //lấy danh sách mới nhất từ server mỗi lần hàm này được gọi
      setTaskBuffer(res.data.tasks);// gán danh sách cho set để show ra màn
      setActiveTaskCount(res.data.activeCount);
      setCompleTaskCount(res.data.completeCount);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks:", error);
      toast.error("Lỗi xảy ra khi truy xuất tasks");
    }
  };

  const handleTaskChanges = () => {
    fetchTasks();
  };

  //biến

  const filteredTasks = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "completed":
        return task.status === "complete";
      default:
        return true;
    }
  });

  return (
    // https://patterncraft.fun/
    <div className="min-h-screen w-full bg-white relative">
      {/* Teal Glow Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        radial-gradient(125% 125% at 50% 90%, #ffffff 40%, #14b8a6 100%)
      `,
          backgroundSize: "100% 100%",
        }}
      />
      {/* Your Content/Components */}
      {/* thêm relative để hiển thị nội dung component */}

      <div className="container pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6 ">
          {/* đầu trang  */}
          <Header />

          {/* thêm task(nhiệm vụ mới) */}
          <AddTask handleNewTaskAdded={handleTaskChanges} />

          {/* thống kê và bộ lọc */}
          <StatsAndFilters
            filter={filter}
            setFilter={setFilter}
            activeTasksCount={activeTaskCount}
            completeTasksCount={completeTaskCount}
          />

          {/* danh sách nhiệm vụ  */}
          <TaskList filterTasks={filteredTasks} filter={filter} handleTaskChanges ={handleTaskChanges} />

          {/* phân trang danh sách nhiệm vụ và lọc theo date time  */}
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPagination />
            <DateTimeFilter />
          </div>

          {/* chân trang */}
          <Footer
            activeTasksCount={activeTaskCount}
            completedTasksCount={completeTaskCount}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
