import { NavLink, useNavigate } from 'react-router-dom';

const pages = [
  { path: '/', label: 'Dashboard' },
  { path: '/productos', label: 'Productos' },
  { path: '/categorias', label: 'Categorías' },
  { path: '/clientes', label: 'Clientes' },
  { path: '/proveedores', label: 'Proveedores' },
  { path: '/compras', label: 'Compras' },
  { path: '/ventas', label: 'Ventas' },
  { path: '/inventario', label: 'Inventario' },
  { path: '/caja', label: 'Caja' },
  { path: '/reportes', label: 'Reportes' }
];

const PageShell = ({ title, children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        <aside className="w-72 bg-slate-900 text-slate-100 p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Sistema Tienda</h1>
            <p className="text-sm text-slate-400 mt-2">Ventas e Inventario</p>
          </div>
          <nav className="space-y-2">
            {pages.map((page) => (
              <NavLink
                key={page.path}
                to={page.path}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                {page.label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="mt-8 w-full rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400"
          >
            Cerrar sesión
          </button>
        </aside>

        <main className="flex-1 p-6">
          <header className="mb-6 flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-slate-900">{title}</h2>
          </header>
          <div className="rounded-3xl bg-white p-6 shadow-md">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default PageShell;
