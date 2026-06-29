import { useMemo, useState } from "react";

import { arrayMove } from "@dnd-kit/sortable";

import { tasks as initialTasks } from "@/data/tasks";

export default function useKanban() {
  const [tasks, setTasks] = useState(initialTasks);

  const [activeTaskId, setActiveTaskId] = useState(null);

  const activeTask = useMemo(() => {
    return tasks.find((task) => task.id === activeTaskId) ?? null;
  }, [activeTaskId, tasks]);

  const handleDragStart = ({ active }) => {
    setActiveTaskId(active.id);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTaskId(null);

    if (!over) return;

    if (active.id === over.id) return;

    const activeTask = tasks.find((task) => task.id === active.id);

    if (!activeTask) return;

    // ¿Se soltó encima de una columna?
    const targetColumn = over.data.current?.type === "column";

    if (targetColumn) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === active.id
            ? {
                ...task,
                columnId: over.id,
              }
            : task
        )
      );

      return;
    }

    // ¿Se soltó encima de otra tarjeta?
    const overTask = tasks.find((task) => task.id === over.id);

    if (!overTask) return;

    const oldIndex = tasks.findIndex((task) => task.id === active.id);

    const newIndex = tasks.findIndex((task) => task.id === over.id);

    const updated = [...tasks];

    updated[oldIndex].columnId = overTask.columnId;

    setTasks(arrayMove(updated, oldIndex, newIndex));
  };

  return {
    tasks,
    activeTask,

    handleDragStart,
    handleDragEnd,
  };
}