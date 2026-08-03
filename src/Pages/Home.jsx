import { useEffect, useState } from "react";
import GenreList from "../Components/GenreList";
// import GlobalApi from "../services/GlobalApi";
import Banner from "../Components/Banner";
import TrendingGames from "../Components/TrendingGames";

const Home = () => {
  const [games, setGames] = useState([]);

  // const getAllGamesList = () => {
  //   GlobalApi.getAllGames.then((res) => {
  //     setGames(res.data.results);
  //   });
  // };

  // useEffect(() => {
  //   getAllGamesList();
  // }, []);

  useEffect(() => {
    const getAllGamesList = async () => {
      try {
        const res = await fetch("/data/games.json");
        const data = await res.json();

        setGames(data.data[2].results);
      } catch (error) {
        console.error("RAWG API failed:", error);
      }
    };

    getAllGamesList();
  });

  return (
    <div className="grid grid-cols-4 px-5">
      <div className="hidden md:block">
        <GenreList />
      </div>
      <div className="col-span-4 md:col-span-3 pt-3 dark:text-white">
        {games?.length > 0 ? (
          <div>
            <Banner games={games.slice(0, 5)} />
            <TrendingGames games={games.slice(13, 17)} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Home;
