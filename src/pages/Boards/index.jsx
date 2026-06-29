import DashboardLayout from "@/components/Layout/DashboardLayout";

import {
  BoardsGrid,
  BoardsHeader,
  BoardsSearch,
  FavoriteBoards,
} from "@/components/Boards";

import {
  boards,
  favoriteBoards,
} from "@/data/boards";

const Boards = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <BoardsHeader />

        <FavoriteBoards boards={favoriteBoards} />

        <BoardsGrid boards={boards} />
      </div>
    </DashboardLayout>
  );
};

export default Boards;