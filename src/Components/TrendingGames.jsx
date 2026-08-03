const TrendingGames = ({ games }) => {
  return (
    <div className="mt-5">
      <h2 className="text-3xl mb-2 font-bold">Trending Game</h2>

      <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {games.map((game) => (
          <div className="">
            <img
              className="h-67.5 rounded-lg object-cover"
              src={game.background_image}
              alt={game.name}
            />
            <h2>{game.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingGames;
