import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import Stamp from '../components/Stamp';

const statusTone = { draft: 'neutral', sent: 'amber', paid: 'forest' };

const StatCard = ({ label, value, tone }) => (
  <div className="bg-card border border-ink-100 rounded-xl px-5 py-4 shadow-card">
    <p className="text-[11px] font-mono uppercase tracking-widest text-ink-400 mb-2">{label}</p>
    <p className={`font-display text-3xl ${tone || 'text-ink-900'}`}>{value}</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [c, p, i] = await Promise.all([
          api.get('/clients'),
          api.get('/projects'),
          api.get('/invoices'),
        ]);
        setClients(c.data);
        setProjects(p.data);
        setInvoices(i.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="text-ink-400 text-sm">Loading dashboard…</p>;

  const activeProjects = projects.filter((p) => p.status === 'active').length;
  const unpaidTotal = invoices.filter((i) => i.status !== 'paid').reduce((s, i) => s + i.total, 0);
  const paidTotal = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.total, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title={`Hi ${user?.name.split(' ')[0]}`}
        description="Here's the current state of your business, at a glance."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Clients" value={clients.length} />
        <StatCard label="Active Projects" value={activeProjects} />
        <StatCard label="Outstanding" value={`$${unpaidTotal.toFixed(2)}`} tone="text-amber-600" />
        <StatCard label="Collected" value={`$${paidTotal.toFixed(2)}`} tone="text-forest-600" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card border border-ink-100 rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg text-ink-900">Recent projects</h2>
            <Link to="/projects" className="text-xs font-medium text-forest-600 hover:text-forest-700">
              View all →
            </Link>
          </div>
          {projects.length === 0 ? (
            <p className="text-sm text-ink-400">No projects yet — add a client, then a project.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {projects.slice(0, 5).map((p) => (
                <li key={p._id} className="py-2.5 flex items-center justify-between">
                  <Link to={`/projects/${p._id}`} className="text-sm font-medium text-ink-800 hover:text-forest-600">
                    {p.name}
                  </Link>
                  <span className="text-xs text-ink-400">{p.client?.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-card border border-ink-100 rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg text-ink-900">Recent invoices</h2>
            <Link to="/invoices" className="text-xs font-medium text-forest-600 hover:text-forest-700">
              View all →
            </Link>
          </div>
          {invoices.length === 0 ? (
            <p className="text-sm text-ink-400">No invoices yet — generate one from a project.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {invoices.slice(0, 5).map((inv) => (
                <li key={inv._id} className="py-2.5 flex items-center justify-between">
                  <span className="text-sm font-mono text-ink-800">{inv.invoiceNumber}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-ink-500">${inv.total.toFixed(2)}</span>
                    <Stamp tone={statusTone[inv.status]}>{inv.status}</Stamp>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;