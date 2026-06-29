import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import TaskCard from "./TaskCard";

const Column = ({ column, tasks }) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: "column",
    },
  });

  return (
    <div
      ref={setNodeRef}
      className="
        flex
        flex-col
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 p-5">
        <h2 className="font-semibold text-white">
          {column.title}
        </h2>

        <span
          className="
            rounded-full
            bg-white/10
            px-2
            py-1
            text-xs
            text-violet-200
          "
        >
          {tasks.length}
        </span>
      </div>

      {/* Cards */}
      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 space-y-4 p-4 min-h-[150px]">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}
        </div>
      </SortableContext>

      {/* Footer */}
      <button
        className="
          border-t
          border-white/10
          p-4
          text-left
          text-violet-200
          transition
          hover:bg-white/5
          hover:text-white
        "
      >
        + Add Card
      </button>
    </div>
  );
};

export default Column;