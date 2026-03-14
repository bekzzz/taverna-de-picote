import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const Contact: React.FC = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to your backend or email service
        console.log("Form submitted:", formData);
        setSubmitted(true);
    };

    const handleSendAnother = () => {
        setFormData({ name: "", email: "", message: "" });
        setSubmitted(false);
    };

    if (submitted) {
        return (
            <div className="container mx-auto p-4">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                        <div className="text-6xl mb-4">✅</div>
                        <h1 className="text-3xl font-bold mb-4 text-green-800">
                            {t("successTitle")}
                        </h1>
                        <p className="text-lg text-green-700 mb-6">
                            {t("successMessage")}
                        </p>
                        <button
                            onClick={handleSendAnother}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition-colors duration-200"
                        >
                            {t("sendAnother")}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
                    {t("contactTitle")}
                </h1>
                <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
                    {t("contactSubtitle")}
                </p>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
                <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <p className="text-gray-600 mb-6 text-center">
                        {t("contactDescription")}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                {t("yourName")}
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                                placeholder={t("yourName")}
                            />
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                {t("yourEmail")}
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                                placeholder={t("emailPlaceholder")}
                            />
                        </div>

                        {/* Message Field */}
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                {t("yourMessage")}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                required
                                rows={6}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition resize-none"
                                placeholder={t("messagePlaceholder")}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-lg"
                        >
                            {t("sendMessage")}
                        </button>
                    </form>
                </div>

                {/* Additional Contact Info */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-amber-50 rounded-lg p-6 text-center">
                        <div className="text-3xl mb-2">📍</div>
                        <h3 className="font-bold text-gray-800 mb-2">Location</h3>
                        <p className="text-gray-600 text-sm">Picote, Miranda do Douro</p>
                        <p className="text-gray-600 text-sm">Portugal</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-6 text-center">
                        <div className="text-3xl mb-2">📧</div>
                        <h3 className="font-bold text-gray-800 mb-2">Email</h3>
                        <p className="text-gray-600 text-sm">info@tavernadepicote.com</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-6 text-center">
                        <div className="text-3xl mb-2">📞</div>
                        <h3 className="font-bold text-gray-800 mb-2">Phone</h3>
                        <p className="text-gray-600 text-sm">+351 XXX XXX XXX</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
