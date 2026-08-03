import { useEffect, useState } from "react";
// import GlobalApi from "../services/GlobalApi";

const GenreList = () => {
  const [genresList, setGenresList] = useState([]);
  const [isActive, setIsActive] = useState(0);

  // const getGenreList = () => {
  //   GlobalApi.getGenreList.then((res) => {
  //     setGenresList(res.data.results);
  //   });
  // };

  // useEffect(() => {
  //   getGenreList();
  // }, []);

  useEffect(() => {
    async function getGenreList() {
      try {
        const res = await fetch("/data/genres.json");

        const data = await res.json();
        setGenresList(data.results);
      } catch (error) {
        console.error("RAWG API failed:", error);
      }
    }

    getGenreList();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-3 dark:text-white">Genre</h2>

      <div className="flex flex-col">
        {genresList.map((genre, index) => (
          <div
            onClick={() => setIsActive(index)}
            className={`flex items-center gap-3 p-2 hover:bg-gray-400 rounded-lg transition-all duration-300 ease-out group cursor-pointer ${isActive == index ? "bg-gray-600 dark:bg-gray-500" : null}`}
            key={genre.id}
          >
            <img
              className={`w-12 h-12 object-cover rounded-lg transition-all duration-300 ease-out group-hover:scale-105 ${isActive == index ? "scale-105" : null}`}
              src={genre.image_background}
              alt={genre.name}
            />
            <p
              className={`text-lg dark:text-white group-hover:font-bold font-Outfit ${isActive == index ? "font-bold" : null}`}
            >
              {genre.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenreList;
