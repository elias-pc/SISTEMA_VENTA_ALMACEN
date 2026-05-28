import { useEffect, useState } from 'react';
import PageShell from '../components/PageShell';
import api from '../services/api';

const DashboardPage = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const response = await api.get('/auth/profile');
      setProfile(response.data.user);
    };
    loadProfile();
  }, []);

  return (
    <PageShell title="Dashboard">
      <div className="space-y-6">
        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-100 p-5">
            <p className="text-sm text-slate-500">Ventas del día</p>
            <p className="mt-3 text-3xl font-semibold">--</p>
          </div>
          <div className="rounded-3xl bg-slate-100 p-5">
            <p className="text-sm text-slate-500">Productos con bajo stock</p>
            <p className="mt-3 text-3xl font-semibold">--</p>
          </div>
          <div className="rounded-3xl bg-slate-100 p-5">
            <p className="text-sm text-slate-500">Clientes registrados</p>
            <p className="mt-3 text-3xl font-semibold">--</p>
          </div>
        </section>

        <section className="rounded-3xl bg-slate-100 p-6">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Bienvenido</h3>
          <p className="text-slate-700">
            {profile ? `Hola ${profile.nombre || profile.email}, ya puedes usar el panel de administración.` : 'Cargando perfil...'}
          </p>
        </section>
      </div>
    </PageShell>
  );
};

export default DashboardPage;
