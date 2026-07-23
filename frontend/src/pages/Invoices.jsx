import { useEffect, useState } from 'react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import Stamp from '../components/Stamp';

const statusTone = { draft: 'neutral', sent: 'amber', paid: 'forest' };

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [genForm, setGenForm] = useState({ projectId: '', dueDate: '' });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    const [i, p] = await Promise.all([api.get('/invoices'), api.get('/projects')]);
    setInvoices(i.data);
    setProjects(p.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/invoices/generate', genForm);
      setGenForm({ projectId: '', dueDate: '' });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not generate invoice');
    }
  };

  const handleStatus = async (id, status) => {
    await api.put(`/invoices/${id}/status`, { status });
    load();
  };

  const handleDownload = async (id, invoiceNumber) => {
    const res = await api.get(`/invoices/${id}/pdf`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${invoiceNumber}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  if (loading) return <p className="text-ink-400 text-sm">Loading invoices…</p>;

  return (
    <div>
      <PageHeader
        eyebrow={`${invoices.length} issued`}
        title="Invoices"
        description="Generated from unbilled hours — one click turns tracked time into a billable PDF."
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-forest-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-forest-600 transition"
          >
            {showForm ? 'Cancel' : '+ Generate invoice'}
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={handleGenerate}
          className="bg-card border border-ink-100 rounded-xl p-5 shadow-card mb-8 grid sm:grid-cols-2 gap-3"
        >
          {error && (
            <p className="sm:col-span-2 text-sm text-clay-600 bg-clay-50 border border-clay-500/20 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          <select required className="field" value={genForm.projectId} onChange={(e) => setGenForm({ ...genForm, projectId: e.target.value })}>
            <option value="">Select project (bills all unbilled hours)…</option>
            {projects.map((p) => <option key={p._id} value={p._id}>{p.name} — {p.client?.name}</option>)}
          </select>
          <input type="date" placeholder="Due date" className="field" value={genForm.dueDate} onChange={(e) => setGenForm({ ...genForm, dueDate: e.target.value })} />
          <button className="sm:col-span-2 bg-forest-500 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-forest-600 transition">
            Generate invoice
          </button>
        </form>
      )}

      <div className="bg-card border border-ink-100 rounded-xl shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-100/50 text-ink-500 text-left">
            <tr>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Invoice #</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Client</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide">Project</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide text-right">Total</th>
              <th className="px-4 py-2.5 font-medium text-xs uppercase tracking-wide text-center">Status</th>
              <th className="px-4 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv._id} className="border-t border-ink-100">
                <td className="px-4 py-2.5 font-mono text-ink-800">{inv.invoiceNumber}</td>
                <td className="px-4 py-2.5 text-ink-700">{inv.client?.name}</td>
                <td className="px-4 py-2.5 text-ink-700">{inv.project?.name}</td>
                <td className="px-4 py-2.5 text-right font-mono text-ink-800">${inv.total.toFixed(2)}</td>
                <td className="px-4 py-2.5 text-center">
                  <select
                    value={inv.status}
                    onChange={(e) => handleStatus(inv._id, e.target.value)}
                    className={`stamp cursor-pointer ${
                      { neutral: 'border-ink-300 text-ink-600', forest: 'border-forest-500 text-forest-600', amber: 'border-amber-500 text-amber-600' }[statusTone[inv.status]]
                    }`}
                  >
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="paid">Paid</option>
                  </select>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <button onClick={() => handleDownload(inv._id, inv.invoiceNumber)} className="text-xs font-medium text-forest-600 hover:text-forest-700">
                    Download PDF
                  </button>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-ink-400 text-sm">
                  No invoices yet. Generate one from a project's unbilled hours.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Invoices;