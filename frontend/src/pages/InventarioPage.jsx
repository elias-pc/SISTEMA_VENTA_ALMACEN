import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const InventarioPage = () => {
  const [movimientos, setMovimientos] = useState([]);

  useEffect(() => {
    const loadInventario = async () => {
      const response = await api.get('/inventario');
      setMovimientos(response.data);
    };
    loadInventario();
  }, []);

  return (
    <PageShell title="Inventario">
      <div className="space-y-4">
        {movimientos.map((mov) => (
          <div key={mov.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold text-slate-900">Movimiento #{mov.id}</p>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase text-slate-700">{mov.tipo}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Producto: {mov.producto || 'N/A'}</p>
            <p className="mt-1 text-sm text-slate-500">Cantidad: {mov.cantidad}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default InventarioPage;
