import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProductosPage from './pages/ProductosPage';
import CategoriasPage from './pages/CategoriasPage';
import ClientesPage from './pages/ClientesPage';
import ProveedoresPage from './pages/ProveedoresPage';
import ComprasPage from './pages/ComprasPage';
import VentasPage from './pages/VentasPage';
import InventarioPage from './pages/InventarioPage';
import CajaPage from './pages/CajaPage';
import ReportesPage from './pages/ReportesPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Routes>
                <Route path="" element={<DashboardPage />} />
                <Route path="productos" element={<ProductosPage />} />
                <Route path="categorias" element={<CategoriasPage />} />
                <Route path="clientes" element={<ClientesPage />} />
                <Route path="proveedores" element={<ProveedoresPage />} />
                <Route path="compras" element={<ComprasPage />} />
                <Route path="ventas" element={<VentasPage />} />
                <Route path="inventario" element={<InventarioPage />} />
                <Route path="caja" element={<CajaPage />} />
                <Route path="reportes" element={<ReportesPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
