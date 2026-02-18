import { api } from "../lib/api";

import React, { useEffect, useState } from "react";

const Post = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setErr(null);
      try {
        const res = await api.get("/posts", { params: { _limit: 10 } });
        if (!cancelled) setPosts(res.data);
      } catch (error) {
        if (!cancelled) setErr(error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p>Loading ...</p>;
  if (err)
    return (
      <div>
        <h3>Error</h3>
        <p>Status: {err.status ?? "N/A"}</p>
        <p>{err.isNetwornError ? "Network error" : err.message}</p>
      </div>
    );
  return (
    <div>
      <h2>Posts</h2>
      {posts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        <ul>
          {posts.map((p) => (
            <li key={p.id}>
              <b>{p.title}</b>
              <div>{p.body}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Post;
