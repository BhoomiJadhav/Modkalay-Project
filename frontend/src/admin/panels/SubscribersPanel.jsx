export default function SubscribersPanel({ items, onRefresh }) {
  const handleDelete = async (id) => {
    if (!confirm('Remove this subscriber?')) return;
    const { api } = await import('../../api/client');
    await api.deleteSubscriber(id);
    onRefresh();
  };

  const handleExport = () => {
    const csv = ['Email,Name,Subscribed At', ...items.map((s) => `${s.email},${s.name || ''},${new Date(s.subscribedAt).toISOString()}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'modakalay-subscribers.csv';
    a.click();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-display text-xl font-bold text-maroon-900">Subscribers</h2>
          <p className="text-sm text-gray-500">{items.length} workshop notification subscribers</p>
        </div>
        {items.length > 0 && (
          <button onClick={handleExport} className="btn-outline text-sm">
            Export CSV
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500">
              <th className="pb-3 pr-4">Email</th>
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Subscribed</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((sub) => (
              <tr key={sub._id} className="border-b border-gray-50">
                <td className="py-3 pr-4 font-medium">{sub.email}</td>
                <td className="py-3 pr-4 text-gray-500">{sub.name || '—'}</td>
                <td className="py-3 pr-4 text-gray-500">
                  {new Date(sub.subscribedAt).toLocaleDateString()}
                </td>
                <td className="py-3">
                  <button onClick={() => handleDelete(sub._id)} className="text-xs text-red-500 hover:text-red-700">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && (
          <p className="text-center text-gray-400 py-12">No subscribers yet</p>
        )}
      </div>
    </div>
  );
}
