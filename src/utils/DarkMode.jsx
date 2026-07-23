import { useState, useEffect } from "react";

const applyTheme = (dark) => {
  if (dark) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

const DarkMode = () => {
  const [isOpen, setIsOpen] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    applyTheme(isOpen);
  }, []);

  const handleToggleSwitch = () => {
    const newValue = !isOpen;
    applyTheme(newValue);
    localStorage.setItem("theme", newValue ? "dark" : "light");
    setIsOpen(newValue);
  };

  return { handleToggleSwitch, isOpen };
};

export default DarkMode;
