import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy loading de páginas principales
const Index = lazy(() => import("./pages/Index"));
const CategoryPage = lazy(() => import("./pages/category/CategoryPage"));
const ItemDetail = lazy(() => import("./pages/ItemDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy loading de páginas admin
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminTipsList = lazy(() => import("./pages/admin/components/AdminTipsList"));
const AdminTipEdit = lazy(() => import("./pages/admin/components/AdminTipEdit"));
const AdminTipCreate = lazy(() => import("./pages/admin/components/AdminTipCreate"));

// Componente de loading
const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
  </div>
);

import ProtectedRoute from "./components/auth/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<Index />} />
            <Route path="/categoria/:categoryId" element={<CategoryPage />} />
            <Route path="/item/:itemId" element={<ItemDetail />} />
            <Route path="/contacto" element={<Contact />} />

            {/* Rutas de administración */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoading />}>
                  <AdminDashboard />
                </Suspense>
              </ProtectedRoute>
            }>
              <Route index element={<AdminTipsList />} />
              <Route path="tips/crear" element={<AdminTipCreate />} />
              <Route path="tips/:tipId/editar" element={<AdminTipEdit />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
