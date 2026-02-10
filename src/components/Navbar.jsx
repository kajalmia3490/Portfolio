import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { MdOutlineDeveloperMode } from "react-icons/md";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="fixed w-full bg-darkBg/90 backdrop-blur-md z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}
                <h1 className="text-3xl font-bold text-primary flex items-center"><MdOutlineDeveloperMode /> <label className="text-xl">KAJAL.dev</label></h1>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-6">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="hover:text-primary transition"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white focus:outline-none"
                    >
                        {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
                    </button>
                </div>

            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-darkBg/95 backdrop-blur-md px-6 py-4 space-y-4">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="block text-gray-300 hover:text-primary text-lg transition"
                            onClick={() => setIsOpen(false)} // close menu on click
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
