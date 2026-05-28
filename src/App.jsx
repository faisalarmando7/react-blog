import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BlogCard from './components/BlogCard';
import CreatePost from './components/CreatePost';

function App() {
  const initialPosts = [
    {
      id: 1,
      title: "Membangun Sistem Informasi Kota Cerdas yang Efektif",
      excerpt: "Bagaimana integrasi data real-time dan arsitektur microservices dapat membantu pengelolaan infrastruktur digital di area perkotaan secara modern.",
      content: "Pengembangan Sistem Informasi Kota Cerdas (Smart City) memerlukan integrasi menyeluruh antara perangkat keras (IoT), jaringan stabil, dan arsitektur perangkat lunak yang andal. Dengan menggunakan arsitektur microservices, sub-sistem seperti pemantauan banjir, manajemen transportasi publik, dan reservasi fasilitas publik dapat berjalan secara mandiri tanpa saling mengganggu. Pengolahan data secara real-time memastikan pengambilan keputusan oleh pemangku kebijakan dapat dilakukan secara instan demi kenyamanan warga kota.",
      date: "May 28, 2026",
      category: "Smart City"
    },
    {
      id: 2,
      title: "Panduan Integrasi Database Terdistribusi pada React",
      excerpt: "Mengamankan arsitektur back-end CRUD Anda dan mengoptimalkan query kompleks agar aplikasi front-end dapat melakukan rendering dengan performa maksimal.",
      content: "Saat menangani aplikasi dengan skala pengguna yang masif, optimasi database menjadi hal yang krusial. Pembuatan aplikasi CRUD (Create, Read, Update, Delete) yang terhubung ke database relasional harus menerapkan indexing pada query kompleks. Di sisi front-end seperti React, pengambilan data (data fetching) sebaiknya dikombinasikan dengan teknik caching agar tidak membebani server back-end secara berulang, menghasilkan pengalaman pengguna yang mulus dan instan.",
      date: "May 25, 2026",
      category: "Back-End"
    },
    {
      id: 3,
      title: "Manajemen State Modern Menggunakan React Hooks",
      excerpt: "Eksplorasi mendalam tentang cara mengelola state lokal dan global secara efisien tanpa perlu terjebak dalam masalah prop drilling yang rumit.",
      content: "React Hooks seperti useState dan useEffect telah mengubah cara developer mengelola siklus hidup komponen. Namun, seiring berkembangnya aplikasi, melempar data antar komponen (prop drilling) bisa menjadi mimpi buruk. Di sinilah peran state management modern seperti Context API atau library eksternal diperlukan. Memahami kapan harus menggunakan state lokal dan kapan harus mengangkatnya menjadi global adalah kunci utama menulis kode React yang bersih dan mudah dirawat.",
      date: "May 20, 2026",
      category: "React"
    }
  ];

  // Ubah sementara menjadi seperti ini 👈
 const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('blog_posts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  
  // State baru untuk menyimpan artikel yang sedang diedit 👈
  const [editingPost, setEditingPost] = useState(null);

  const categories = ['All', 'Smart City', 'Back-End', 'React'];

  useEffect(() => {
    localStorage.setItem('blog_posts', JSON.stringify(posts));
  }, [posts]);

  const filteredPosts = selectedCategory === 'All'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  // Fungsi dinamis untuk Menambah ATAU Memperbarui Artikel 👈
  const handleAddPost = (postData) => {
    if (editingPost) {
      // Logika UPDATE: Ganti data artikel lama berdasarkan ID
      const updatedPosts = posts.map(p => 
        p.id === editingPost.id ? { ...p, ...postData } : p
      );
      setPosts(updatedPosts);
      setEditingPost(null); // Reset mode edit
    } else {
      // Logika CREATE: Tambah artikel baru seperti biasa
      const newPost = {
        id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
        ...postData
      };
      setPosts([newPost, ...posts]);
      setIsCreating(false);
    }
  };

  const handleDeletePost = (id) => {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <Navbar />

      <main className="container mx-auto px-4 py-10 flex-grow max-w-7xl">
        
        {/* KONDISI 1: JIKA SEDANG MEMBUAT BARU ATAU SEDANG MENGEDIT ARTIKEL */}
        {isCreating || editingPost ? (
          <CreatePost 
            onAddPost={handleAddPost} 
            onCancel={() => {
              setIsCreating(false);
              setEditingPost(null);
            }} 
            editData={editingPost} // Oper data lama ke form jika sedang mode edit 👈
          />
        ) : activePost ? (
          /* KONDISI 2: DETAIL BACAAN ARTIKEL */
          <div className="max-w-3xl mx-auto bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
            <button 
              onClick={() => setActivePost(null)}
              className="mb-6 text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 group transition-colors"
            >
              ← Back to Articles
            </button>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-semibold uppercase px-2 py-1 bg-blue-500/10 text-blue-400 rounded">
                {activePost.category}
              </span>
              <span className="text-xs text-slate-400">{activePost.date}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-6 leading-tight">
              {activePost.title}
            </h2>
            <p className="text-slate-300 leading-relaxed text-lg whitespace-pre-line">
              {activePost.content}
            </p>
          </div>
        ) : (
          /* KONDISI 3: HALAMAN UTAMA (GRID & FILTER) */
          <>
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  Latest Articles 🚀
                </h2>
                <p className="mt-2 text-lg text-slate-400">
                  Berbagi insight seputar software engineering dan sistem informasi.
                </p>
              </div>
              
              <button
                onClick={() => setIsCreating(true)}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                + Tulis Artikel
              </button>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-sm ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <BlogCard 
                  key={post.id}
                  id={post.id}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  category={post.category}
                  onReadMore={() => setActivePost(post)}
                  onDelete={handleDeletePost}
                  onEdit={() => setEditingPost(post)} // Picu mode edit saat tombol diklik 👈
                />
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center text-slate-500 my-10">
                No articles found in this category.
              </div>
            )}
          </>
        )}

      </main>

      <footer className="bg-slate-950 border-t border-slate-800 text-center p-4 text-sm text-slate-500 mt-auto">
        © 2026 DevBlog. All rights reserved.
      </footer>
    </div>
  );
}

export default App;