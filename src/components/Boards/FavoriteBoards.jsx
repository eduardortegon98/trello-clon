import BoardCard from "./BoardCard";

const FavoriteBoards = ({ boards }) => {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">
        ⭐ Favorites
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {boards.map((board) => (
          <BoardCard
            key={board.id}
            board={board}
            favorite
          />
        ))}
      </div>
    </section>
  );
};

export default FavoriteBoards;