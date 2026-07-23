import { useEffect, useState } from 'react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';

const emptyForm = { name: '', company: '', email: '', phone: '', address: '', notes: '' };

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await api.get('/clients');
    setClients(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/clients/${editingId}`, form);
    } else {
      await api.post('/clients', form);
    }
    resetForm();
    load();
  };

  const handleEdit = (client) => {
    setForm({
      name: client.name,
      company: client.company,
      email: client.email,
      phone: client.phone,
      address: client.address,
      notes: client.notes,
    });
    setEditingId(client._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this client and all their projects? This cannot be undone.')) return;
    await api.delete(`/clients/${id}`);
    load();
  };

  if (loading) return <p className="text-ink-400 text-sm">Loading clients…</p>;

  return (
    <div>
      <PageHeader
        eyebrow={`${clients.length} on record`}
        title="Clients"
        description="Everyone you bill. Add a client before starting a project for them."
        action={
          <button
            onClick={() => (showForm ? resetForm() : setShowForm(true))}
            className="bg-forest-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-forest-600 transition"
          >
            {showForm ? 'Cancel' : '+ New client'}
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-ink-100 rounded-xl p-5 shadow-card mb-8 grid sm:grid-cols-2 gap-3"
        >
          <input required placeholder="Name" className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Company" className="field" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input placeholder="Email" className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Address" className="field sm:col-span-2" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <textarea placeholder="Notes" className="field sm:col-span-2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button className="sm:col-span-2 bg-forest-500 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-forest-600 transition">
            {editingId ? 'Save changes' : 'Add client'}
          </button>
        </form>
      )}

      {clients.length === 0 ? (
        <div className="border border-dashed border-ink-200 rounded-xl py-14 text-center">
          <p className="text-sm text-ink-400">No clients yet. Add your first one to get started.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((c) => (
            <div key={c._id} className="bg-card border border-ink-100 rounded-xl p-5 shadow-card">
              <h3 className="font-display text-lg text-ink-900">{c.name}</h3>
              {c.company && <p className="text-sm text-ink-500">{c.company}</p>}
              <div className="mt-3 space-y-0.5">
                {c.email && <p className="text-xs text-ink-400">{c.email}</p>}
                {c.phone && <p className="text-xs text-ink-400">{c.phone}</p>}
              </div>
              <div className="flex gap-4 mt-4 pt-3 border-t border-ink-100">
                <button onClick={() => handleEdit(c)} className="text-xs font-medium text-forest-600 hover:text-forest-700">
                  Edit
                </button>
                <button onClick={() => handleDelete(c._id)} className="text-xs font-medium text-clay-500 hover:text-clay-600">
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

export default Clients;