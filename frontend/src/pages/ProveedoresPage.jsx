import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ProveedoresPage = () => {
  const [proveedores, setProveedores] = useState([]);

  useEffect(() => {
    const loadProveedores = async () => {
      const response = await api.get('/proveedores');
      setProveedores(response.data);
    };
    loadProveedores();
  }, []);

  return (
    <PageShell title="Proveedores">
      <div className="grid gap-4 md:grid-cols-2">
        {proveedores.map((proveedor) => (
          <div key={proveedor.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-lg font-semibold text-slate-900">{proveedor.nombre}</h3>
            <p className="text-sm text-slate-600">RUC: {proveedor.ruc || 'N/A'}</p>
            <p className="text-sm text-slate-600">Teléfono: {proveedor.telefono || 'N/A'}</p>
            <p className="text-sm text-slate-600">Correo: {proveedor.correo || 'N/A'}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default ProveedoresPage;
