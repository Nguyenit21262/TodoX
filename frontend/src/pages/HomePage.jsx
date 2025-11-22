import AddTask from "@/components/AddTask";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";

const HomePage = () => {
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
          <AddTask />

          {/* thống kê và bộ lọc */}
          <StatsAndFilters />

          {/* danh sách nhiệm vụ  */}
          <TaskList />

          {/* phân trang danh sách nhiệm vụ và lọc theo date time  */}
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPagination />
            <DateTimeFilter />
          </div>

          {/* chân trang */}
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
