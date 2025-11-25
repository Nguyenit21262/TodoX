import React, { useState } from "react";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Calendar,
  CheckCircle2,
  Circle,
  SquarePen,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { handler } from "tailwindcss-animate";
import api from "@/lib/axios";

const TaskCard = ({ task, index, handleTaskChanges }) => {
  const [isEditting, setIsEditting] = useState(false); // hiện thị ô input để sửa task
  const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || ""); // lưu tiêu đề task khi sửa

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success("Xóa task thành công");
      handleTaskChanges();
    } catch (error) {
      console.error("Lỗi xảy ra khi xóa task:", error);
      toast.error("Lỗi xảy ra khi xóa task");
    }
  };

  const updateTask = async () => {
    try {
      setIsEditting(false);
      await api.put(`/tasks/${task._id}`, {
        title: updateTaskTitle, // khi dùng method put thì phải truyền vào toàn bộ object, không chỉ title
      });
      toast.success(`Nhiệm vụ đã đổi thành ${updateTaskTitle}`);
      handleTaskChanges();
    } catch (error) {
      console.error("Lỗi xảy ra khi update task.", error);
      toast.error("Lỗi xảy ra khi cập nhập nhiệm vụ.");
    }
  };

  const toggleTaskStatus = async () => {
    try {
      if (task.status === "active") {
        await api.put(`/tasks/${task._id}`, { status: "complete" , completedAt: new Date().toISOString, });
      toast.success(`${task.title} đã được đánh dấu là hoàn thành`);
    } else {
        await api.put(`/tasks/${task._id}`, { status: "active", completedAt: null });
    }
      handleTaskChanges();
    } catch (error) {
      console.error("Lỗi xảy ra khi cập nhật trạng thái task:", error);
      toast.error("Lỗi xảy ra khi cập nhật trạng thái task");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      updateTask();
    }
  };

  return (
    <Card
      className={cn(
        "p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4">
        {/* nut tron */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "flex-shrink-0 size-8 rounded-full transition-all duration-200",
            task.status === `complete`
              ? "text-success hover:text-success/80"
              : "text-muted-foreground hover:text-primary"
          )}
          onClick = {toggleTaskStatus}
        >
          {task.status === "complete" ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <Circle className="size-5" />
          )}
        </Button>

        {/* hiển thị hoặc chỉnh sửa tiêu đề */}
        <div className="flex-1 min-w-0">
          {isEditting ? (
            <Input
              placeholder="Cần phải làm gì?"
              className="flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
              type="text"
              value={updateTaskTitle}
              onChange={(e) => setUpdateTaskTitle(e.target.value)}
              onKeyPress={handleKeyPress}
              onBlur={() => {
                setIsEditting(false);
                setUpdateTaskTitle(task.title || "");
              }}
            />
          ) : (
            <p
              className={cn(
                "text-base transition-all duration-200 ",
                task.status === "complete"
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              )}
            >
              {task.title}
            </p>
          )}

          {/* ngày tạo và ngày hoàn thành */}
          <div className=" flex items-center gap-2 mt-1">
            <Calendar className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {new Date(task.createAt).toLocaleString()}
            </span>
            {task.completedAt && (
              <>
                <span className="text-xs text-muted-foreground"> - </span>
                <Calendar className="size-3 text-muted-foreground" />
                <span className=" text-xs text-muted-foreground">
                  {new Date(task.completedAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>

        {/* ngày tạo và ngày hoàn thành
        <div className=" flex items-center gap-2 mt-1">
            <Calendar className="size-3 text-muted-foreground"/>
            <span className="text-xs text-muted-foreground">
                {new Date(task.createAt).toLocaleString()}
            </span>
            {task.comletedAt &&(
                <>
                <span className="text-xs text-muted-foreground"> - </span>
                <Calendar className="size-3 text-muted-foreground"/>
                <span className=" text-xs text-muted-foreground">
                    {new Date(task.completedAt).toLocaleString()}

                </span>
                </>
            )}
        </div> */}

        {/* nút chỉnh và nút xóa */}
        <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
          {/* edit button */}
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={() => {
              setIsEditting(true);
              setUpdateTaskTitle(task.title || "");
            }}
          >
            <SquarePen className="size-4" />
          </Button>

          {/* delete button */}
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteTask(task._id)}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
