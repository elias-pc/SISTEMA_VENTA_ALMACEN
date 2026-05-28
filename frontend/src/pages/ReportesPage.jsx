import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ReportesPage = () => {
  const [ventas, setVentas] = useState([]);
  const [inventario, setInventario] = useState([]);
  const [caja, setCaja] = useState([]);

  useEffect(() => {
    const loadReports = async () => {
      const [ventasRes, inventarioRes, cajaRes] = await Promise.all([
        api.get('/reportes/ventas'),
        api.get('/reportes/inventario'),
        api.get('/reportes/caja')
      ]);
      setVentas(ventasRes.data);
      setInventario(inventarioRes.data);
      setCaja(cajaRes.data);
    };
    loadReports();
  }, []);

  return (
    <PageShell title="Reportes">
      <section className="space-y-6">
        <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Ventas</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {ventas.slice(0, 4).map((item) => (
              <div key={item.fecha} className="rounded-3xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">{new Date(item.fecha).toLocaleDateString()}</p>
                <p className="mt-2 text-2xl font-semibold">S/ {item.total_ventas}</p>
                <p className="text-sm text-slate-600">Ventas: {item.ventas}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Inventario</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {inventario.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">{item.nombre}</p>
                <p className="text-sm text-slate-600">Stock: {item.stock}</p>
                <p className="text-sm text-slate-500">Mínimo: {item.stock_minimo}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Caja</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {caja.slice(0, 4).map((item) => (
              <div key={item.descripcion + item.created_at} className="rounded-3xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">{item.tipo}</p>
                <p className="text-sm text-slate-600">Monto: S/ {item.monto}</p>
                <p className="text-sm text-slate-500">{new Date(item.created_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default ReportesPage;
