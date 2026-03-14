import React from "react";
import { useTranslation } from "react-i18next";

const Rooms: React.FC = () => {
    const { t } = useTranslation();

    // Sample room data - you can customize this later
    const rooms = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        name: `Room ${i + 1}`,
        description: "Comfortable room with stunning views of the Douro River valley.",
    }));

    return (
        <div className="container mx-auto p-4">
            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
                    {t("roomsTitle")}
                </h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    {t("roomsSubtitle")}
                </p>
            </div>

            {/* Room Features */}
            <div className="max-w-4xl mx-auto mb-12">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                    {t("roomFeatures")}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-2">🚿</div>
                        <p className="text-sm text-gray-700">{t("feature1")}</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-2">❄️</div>
                        <p className="text-sm text-gray-700">{t("feature2")}</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-2">📶</div>
                        <p className="text-sm text-gray-700">{t("feature3")}</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-2">🏔️</div>
                        <p className="text-sm text-gray-700">{t("feature4")}</p>
                    </div>
                </div>
            </div>

            {/* Rooms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {rooms.map((room) => (
                    <div key={room.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
                        {/* Room Image Placeholder */}
                        <div className="bg-gradient-to-br from-amber-100 to-orange-100 h-48 flex items-center justify-center">
                            <span className="text-6xl">🛏️</span>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-gray-800">{room.name}</h3>
                            <p className="text-gray-600 mb-4">{room.description}</p>
                            <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200">
                                {t("bookNow")}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Additional Info */}
            <div className="mt-16 max-w-4xl mx-auto">
                <div className="bg-amber-50 rounded-lg p-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                        Your Comfort Matters
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        Each of our 10 rooms is thoughtfully designed to provide a peaceful retreat after a day of exploration. Sink into comfortable beds, enjoy modern amenities, and wake up to stunning views of the Picote landscape.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Whether you're traveling solo, as a couple, or with family, we have the perfect room for your stay.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Rooms;
