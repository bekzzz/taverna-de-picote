import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface FooterProps {
    closeNavbarAndScrollToTop: () => void;
}

const Footer: React.FC<FooterProps> = ({ closeNavbarAndScrollToTop }) => {
    const { t } = useTranslation();
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200">
            <div className="w-full mx-auto max-w-screen-xl p-8">
                {/* Copyright */}
                <div className="text-center mb-8">
                    <span className="text-xl text-gray-600 dark:text-gray-400">
                        © 2026{" "}
                        <Link to="/" className="hover:underline text-amber-700">
                            Taverna de Picote
                        </Link>
                        . {t("allRightsReserved")}
                    </span>
                </div>

                {/* Links organized in rows */}
                <div className="max-w-4xl mx-auto space-y-4">
                    {/* Row 1: About */}
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-lg text-gray-600 dark:text-gray-400">
                        <Link to="/about" className="hover:underline hover:text-amber-700 dark:hover:text-amber-500 transition-colors" onClick={closeNavbarAndScrollToTop}>
                            {t("about")}
                        </Link>
                        <Link to="/rooms" className="hover:underline hover:text-amber-700 dark:hover:text-amber-500 transition-colors" onClick={closeNavbarAndScrollToTop}>
                            {t("rooms")}
                        </Link>
                        <Link to="/experience" className="hover:underline hover:text-amber-700 dark:hover:text-amber-500 transition-colors" onClick={closeNavbarAndScrollToTop}>
                            {t("experience")}
                        </Link>
                    </div>

                    {/* Row 2: Legal */}
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-lg text-gray-600 dark:text-gray-400">
                        <Link to="/privacy-policy" className="hover:underline hover:text-amber-700 dark:hover:text-amber-500 transition-colors" onClick={closeNavbarAndScrollToTop}>
                            {t("privacyPolicy")}
                        </Link>
                        <Link to="/terms-and-conditions" className="hover:underline hover:text-amber-700 dark:hover:text-amber-500 transition-colors" onClick={closeNavbarAndScrollToTop}>
                            {t("termsAndConditions")}
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
