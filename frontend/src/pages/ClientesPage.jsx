import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    const loadClientes = async () => {
      const response = await api.get('/clientes');
      setClientes(response.data);
    };
    loadClientes();
  }, []);

  return (
    <PageShell title="Clientes">
      <div className="grid gap-4 md:grid-cols-2">
        {clientes.map((cliente) => (
          <div key={cliente.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-lg font-semibold text-slate-900">{cliente.nombre}</h3>
            <p className="text-sm text-slate-600">Documento: {cliente.documento || 'N/A'}</p>
            <p className="text-sm text-slate-600">Teléfono: {cliente.telefono || 'N/A'}</p>
            <p className="text-sm text-slate-600">Correo: {cliente.correo || 'N/A'}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default ClientesPage;
