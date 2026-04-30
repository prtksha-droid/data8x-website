// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import SolutionsPage from "./pages/SolutionsPage";
import ResponsibleAIPage from "./pages/ResponsibleAIPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import ProductPage from "./pages/ProductPage";
import LearningPage from "./pages/LearningPage";
import BlogPage from "./pages/BlogPage";
import NeuravaPage from "./pages/NeuravaPage";
import BlogDetailPage from "./pages/BlogDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/services" element={<SolutionsPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/product/neurava" element={<NeuravaPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
