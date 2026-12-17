import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/bookmarks';

export default function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('General');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const fetchBookmarks = async () => {
    try {
      const res = await axios.get(API_URL);
      setBookmarks(res.data);
      setError('');
    } catch (err) {
      setError('Backend-oda connect panna mudiyala. Server running-la irukka nu check pannunga.');
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    try {
      await axios.post(API_URL, { title, url, category, note });
      setTitle('');
      setUrl('');
      setCategory('General');
      setNote('');
      fetchBookmarks();
    } catch (err) {
      setError('Bookmark save panna mudiyala.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBookmarks();
    } catch (err) {
      setError('Bookmark delete panna mudiyala.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">LinkVault</h1>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title (e.g. Google)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="url"
              placeholder="URL (e.g. https://google.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition"
          >
            Add Bookmark
          </button>
        </form>

        <div className="space-y-3">
          {bookmarks.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-xl shadow flex items-start justify-between gap-4"
            >
              <div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg font-semibold text-blue-600 hover:underline"
                >
                  {item.title}
                </a>
                <p className="text-xs text-slate-500 mt-1">{item.url}</p>
                {item.note && <p className="text-sm text-slate-700 mt-2">{item.note}</p>}
                <span className="inline-block mt-2 text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                  {item.category || 'General'}
                </span>
              </div>
              <button
                onClick={() => handleDelete(item._id)}
                className="text-sm text-red-600 hover:text-red-800 font-medium"
              >
                Delete
              </button>
            </div>
          ))}
          {bookmarks.length === 0 && (
            <p className="text-center text-slate-500 py-6">Bookmarks ethuvum illai.</p>
          )}
        </div>
      </div>
    </div>
  );
}