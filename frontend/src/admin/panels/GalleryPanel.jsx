import { useState } from 'react';
import { api } from '../../api/client';

const empty = { title: '', url: '', category: 'general', order: 0 };

export default function GalleryPanel({ items, onRefresh }) {
  const [form, setForm] = useState(empty);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createGalleryImage({ ...form, order: Number(form.order) });
      setForm(empty);
      setShowForm(false);
      onRefresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return;
    await api.deleteGalleryImage(id);
    onRefresh();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-xl font-bold text-maroon-900">Gallery Images</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
          {showForm ? 'Cancel' : '+ Add Image'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 mb-8 p-4 bg-saffron-50 rounded-xl">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
            <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Image URL</label>
            <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-saffron-500" required />
          </div>
          <button type="submit" disabled={loading} className="sm:col-span-2 btn-primary text-sm justify-center">
            {loading ? 'Adding...' : 'Add Image'}
          </button>
        </form>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item._id} className="relative group rounded-xl overflow-hidden">
            <img src={item.url} alt={item.title} className="w-full h-32 object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button onClick={() => handleDelete(item._id)} className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg">Delete</button>
            </div>
            {item.title && <p className="text-xs text-gray-600 mt-1">{item.title}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
