import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const TaskCard = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: task.id,
    });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="
    cursor-pointer
    rounded-xl
    border
    border-white/10
    bg-white/10
    p-4
    transition-all
    duration-300
    hover:-translate-y-1
    hover:bg-white/15
    hover:shadow-xl
  "
    >
      <h3 className="font-medium text-white">{task.title}</h3>

      <p className="mt-2 text-sm text-violet-200">{task.description}</p>
    </div>
  );
};

export default TaskCard;
