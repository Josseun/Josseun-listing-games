import { useEffect, useState } from "react";
import GenreList from "../Components/GenreList";
// import GlobalApi from "../services/GlobalApi";
import Banner from "../Components/Banner";
import TrendingGames from "../Components/TrendingGames";
import GamesByGenreId from "../Components/GamesByGenreId";

const Home = () => {
  const [games, setGames] = useState([]);
  const [trendGames, setTrendGames] = useState([]);
  const [bannerGames, setBannerGames] = useState([]);

  // const getAllGamesList = () => {
  //   GlobalApi.getAllGames.then((res) => {
  //     setGames(res.data.results);
  //   });
  // };

  // useEffect(() => {
  //   getAllGamesList();
  // }, []);

  const url = "/data/games.json";

  useEffect(() => {
    const getAllGamesList = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();

        setGames(data.data[2].results);
        setTrendGames(data.data[5].results);
        setBannerGames(data.data[5].results);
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
            <Banner games={bannerGames.slice(0, 5)} />
            <TrendingGames games={trendGames.slice(13, 17)} />
            <GamesByGenreId games={games} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Home;
