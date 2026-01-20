import { useState, useEffect } from "react";

import { Navigation } from "./components/Navigation";
import Footer from "./components/Footer";

import HomePage from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ServicesPage } from "./components/ServicesPage";
import ContactPage from "./components/ContactPage";

type Page = "home" | "about" | "services" | "contact";

export default function App() {
  // 🔹 default page (change if needed)
  const [currentPage, setCurrentPage] = useState<Page>("about");

  // 🔹 page change zala ki top la scroll
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;

      case "about":
        return <AboutPage onNavigate={handleNavigate} />;

      case "services":
        return <ServicesPage onNavigate={handleNavigate} />;

      case "contact":
        return <ContactPage onNavigate={handleNavigate} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* PAGE CONTENT */}
      <main>{renderPage()}</main>

      {/* FOOTER */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
