import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ComprasPage = () => {
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    const loadCompras = async () => {
      const response = await api.get('/compras');
      setCompras(response.data);
    };
    loadCompras();
  }, []);

  return (
    <PageShell title="Compras">
      <div className="space-y-4">
        {compras.map((compra) => (
          <div key={compra.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold text-slate-900">Compra #{compra.id}</p>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase text-slate-700">{compra.proveedor || 'Proveedor'}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Total: S/ {compra.total}</p>
            <p className="mt-1 text-sm text-slate-500">Fecha: {new Date(compra.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default ComprasPage;
