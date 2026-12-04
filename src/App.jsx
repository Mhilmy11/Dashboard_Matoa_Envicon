import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import ProtectedRoute from "./components/auth/ProtectedRoute";

import LoginPage from "./pages/auth/LoginPage";
import DashboardPage from "./pages/dashboard/DashboardPage";

import ArticlesPage from "./pages/dashboard/ArticlesPage";
import ArticleFormPage from "./pages/dashboard/ArticleFormPage";
import ArticlePreviewPage from "./pages/dashboard/ArticlePreviewPage";

import ClientsPage from "./pages/dashboard/ClientsPage";
import ClientFormPage from "./pages/dashboard/ClientFormPage";

import ServicesPage from "./pages/dashboard/services/ServicesPage";
import ServiceFormPage from "./pages/dashboard/services/ServiceFormPage";
import ServiceDetailPage from "./pages/dashboard/services/ServiceDetailPage";
import ProductFormPage from "./pages/dashboard/services/ProductFormPage";

import TestimonialsPage from "./pages/dashboard/TestimonialsPage";
import TestimonialFormPage from "./pages/dashboard/TestimonialFormPage";

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />

        <Route path="/dashboard/articles" element={<ArticlesPage />} />
        <Route
          path="/dashboard/articles/create"
          element={<ArticleFormPage />}
        />
        <Route
          path="/dashboard/articles/edit/:id"
          element={<ArticleFormPage />}
        />
        <Route
          path="/dashboard/articles/:id"
          element={<ArticlePreviewPage />}
        />

        <Route path="/dashboard/clients" element={<ClientsPage />} />
        <Route path="/dashboard/clients/create" element={<ClientFormPage />} />
        <Route
          path="/dashboard/clients/edit/:id"
          element={<ClientFormPage />}
        />

        <Route path="/dashboard/services" element={<ServicesPage />} />
        <Route
          path="/dashboard/services/create"
          element={<ServiceFormPage />}
        />
        <Route
          path="/dashboard/services/edit/:serviceSlug"
          element={<ServiceFormPage />}
        />
        <Route
          path="/dashboard/services/:serviceSlug"
          element={<ServiceDetailPage />}
        />
        <Route
          path="/dashboard/services/:serviceSlug/products/create"
          element={<ProductFormPage />}
        />
        <Route
          path="/dashboard/services/:serviceSlug/products/edit/:productSlug"
          element={<ProductFormPage />}
        />

        <Route path="/dashboard/testimonials" element={<TestimonialsPage />} />
        <Route
          path="/dashboard/testimonials/create"
          element={<TestimonialFormPage />}
        />
        <Route
          path="/dashboard/testimonials/edit/:id"
          element={<TestimonialFormPage />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
      />
    </Routes>
  );
};

export default App;
