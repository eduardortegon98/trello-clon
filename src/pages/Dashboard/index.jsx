import DashboardLayout from "@/components/Layout/DashboardLayout";

import Board from "@/components/Kanban/Board";
import { useState } from "react";

import { columns } from "@/data/columns";
import { tasks } from "@/data/tasks";

const Dashboard = () => {
  const [boardTasks, setBoardTasks] = useState(tasks);

  return (
    <DashboardLayout>
      <div className="flex h-full flex-col">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-4xl font-light text-violet-200">
              Organize your workflow.
            </p>
          </div>

          <button
            className="
              rounded-xl
              bg-violet-600
              px-5
              py-3
              font-semibold
              text-white
              transition
              hover:bg-violet-500
            "
          >
            + New Task
          </button>
        </div>

        <Board columns={columns} tasks={boardTasks} setTasks={setBoardTasks} />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
