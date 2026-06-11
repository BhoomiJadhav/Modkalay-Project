import { useState } from 'react';
import { api } from '../../api/client';

const empty = {
  name: '',
  description: '',
  price: '',
  category: 'classic',
  image: '',
  popular: false,
  available: true,
};

export default function MenuPanel({ items, onRefresh }) {
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editing) {
        await api.updateMenuItem(editing, payload);
      } else {
        await api.createMenuItem(payload);
      }
      setForm(empty);
      setEditing(null);
      setShowForm(false);
      onRefresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setForm({ ...item, price: item.price });
    setEditing(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this menu item?')) return;
    await api.deleteMenuItem(id);
    onRefresh();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-xl font-bold text-maroon-900">Menu Items</h2>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm(empty); }}
          className="btn-primary text-sm"
        >
          {showForm ? 'Cancel' : '+ Add Item'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 mb-8 p-4 bg-saffron-50 rounded-xl">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Price (₹)</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500">
              {['classic', 'fusion', 'seasonal', 'premium'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Image URL</label>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} /> Popular
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available
          </label>
          <button type="submit" disabled={loading} className="sm:col-span-2 btn-primary text-sm justify-center">
            {loading ? 'Saving...' : editing ? 'Update Item' : 'Create Item'}
          </button>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item._id} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
            {item.image && <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-maroon-900 truncate">{item.name}</h3>
              <p className="text-xs text-gray-500">₹{item.price} · {item.category}{item.popular ? ' · ⭐' : ''}</p>
            </div>
            <div className="flex flex-col gap-1">
              <button onClick={() => handleEdit(item)} className="px-2 py-0.5 text-xs bg-saffron-100 text-saffron-700 rounded">Edit</button>
              <button onClick={() => handleDelete(item._id)} className="px-2 py-0.5 text-xs bg-red-50 text-red-600 rounded">Del</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
