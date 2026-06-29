import {
  DndContext,
  DragOverlay,
  closestCorners,
} from "@dnd-kit/core";

import Column from "./Column";
import TaskCard from "./TaskCard";

import useKanban from "@/hooks/useKanban";

const Board = ({ columns }) => {
  const {
    tasks,
    activeTask,

    handleDragStart,
    handleDragEnd,
  } = useKanban();

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid flex-1 grid-cols-4 gap-6 overflow-x-auto">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter(
              (task) => task.columnId === column.id
            )}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <TaskCard
            task={activeTask}
            overlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default Board;