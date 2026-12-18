import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import ScrollToTop from "./components/ScrollToTop.jsx";

const App = lazy(() => import("./App.jsx"));
const Sitemap = lazy(() => import("./pages/Sitemap.jsx"));
const Robots = lazy(() => import("./pages/Robots.jsx"));
const Healthcare = lazy(() => import("./pages/Healthcare.jsx"));
const Finance = lazy(() => import("./pages/Finance.jsx"));
const ManufacturingAndAutomotive = lazy(() => import("./pages/Manufacturing & Automotive.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const EntertainmentAndMedia = lazy(() => import("./pages/Entertainment & Media.jsx"));
const ExploreMorePage = lazy(() => import("./pages-dummy/ExploreMorePage.jsx"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const AIService = lazy(() => import("./pages/AIService"));
const Abc = lazy(() => import("./pages/Abc"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const Innovation = lazy(() => import("./pages/Innovation"));
const Consulting = lazy(() => import("./pages/Consulting"));
const Product = lazy(() => import("./pages/Product"));
const AboutUs = lazy(() => import("./pages/About.jsx"));
const Contact2 = lazy(() => import("./components/Contact2.jsx"));
const ProductDetail = lazy(() => import("./pages/ProductDetail.jsx"));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-[#0b0c1a] text-white flex items-center justify-center text-sm">Loading...</div>}>
        <Routes>
          <Route path="/Home" element={<App />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/ai-consulting" element={<AIService />} />
          <Route path="/healthcareDetails" element={<Healthcare />} />
          <Route path="/" element={<Abc />} />
          <Route path="/components/Contact" element={<Contact />} />
          <Route path="/Contact" element={<Contact2 />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/About" element={<AboutUs />} />
          <Route path="/Innovation" element={<Innovation />} />
          <Route path="/Consulting" element={<Consulting />} />
          <Route path="/product" element={<Product />} />
          <Route path="/financeDetails" element={<Finance />} />
          <Route path="/manufacturingAndAutomotiveDetails" element={<ManufacturingAndAutomotive />} />
          <Route path="/educationDetails" element={<Education />} />
          <Route path="/entertainmentAndMediaDetails" element={<EntertainmentAndMedia />} />
          <Route path="/exploreMore" element={<ExploreMorePage />} />
          <Route path="/sitemap.xml" element={<Sitemap />} />
          <Route path="/robots.txt" element={<Robots />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
);
