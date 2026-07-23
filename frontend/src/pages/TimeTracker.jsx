import { useEffect, useState } from 'react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import Stamp from '../components/Stamp';

const emptyForm = { project: '', description: '', hours: '', date: new Date().toISOString().slice(0, 10) };

const TimeTracker = () => {
  const [entries, setEntries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const [e, p] = await Promise.all([api.get('/time-entries'), api.get('/projects')]);
    setEntries(e.data);
    setProjects(p.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/time-entries', { ...form, hours: Number(form.hours) });
    setForm({ ...emptyForm, project: form.project });
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/time-entries/${id}`);
    load();
  };

  const selectedProject = projects.find((p) => p._id === form.project);
  const estimatedAmount =
    selectedProject && form.hours ? (Number(form.hours) * selectedProject.hourlyRate).toFixed(2) : null;

  if (loading) return <p className="text-ink-400 text-sm">Loading time entries…</p>;

  return (
    <div>
      <PageHeader
        eyebrow="Hours × rate = amount"
        title="Time tracker"
        description="Log hours against a project. Unbilled entries are what invoices are generated from."
      />

      <form
        onSubmit={handleSubmit}
        className="bg-card border border-ink-100 rounded-xl p-5 shadow-card mb-8 grid sm:grid-cols-2 gap-3"
      >
        <select required className="field" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}>
          <option value="">Select project…</option>
          {projects.map((p) => <option key={p._id} value={p._id}>{p.name} (${p.hourlyRate}/hr)</option>)}
        </select>
        <input type="date" required className="field" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input required type="number" step="0.25" min="0" placeholder="Hours worked" className="field" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} />
        <input placeholder="What did you work on?" className="field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        {estimatedAmount && (
          <p className="sm:col-span-2 text-sm text-ink-600">
            Estimated amount: <span className="font-mono font-medium text-ink-900">${estimatedAmount}</span>
          </p>
        )}
        <button className="sm:col-span-2 bg-forest-500 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-forest-600 transition">
          Log time
        </button>
      </form>

      <div className="bg-card border border-ink-100 rounded-xl shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-100/50 text-ink-500 text-left">
            <tr>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Date</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Project</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Description</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide text-right">Hours</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide text-center">Status</th>
              <th className="px-4 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry._id} className="border-t border-ink-100">
                <td className="px-4 py-2.5 font-mono text-xs text-ink-600">{new Date(entry.date).toLocaleDateString()}</td>
                <td className="px-4 py-2.5 text-ink-800">{entry.project?.name}</td>
                <td className="px-4 py-2.5 text-ink-500">{entry.description || '—'}</td>
                <td className="px-4 py-2.5 text-right font-mono text-ink-800">{entry.hours}</td>
                <td className="px-4 py-2.5 text-center">
                  <Stamp tone={entry.billed ? 'forest' : 'neutral'}>{entry.billed ? 'billed' : 'unbilled'}</Stamp>
                </td>
                <td className="px-4 py-2.5 text-right">
                  {!entry.billed && (
                    <button onClick={() => handleDelete(entry._id)} className="text-xs text-clay-500 hover:text-clay-600">
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-ink-400 text-sm">
                  No time entries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimeTracker;