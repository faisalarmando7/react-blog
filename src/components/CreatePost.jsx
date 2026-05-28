import React, { useState, useEffect } from 'react';

function CreatePost({ onAddPost, onCancel, editData }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Smart City');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  // Jika ada data yang mau diedit, masukkan ke dalam input form saat pertama dimuat 👈
  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setCategory(editData.category);
      setExcerpt(editData.excerpt);
      setContent(editData.content);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !excerpt || !content) {
      alert('Mohon isi semua bidang formulir!');
      return;
    }

    onAddPost({
      title,
      category,
      excerpt,
      content,
      // Jika modenya edit, gunakan tanggal lama, jika baru gunakan tanggal sekarang
      date: editData ? editData.date : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6">
        {editData ? 'Edit Artikel ✏️' : 'Tulis Artikel Baru ✍️'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Judul Artikel</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            placeholder="Masukkan judul..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Kategori</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="Smart City">Smart City</option>
            <option value="Back-End">Back-End</option>
            <option value="React">React</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Ringkasan (Excerpt)</label>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            placeholder="Ringkasan singkat untuk kartu utama..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Isi Konten Lengkap</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="6"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Tuliskan isi lengkap artikel di sini..."
          ></textarea>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors shadow-md"
          >
            {editData ? 'Simpan Perubahan' : 'Simpan Artikel'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;