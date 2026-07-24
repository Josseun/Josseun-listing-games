import { useEffect, useState } from "react";
import GlobalApi from "../services/GlobalApi";

const GenreList = () => {
  const [genresList, setGenresList] = useState([]);

  const getGenreList = () => {
    GlobalApi.getGenreList.then((res) => {
      setGenresList(res.data.results);
    });
  };

  useEffect(() => {
    getGenreList();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-3 dark:text-white">Genre</h2>

      <div className="flex flex-col">
        {genresList.map((genre) => (
          <div className="flex items-center gap-3 p-2 hover:bg-gray-400 rounded-lg transition-all duration-700 cursor-pointer" key={genre.id}>
            <img className="w-12 h-12 object-cover rounded-lg" src={genre.image_background} alt={genre.name} />
            <p className="text-lg font-bold dark:text-white">{genre.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenreList;
