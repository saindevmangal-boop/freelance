import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import Stamp from '../components/Stamp';

const emptyForm = { name: '', client: '', description: '', hourlyRate: '', status: 'active', deadline: '' };
const statusTone = { active: 'forest', on_hold: 'amber', completed: 'neutral' };

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const [p, c] = await Promise.all([api.get('/projects'), api.get('/clients')]);
    setProjects(p.data);
    setClients(c.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/projects', { ...form, hourlyRate: Number(form.hourlyRate) || 0 });
    setForm(emptyForm);
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project and all its tasks and time entries?')) return;
    await api.delete(`/projects/${id}`);
    load();
  };

  if (loading) return <p className="text-ink-400 text-sm">Loading projects…</p>;

  return (
    <div>
      <PageHeader
        eyebrow={`${projects.length} total`}
        title="Projects"
        description="The work you're doing for each client, and what it's billed at."
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            disabled={clients.length === 0}
            title={clients.length === 0 ? 'Add a client first' : ''}
            className="bg-forest-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-forest-600 transition disabled:opacity-40"
          >
            {showForm ? 'Cancel' : '+ New project'}
          </button>
        }
      />

      {clients.length === 0 && (
        <p className="text-sm text-amber-600 bg-amber-50 border border-amber-500/20 rounded-lg px-3 py-2 mb-6">
          You need at least one client before creating a project. <Link to="/clients" className="underline font-medium">Add a client</Link>.
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-ink-100 rounded-xl p-5 shadow-card mb-8 grid sm:grid-cols-2 gap-3"
        >
          <input required placeholder="Project name" className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select required className="field" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })}>
            <option value="">Select client…</option>
            {clients.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <input required type="number" step="0.01" placeholder="Hourly rate ($)" className="field" value={form.hourlyRate} onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })} />
          <select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="active">Active</option>
            <option value="on_hold">On hold</option>
            <option value="completed">Completed</option>
          </select>
          <input type="date" className="field" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <textarea placeholder="Description" className="field sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="sm:col-span-2 bg-forest-500 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-forest-600 transition">
            Create project
          </button>
        </form>
      )}

      {projects.length === 0 ? (
        <div className="border border-dashed border-ink-200 rounded-xl py-14 text-center">
          <p className="text-sm text-ink-400">No projects yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p._id} className="bg-card border border-ink-100 rounded-xl p-5 shadow-card flex flex-col">
              <div className="flex items-start justify-between mb-1">
                <Link to={`/projects/${p._id}`} className="font-display text-lg text-ink-900 hover:text-forest-600">
                  {p.name}
                </Link>
                <Stamp tone={statusTone[p.status]}>{p.status.replace('_', ' ')}</Stamp>
              </div>
              <p className="text-sm text-ink-500">{p.client?.name}</p>
              <p className="text-sm font-mono text-ink-600 mt-2">${p.hourlyRate}/hr</p>
              <div className="flex gap-4 mt-4 pt-3 border-t border-ink-100 mt-auto">
                <Link to={`/projects/${p._id}`} className="text-xs font-medium text-forest-600 hover:text-forest-700">
                  Open
                </Link>
                <button onClick={() => handleDelete(p._id)} className="text-xs font-medium text-clay-500 hover:text-clay-600">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;