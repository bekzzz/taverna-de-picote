import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const constants = {
    routes: {
        home: "/",
        about: "/about",
        rooms: "/rooms",
        experience: "/experience",
        contact: "/contact",
    },
};

const flags = [
    { code: "pt", emoji: "🇵🇹", label: "Português" },
    { code: "en", emoji: "🇬🇧", label: "English" },
];

const Navbar: React.FC<{
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ isOpen, setIsOpen }) => {
    const [activeLink, setActiveLink] = useState<string>(constants.routes.home);
    const [showFlags, setShowFlags] = useState<boolean>(false);
    const [selectedFlag, setSelectedFlag] = useState<string>("en");
    const location = useLocation();
    const { t, i18n } = useTranslation();

    useEffect(() => {
        setActiveLink(location.pathname);
    }, [location.pathname]);

    useEffect(() => {
        const defaultLanguage = flags.find((flag) => flag.code === i18n.language)?.code || "en";
        setSelectedFlag(defaultLanguage);
    }, [i18n.language]);

    const toggleNavbar = () => {
        setIsOpen(!isOpen);
    };

    const handleFlagClick = (code: string) => {
        setSelectedFlag(code);
        i18n.changeLanguage(code);
        setShowFlags(false);
    };

    return (
        <nav className="bg-amber-600 border-b border-amber-700">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <div className="flex space-x-4">
                    <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <span className="self-center text-2xl font-semibold font-sans whitespace-nowrap text-white">
                            Taverna de Picote
                        </span>
                    </Link>
                </div>
                <button
                    data-collapse-toggle="navbar-default"
                    type="button"
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    aria-controls="navbar-default"
                    aria-expanded={isOpen ? "true" : "false"}
                    onClick={toggleNavbar}
                >
                    <span className="sr-only">Open main menu</span>
                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                    </svg>
                </button>
                <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`} id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
                        <li>
                            <Link
                                to={constants.routes.home}
                                className={`block py-2 px-3 rounded ${
                                    activeLink === constants.routes.home
                                        ? "text-white bg-amber-700 md:bg-transparent md:text-amber-100"
                                        : "text-white hover:bg-amber-700 md:hover:bg-transparent md:hover:text-amber-100"
                                }`}
                            >
                                {t("home")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                to={constants.routes.about}
                                className={`block py-2 px-3 rounded ${
                                    activeLink === constants.routes.about
                                        ? "text-white bg-amber-700 md:bg-transparent md:text-amber-100"
                                        : "text-white hover:bg-amber-700 md:hover:bg-transparent md:hover:text-amber-100"
                                }`}
                            >
                                {t("about")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                to={constants.routes.rooms}
                                className={`block py-2 px-3 rounded ${
                                    activeLink === constants.routes.rooms
                                        ? "text-white bg-amber-700 md:bg-transparent md:text-amber-100"
                                        : "text-white hover:bg-amber-700 md:hover:bg-transparent md:hover:text-amber-100"
                                }`}
                            >
                                {t("rooms")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                to={constants.routes.experience}
                                className={`block py-2 px-3 rounded ${
                                    activeLink === constants.routes.experience
                                        ? "text-white bg-amber-700 md:bg-transparent md:text-amber-100"
                                        : "text-white hover:bg-amber-700 md:hover:bg-transparent md:hover:text-amber-100"
                                }`}
                            >
                                {t("experience")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                to={constants.routes.contact}
                                className={`block py-2 px-3 rounded ${
                                    activeLink === constants.routes.contact
                                        ? "text-white bg-amber-700 md:bg-transparent md:text-amber-100"
                                        : "text-white hover:bg-amber-700 md:hover:bg-transparent md:hover:text-amber-100"
                                }`}
                            >
                                {t("contact")}
                            </Link>
                        </li>
                        <li className="flex items-center justify-center space-x-2">
                            {!showFlags ? (
                                <div className="flex items-center">
                                    <button className="p-1 ml-2 focus:outline-none flex items-center" onClick={() => setShowFlags(true)} aria-label="Select Language">
                                        {flags.find((flag) => flag.code === selectedFlag)?.emoji || "🇬🇧"}
                                    </button>
                                </div>
                            ) : (
                                <div className="flex space-x-2">
                                    {flags.map((flag) => (
                                        <button key={flag.code} className={`p-1 ${i18n.language === flag.code ? "opacity-50" : ""}`} onClick={() => handleFlagClick(flag.code)} aria-label={`Switch to ${flag.label}`}>
                                            {flag.emoji}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
