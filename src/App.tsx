import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Rooms from "./components/rooms";
import Experience from "./components/experience";
import Contact from "./components/contact";
import Footer from "./components/footer";
import "./i18n";

const App: React.FC = () => {
    const [isNavbarOpen, setIsNavbarOpen] = useState<boolean>(false);
    const location = useLocation();

    const closeNavbarAndScrollToTop = () => {
        setIsNavbarOpen(false);
        window.scrollTo(0, 0);
    };

    // Scroll to top when route changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="App flex flex-col min-h-screen">
            <Navbar isOpen={isNavbarOpen} setIsOpen={setIsNavbarOpen} />
            <main className="flex-grow bg-gray-50">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/rooms" element={<Rooms />} />
                    <Route path="/experience" element={<Experience />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Home />} />
                </Routes>
            </main>
            <Footer closeNavbarAndScrollToTop={closeNavbarAndScrollToTop} />
        </div>
    );
};

export default App;
