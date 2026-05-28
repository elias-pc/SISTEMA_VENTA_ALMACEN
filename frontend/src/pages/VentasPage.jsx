import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const VentasPage = () => {
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    const loadVentas = async () => {
      const response = await api.get('/ventas');
      setVentas(response.data);
    };
    loadVentas();
  }, []);

  return (
    <PageShell title="Ventas">
      <div className="space-y-4">
        {ventas.map((venta) => (
          <div key={venta.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold text-slate-900">Venta #{venta.id}</p>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase text-slate-700">{venta.metodo_pago}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Total: S/ {venta.total}</p>
            <p className="mt-1 text-sm text-slate-500">Fecha: {new Date(venta.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default VentasPage;
