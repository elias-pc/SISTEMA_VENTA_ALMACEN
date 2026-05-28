import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const CategoriasPage = () => {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    const loadCategorias = async () => {
      const response = await api.get('/categorias');
      setCategorias(response.data);
    };

    loadCategorias();
  }, []);

  return (
    <PageShell title="Categorías">
      <ul className="space-y-3">
        {categorias.map((categoria) => (
          <li key={categoria.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-lg font-semibold text-slate-900">{categoria.nombre}</p>
            <p className="text-sm text-slate-600">{categoria.descripcion || 'Sin descripción'}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
};

export default CategoriasPage;
