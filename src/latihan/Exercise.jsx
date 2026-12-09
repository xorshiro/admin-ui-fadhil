import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { getPosts } from "./Services";

function Exercise() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (err) {
        console.error("[Component] Gagal menampilkan data:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8 sm:text-4xl">
        Post Cards
      </h1>

      {loading && (
        <p className="text-center text-gray-500">Memuat data post...</p>
      )}

      {error && (
        <p className="text-center text-red-600 font-medium">
          Gagal mengambil data: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {posts.map((post) => (
            <PostCard key={post.id} title={post.title} body={post.body} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Exercise;
