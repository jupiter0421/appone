import React, { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
    const [dark, setDark] = useState<boolean>(() => {
        return localStorage.getItem("theme") === "dark";
    })

    useEffect(() => {
        const root = window.document.documentElement;
        if (dark) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [dark])

    return (
        <button onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
        >
            {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
    )
}

export default ThemeToggle;

