import { Star, Users } from "lucide-react";

const BoardCard = ({ board, favorite = false }) => {
  return (
    <div
      className="
        group
        cursor-pointer
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:bg-white/10
        hover:shadow-2xl
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {board.name}
          </h3>

          <p className="mt-2 text-sm text-violet-200">
            {board.tasks} Tasks
          </p>
        </div>

        {favorite && (
          <Star
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />
        )}
      </div>

      <div className="mt-6 flex items-center gap-2 text-violet-200">
        <Users size={18} />
        <span>{board.members} Members</span>
      </div>
    </div>
  );
};

export default BoardCard;