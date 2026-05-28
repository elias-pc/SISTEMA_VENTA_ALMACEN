import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const CajaPage = () => {
  const [cajas, setCajas] = useState([]);

  useEffect(() => {
    const loadCaja = async () => {
      const response = await api.get('/caja');
      setCajas(response.data);
    };
    loadCaja();
  }, []);

  return (
    <PageShell title="Caja">
      <div className="space-y-4">
        {cajas.map((caja) => (
          <div key={caja.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold text-slate-900">Caja #{caja.id}</p>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs uppercase text-slate-700">{caja.estado}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Inicio: S/ {caja.monto_inicial}</p>
            <p className="mt-1 text-sm text-slate-600">Cierre: {caja.monto_final ? `S/ ${caja.monto_final}` : 'Pendiente'}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default CajaPage;
