import { useState } from 'react';
import { api } from '../../api/client';

const empty = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  price: '',
  maxSeats: 20,
  seatsLeft: 20,
  image: '',
  featured: false,
  active: true,
};

export default function WorkshopsPanel({ items, onRefresh }) {
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, price: Number(form.price), maxSeats: Number(form.maxSeats), seatsLeft: Number(form.seatsLeft) };
      if (editing) {
        await api.updateWorkshop(editing, payload);
      } else {
        await api.createWorkshop(payload);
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
    setForm({
      ...item,
      date: item.date ? new Date(item.date).toISOString().split('T')[0] : '',
      price: item.price,
    });
    setEditing(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this workshop?')) return;
    await api.deleteWorkshop(id);
    onRefresh();
  };

  const field = (key, label, type = 'text', props = {}) => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: type === 'checkbox' ? e.target.checked : e.target.value })}
        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-saffron-500 outline-none"
        {...props}
      />
    </div>
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-xl font-bold text-maroon-900">Workshops</h2>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm(empty); }}
          className="btn-primary text-sm"
        >
          {showForm ? 'Cancel' : '+ Add Workshop'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 mb-8 p-4 bg-saffron-50 rounded-xl">
          {field('title', 'Title')}
          {field('date', 'Date', 'date')}
          {field('time', 'Time')}
          {field('location', 'Location')}
          {field('price', 'Price (₹)', 'number')}
          {field('maxSeats', 'Max Seats', 'number')}
          {field('seatsLeft', 'Seats Left', 'number')}
          {field('image', 'Image URL')}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-saffron-500 outline-none"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
            Active
          </label>
          <button type="submit" disabled={loading} className="sm:col-span-2 btn-primary text-sm justify-center">
            {loading ? 'Saving...' : editing ? 'Update Workshop' : 'Create Workshop'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <h3 className="font-semibold text-maroon-900">{item.title}</h3>
              <p className="text-xs text-gray-500">
                {new Date(item.date).toLocaleDateString()} · ₹{item.price} · {item.seatsLeft} seats left
                {item.featured && ' · ⭐ Featured'}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(item)} className="px-3 py-1 text-xs bg-saffron-100 text-saffron-700 rounded-lg hover:bg-saffron-200">Edit</button>
              <button onClick={() => handleDelete(item._id)} className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100">Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-gray-400 py-8">No workshops yet</p>}
      </div>
    </div>
  );
}
