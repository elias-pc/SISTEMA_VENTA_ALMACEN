import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio_compra: '',
    precio_venta: '',
    stock: '',
    stock_minimo: '',
    categoria_id: ''
  });

  const loadProductos = async () => {
    try {
      const response = await api.get('/productos');
      setProductos(response.data);
    } catch (err) {
      console.error('Error cargando productos:', err);
    }
  };

  const loadCategorias = async () => {
    try {
      const response = await api.get('/categorias');
      setCategorias(response.data);
    } catch (err) {
      console.error('Error cargando categorías:', err);
    }
  };

  useEffect(() => {
    loadProductos();
    loadCategorias();
  }, []);

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      precio_compra: '',
      precio_venta: '',
      stock: '',
      stock_minimo: '',
      categoria_id: ''
    });
    setEditingId(null);
    setError('');
  };

  const openNewProductModal = () => {
    resetForm();
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.nombre || !formData.precio_venta || formData.stock === '' || !formData.categoria_id) {
      setError('Nombre, categoría, precio de venta y stock son obligatorios');
      setLoading(false);
      return;
    }

    const payload = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio_compra: parseFloat(formData.precio_compra) || 0,
      precio_venta: parseFloat(formData.precio_venta) || 0,
      stock: parseInt(formData.stock, 10) || 0,
      stock_minimo: parseInt(formData.stock_minimo, 10) || 0,
      categoria_id: parseInt(formData.categoria_id, 10),
      imagen: '',
      estado: 1
    };

    try {
      if (editingId) {
        await api.put(`/productos/${editingId}`, payload);
      } else {
        await api.post('/productos', payload);
      }
      await loadProductos();
      setShowModal(false);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el producto');
      console.error('Error guardando producto:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (producto) => {
    setFormData({
      nombre: producto.nombre || '',
      descripcion: producto.descripcion || '',
      precio_compra: producto.precio_compra ?? '',
      precio_venta: producto.precio_venta ?? '',
      stock: producto.stock ?? '',
      stock_minimo: producto.stock_minimo ?? '',
      categoria_id: producto.categoria_id ?? ''
    });
    setEditingId(producto.id);
    setShowModal(true);
  };

  return (
    <PageShell title="Productos">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Productos</h3>
          <p className="text-sm text-slate-500">Agregar o actualizar productos y stock.</p>
        </div>
        <button
          onClick={openNewProductModal}
          className="rounded-lg bg-blue-600 px-6 py-2 text-white font-semibold hover:bg-blue-700 transition"
        >
          + Agregar Producto
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
                <p className="text-sm text-slate-500">{editingId ? 'Modifica el stock y los datos del producto.' : 'Registra un nuevo producto con código automático.'}</p>
              </div>
              <button
                type="button"
                onClick={() => { setShowModal(false); resetForm(); }}
                className="rounded-full bg-slate-100 px-3 py-2 text-slate-700 hover:bg-slate-200"
              >
                Cerrar
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-red-100 p-4 text-sm text-red-700">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1">Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Nombre del producto"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1">Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Descripción breve"
                  rows={3}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1">Categoría *</label>
                <select
                  name="categoria_id"
                  value={formData.categoria_id}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Seleccione una categoría</option>
                  {categorias.map((categoria) => (
                    <option key={categoria.id} value={categoria.id}>
                      {categoria.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Precio compra</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="precio_compra"
                  value={formData.precio_compra}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Precio venta *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="precio_venta"
                  value={formData.precio_venta}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Stock *</label>
                <input
                  type="number"
                  min="0"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Stock mínimo</label>
                <input
                  type="number"
                  min="0"
                  name="stock_minimo"
                  value={formData.stock_minimo}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); resetForm(); }}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 text-slate-700 font-semibold hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Guardando...' : 'Guardar producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3">Código</th>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio venta</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td className="px-4 py-3">{producto.codigo}</td>
                <td className="px-4 py-3">{producto.nombre}</td>
                <td className="px-4 py-3">{producto.categoria_nombre || 'Sin categoría'}</td>
                <td className="px-4 py-3">S/ {producto.precio_venta}</td>
                <td className="px-4 py-3">{producto.stock}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(producto)}
                    className="rounded bg-amber-500 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-amber-400"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
};

export default ProductosPage;
