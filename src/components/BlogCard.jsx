import React from 'react';

function BlogCard({ id, title, excerpt, date, category, onReadMore, onDelete, onEdit }) {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 flex flex-col h-full relative group/card">
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold tracking-wide uppercase px-2 py-1 bg-blue-500/10 text-blue-400 rounded">
            {category}
          </span>
          <span className="text-xs text-slate-400">{date}</span>
        </div>
        
        <h3 
          onClick={onReadMore}
          className="text-xl font-bold text-white mb-2 line-clamp-2 hover:text-blue-400 cursor-pointer transition-colors"
        >
          {title}
        </h3>
        
        <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-grow">
          {excerpt}
        </p>
        
        <div className="flex justify-between items-center mt-auto pt-2 border-t border-slate-700/50">
          <button 
            onClick={onReadMore}
            className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            Read More →
          </button>

          <div className="flex items-center gap-3">
            {/* Tombol Edit Baru 👈 */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="text-slate-400 hover:text-yellow-400 text-sm transition-colors"
              title="Edit Artikel"
            >
              ✏️ Edit
            </button>

            {/* Tombol Hapus */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if(confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
                  onDelete(id);
                }
              }}
              className="text-slate-500 hover:text-red-400 text-sm transition-colors"
              title="Hapus Artikel"
            >
              🗑️ Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;