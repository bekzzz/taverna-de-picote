import React from "react";
import { useTranslation } from "react-i18next";

const Experience: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto p-4">
            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
                    {t("experienceTitle")}
                </h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    {t("experienceSubtitle")}
                </p>
            </div>

            {/* Main Description */}
            <div className="max-w-4xl mx-auto mb-12">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {t("experienceDescription")}
                    </p>
                </div>
            </div>

            {/* Menu Highlights */}
            <div className="max-w-4xl mx-auto mb-12">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                    {t("menuHighlights")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border border-amber-200 rounded-lg p-6 flex items-start space-x-4">
                        <div className="text-4xl">🧀</div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-2">{t("highlight1")}</h3>
                            <p className="text-gray-600">Start with traditional Portuguese cheeses and cured meats from the region.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-lg p-6 flex items-start space-x-4">
                        <div className="text-4xl">🥬</div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-2">{t("highlight2")}</h3>
                            <p className="text-gray-600">Fresh ingredients sourced from local farmers and producers.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-lg p-6 flex items-start space-x-4">
                        <div className="text-4xl">🍖</div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-2">{t("highlight3")}</h3>
                            <p className="text-gray-600">Authentic regional dishes prepared with time-honored recipes.</p>
                        </div>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-lg p-6 flex items-start space-x-4">
                        <div className="text-4xl">🍰</div>
                        <div>
                            <h3 className="font-bold text-gray-800 mb-2">{t("highlight4")}</h3>
                            <p className="text-gray-600">Homemade desserts crafted with love and local traditions.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Experience */}
            <div className="max-w-4xl mx-auto">
                <div className="bg-amber-600 rounded-lg p-8 text-white">
                    <h2 className="text-2xl font-bold mb-4">A Saturday to Remember</h2>
                    <p className="text-lg leading-relaxed mb-4">
                        Our Saturday dinner is more than just a meal – it's a gathering of friends, family, and travelers coming together to share stories, laughter, and incredible food.
                    </p>
                    <p className="text-lg leading-relaxed mb-4">
                        As the sun sets over Picote, the aroma of traditional Portuguese cooking fills our taverna. Take your seat at our communal table and prepare for an evening of culinary delights.
                    </p>
                    <p className="text-lg leading-relaxed">
                        Each dish tells a story of our region, our culture, and our passion for hospitality. From the first appetizer to the last sweet bite, you'll taste the authenticity and love that goes into every recipe.
                    </p>
                </div>
            </div>

            {/* What to Expect */}
            <div className="mt-12 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                    What to Expect
                </h2>
                <div className="space-y-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4">
                        <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center text-amber-700 font-bold flex-shrink-0">
                            1
                        </div>
                        <p className="text-gray-700">Welcome drinks and appetizers to start the evening</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4">
                        <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center text-amber-700 font-bold flex-shrink-0">
                            2
                        </div>
                        <p className="text-gray-700">Multiple courses featuring regional specialties</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4">
                        <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center text-amber-700 font-bold flex-shrink-0">
                            3
                        </div>
                        <p className="text-gray-700">Local wines and traditional beverages</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4">
                        <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center text-amber-700 font-bold flex-shrink-0">
                            4
                        </div>
                        <p className="text-gray-700">Warm hospitality and stories about Picote</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4">
                        <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center text-amber-700 font-bold flex-shrink-0">
                            5
                        </div>
                        <p className="text-gray-700">Homemade desserts to end the night perfectly</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Experience;
