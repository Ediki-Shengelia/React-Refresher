import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
const PostAxios = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancalled = false;
    async function load() {
      setLoading(true);
      setErr(null);
      try {
        const res = await api.get("/posts", { params: { _limit: 10 } });
        if (!cancalled) setPosts(res.data);
      } catch (error) {
        if (!cancalled) setErr(error);
      } finally {
        if (!cancalled) setLoading(false);
      }
    }
    load();
    return () => {
      cancalled = true;
    };
  }, []);
  if (loading) return <p>Loading ...</p>;
  if (err)
    return (
      <div>
        <h2>Error</h2>
        <p>Status: {err.status ?? "N/A"}</p>
        <p>{err.isNetworkError ? "network error" : err.message}</p>
      </div>
    );
  return (
    <div>
      <h2>Posts</h2>
      {posts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        <ul>
          {posts.map((e) => (
            <li key={e.id}>
              <p>{e.title}</p>
              <p>{e.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PostAxios;
