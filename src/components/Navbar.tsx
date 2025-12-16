import React from "react";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full bg-white shadow z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                <div className="text-xl font-bold">Johan Eriksson</div>
                <div className="space-x-6">
                    {["Home", "About", "Skills", "Projects", "Contact"].map((section) => (
                        <Link
                            key={section}
                            to={section.toLowerCase()}
                            smooth
                            className="cursor-pointer hover:text-blue-500"
                        >
                            {section}
                        </Link>
                    ))}
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
