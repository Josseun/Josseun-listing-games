const GamesByGenreId = ({ games }) => {
  return (
    <div className="mb-10">
      <h2 className="font-bold text-3xl my-5">Popular Games</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-950 dark:text-white">
        {games.map((game) => (
          <div className="bg-primary pb-5 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer">
            <img
              className="w-full h-[80%] rounded-t-xl object-cover"
              src={game.background_image}
              alt={game.name}
            />
            <div className="p-2 text-xl md:text-sm">
              <h2 className="font-bold pb-1">
                {game.name}
                <span
                  className={`${game.metacritic === null ? "" : "p-1 rounded-sm ml-2 text-xs text-green-500 bg-green-100 font-medium"}`}
                >
                  {game.metacritic}
                </span>
              </h2>
              <div className="flex items-center gap-3 font-bold">
                <h2>⭐ {game.rating}</h2>
                <h2>💬 {game.reviews_count}</h2>
                <h2>🔥 {game.suggestions_count}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamesByGenreId;
