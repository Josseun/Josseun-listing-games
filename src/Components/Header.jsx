import { Icon } from "@iconify/react";
import logo from "/images/logo1.png";
import DarkMode from "../utils/DarkMode";

const Header = () => {
  const { handleToggleSwitch, isOpen } = DarkMode();

  return (
    <div className="flex items-center p-3 bg-slate-300 dark:bg-black">
      <img src={logo} alt="logo" width={60} height={60} />
      <div className="flex bg-slate-200 p-3 w-full items-center mx-5 rounded-full">
        <Icon className="size-6 text-slate-400" icon="lucide:search" />
        <input
          type="search"
          placeholder="Search Games"
          className="bg-transparent outline-none mx-2 w-full"
        />
      </div>
      <button
        onClick={handleToggleSwitch}
        className="bg-slate-300 p-2 rounded-full text-black cursor-pointer hover:text-white hover:bg-gray-600 transition-all"
      >
        <Icon
          className="size-6 transition-all"
          icon={isOpen ? "solar:moon-broken" : "solar:sun-linear"}
        />
      </button>
    </div>
  );
};

export default Header;
