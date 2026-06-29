import { Plus } from "lucide-react";

const BoardsHeader = () => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold text-white">
          Boards
        </h1>

        <p className="mt-2 text-violet-200">
          Manage all your workspaces and projects.
        </p>
      </div>

      <button
        className="
          flex
          items-center
          gap-2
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
        <Plus size={18} />
        New Board
      </button>
    </div>
  );
};

export default BoardsHeader;