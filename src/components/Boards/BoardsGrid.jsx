import BoardCard from "./BoardCard";

const BoardsGrid = ({ boards }) => {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">
        All Boards
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {boards.map((board) => (
          <BoardCard
            key={board.id}
            board={board}
          />
        ))}
      </div>
    </section>
  );
};

export default BoardsGrid;