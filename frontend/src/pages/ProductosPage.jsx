import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const loadProductos = async () => {
      const response = await api.get('/productos');
      setProductos(response.data);
    };

    loadProductos();
  }, []);

  return (
    <PageShell title="Productos">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio venta</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td className="px-4 py-3">{producto.id}</td>
                <td className="px-4 py-3">{producto.nombre}</td>
                <td className="px-4 py-3">{producto.categoria_nombre || 'Sin categoría'}</td>
                <td className="px-4 py-3">S/ {producto.precio_venta}</td>
                <td className="px-4 py-3">{producto.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
};

export default ProductosPage;
