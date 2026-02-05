import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postsSlice";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";

export default function Home() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((s) => s.posts);

  useEffect(() => {
    if (!list.length) dispatch(fetchPosts());
  }, [dispatch, list.length]);

  if (loading) return <Loader />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="grid">
      {list.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
