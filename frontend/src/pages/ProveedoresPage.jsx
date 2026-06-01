import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const ProveedoresPage = () => {
  const [proveedores, setProveedores] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    ruc: '',
    telefono: '',
    direccion: '',
    correo: '',
    rubro: ''
  });

  const loadProveedores = async () => {
    try {
      const response = await api.get('/proveedores');
      setProveedores(response.data);
    } catch (err) {
      console.error('Error cargando proveedores:', err);
    }
  };

  useEffect(() => {
    loadProveedores();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!formData.nombre || !formData.ruc || !formData.telefono || !formData.correo) {
        setError('Por favor completa todos los campos requeridos');
        setLoading(false);
        return;
      }

      if (editingId) {
        await api.put(`/proveedores/${editingId}`, formData);
      } else {
        await api.post('/proveedores', formData);
      }
      
      setFormData({
        nombre: '',
        ruc: '',
        telefono: '',
        direccion: '',
        correo: '',
        rubro: ''
      });
      setShowModal(false);
      setEditingId(null);
      
      await loadProveedores();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear el proveedor');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm('¿Eliminar este proveedor? Esta acción no se puede deshacer.');
    if (!ok) return;
    setLoading(true);
    try {
      await api.delete(`/proveedores/${id}`);
      await loadProveedores();
    } catch (err) {
      console.error('Error eliminando proveedor:', err);
      setError(err.response?.data?.message || 'Error al eliminar el proveedor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell title="Proveedores">
      <div className="mb-6">
        <button
          onClick={() => {
            setFormData({ nombre: '', ruc: '', telefono: '', direccion: '', correo: '', rubro: '' });
            setEditingId(null);
            setShowModal(true);
          }}
          className="rounded-lg bg-blue-600 px-6 py-2 text-white font-semibold hover:bg-blue-700 transition"
        >
          + Agregar Proveedor
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">{editingId ? 'Editar Proveedor' : 'Nuevo Proveedor'}</h2>

            {error && (
              <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Razón Social *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Nombre de la empresa"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  RUC *
                </label>
                <input
                  type="text"
                  name="ruc"
                  value={formData.ruc}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="RUC del proveedor"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Número de Contacto *
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Teléfono de contacto"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Correo *
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="correo@ejemplo.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Dirección 
                </label>
                <input
                  type="text"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Dirección "
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Rubro
                </label>
                <input
                  type="text"
                  name="rubro"
                  value={formData.rubro}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  placeholder="Rubro"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowModal(false); setEditingId(null); }}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-700 font-semibold hover:bg-slate-100 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {proveedores.map((proveedor) => (
          <div key={proveedor.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{proveedor.nombre}</h3>
                <p className="text-sm text-slate-600">RUC: {proveedor.ruc || 'N/A'}</p>
                <p className="text-sm text-slate-600">Teléfono: {proveedor.telefono || 'N/A'}</p>
                <p className="text-sm text-slate-600">Correo: {proveedor.correo || 'N/A'}</p>
                {proveedor.direccion && (
                  <p className="text-sm text-slate-600">Dirección: {proveedor.direccion}</p>
                )}
                {proveedor.rubro && (
                  <p className="text-sm text-slate-600">Rubro: {proveedor.rubro}</p>
                )}
              </div>
              <div className="ml-4 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setFormData({
                      nombre: proveedor.nombre || '',
                      ruc: proveedor.ruc || '',
                      telefono: proveedor.telefono || '',
                      direccion: proveedor.direccion || '',
                      correo: proveedor.correo || '',
                      rubro: proveedor.rubro || ''
                    });
                    setEditingId(proveedor.id);
                    setShowModal(true);
                  }}
                  className="rounded bg-amber-500 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-amber-400"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(proveedor.id)}
                  className="rounded bg-red-500 px-3 py-1 text-sm font-semibold text-white hover:bg-red-600"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default ProveedoresPage;

