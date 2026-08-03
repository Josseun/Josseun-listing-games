import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const Banner = ({ games }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % games.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [games.length]);

  const game = games[currentIndex];

  return (
    <div>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={game.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="w-full absolute bottom-0 p-5 bg-linear-to-t from-slate-900 to-transparent">
            <h2 className="text-2xl text-white font-bold">{game.name}</h2>
            <button className="bg-blue-700 font-bold text-white px-2 py-1 rounded-lg">
              Get Now
            </button>
          </div>
          <img
            src={game.background_image}
            className="w-full md:h-80 object-center rounded-xl"
            alt={game.name}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Banner;
