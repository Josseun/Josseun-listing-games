const TrendingGames = ({ games }) => {
  return (
    <div className="mt-5 hidden md:block">
      <h2 className="text-3xl mb-2 font-bold">Trending Game</h2>

      <div className=" md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {games.map((game) => (
          <div
            key={game.name}
            className="bg-primary rounded-lg group hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer mt-5 op"
          >
            <img
              className="h-67.5 rounded-t-lg object-cover"
              src={game.background_image}
              alt={game.name}
            />
            <h2 className="text-xl font-bold p-2">{game.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingGames;
