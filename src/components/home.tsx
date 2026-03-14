import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto p-4">
            {/* Hero Section */}
            <div className="hero-section mb-12">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 md:p-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
                        {t("heroTitle")}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-gray-700 max-w-3xl mx-auto">
                        {t("heroSubtitle")}
                    </p>
                    <Link
                        to="/contact"
                        className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
                    >
                        {t("bookNow")}
                    </Link>
                </div>
            </div>

            {/* Quick Links Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {/* About Card */}
                <Link
                    to="/about"
                    className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                    <div className="text-4xl mb-4">🏔️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{t("about")}</h3>
                    <p className="text-gray-600">{t("aboutDescription")}</p>
                    <p className="text-amber-600 font-semibold mt-4">Learn more →</p>
                </Link>

                {/* Rooms Card */}
                <Link
                    to="/rooms"
                    className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                    <div className="text-4xl mb-4">🛏️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{t("rooms")}</h3>
                    <p className="text-gray-600">{t("roomsDescription")}</p>
                    <p className="text-amber-600 font-semibold mt-4">View rooms →</p>
                </Link>

                {/* Experience Card */}
                <Link
                    to="/experience"
                    className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                    <div className="text-4xl mb-4">🍽️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{t("experience")}</h3>
                    <p className="text-gray-600">{t("experienceDescription")}</p>
                    <p className="text-amber-600 font-semibold mt-4">Discover more →</p>
                </Link>
            </div>

            {/* Featured Section */}
            <div className="mt-16 bg-amber-50 rounded-lg p-8 md:p-12">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-800">{t("ourStoryTitle")}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {t("ourStoryText")}
                    </p>
                </div>
            </div>

            {/* CTA Section */}
            <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-lg p-8 md:p-12">
                    <h2 className="text-3xl font-bold mb-4 text-white">{t("heroTitle")}</h2>
                    <p className="text-xl mb-6 text-amber-50 max-w-2xl mx-auto">
                        {t("heroSubtitle")}
                    </p>
                    <Link
                        to="/contact"
                        className="inline-block bg-white hover:bg-gray-100 text-amber-700 font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
                    >
                        {t("bookNow")}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
