import React from "react";
import { useTranslation } from "react-i18next";

const About: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="container mx-auto p-4">
            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
                    {t("aboutTitle")}
                </h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    {t("aboutSubtitle")}
                </p>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto">
                {/* About Description */}
                <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {t("aboutDescription")}
                    </p>
                </div>

                {/* Our Story */}
                <div className="bg-amber-50 rounded-lg p-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                        {t("ourStoryTitle")}
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {t("ourStoryText")}
                    </p>
                </div>

                {/* Location Info */}
                <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">
                        Discover Picote
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        Located in the stunning region of Miranda do Douro, Picote offers breathtaking views of the Douro River and the surrounding landscapes. Our village is a gateway to authentic Portuguese culture and natural beauty.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Whether you're seeking a peaceful retreat or an adventure in nature, Picote provides the perfect setting for your weekend getaway.
                    </p>
                </div>

                {/* Why Choose Us */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <div className="text-3xl mb-3">🍷</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Authentic Experience</h3>
                        <p className="text-gray-600">Immerse yourself in genuine Portuguese hospitality and traditions.</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <div className="text-3xl mb-3">🌄</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Stunning Views</h3>
                        <p className="text-gray-600">Wake up to breathtaking vistas of the Douro River and mountains.</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <div className="text-3xl mb-3">🍽️</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Traditional Cuisine</h3>
                        <p className="text-gray-600">Savor authentic Portuguese dishes made with love and local ingredients.</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <div className="text-3xl mb-3">🏠</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Comfortable Stay</h3>
                        <p className="text-gray-600">Relax in our cozy rooms equipped with modern amenities.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
