"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "next-themes";

export default function DarkModeState() {
  const { setTheme, theme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="cursor-pointer group hover:opacity-80 hover:bg-gray-200 hover:rounded-md p-2 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
      >
        {theme === "dark" ? (
          <Sun className="group-hover:-rotate-12 group-hover:text-black dark:group-hover:text-white transition-colors" />
        ) : (
          <Moon className="group-hover:rotate-10 group-hover:text-black dark:group-hover:text-white transition-colors" />
        )}
      </button>
    </>
  );
}
