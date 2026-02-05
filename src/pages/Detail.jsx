import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Detail() {
  const { id } = useParams();
  const post = useSelector((s) =>
    s.posts.list.find((p) => p.id === Number(id))
  );

  if (!post) return <div className="error">Post not found</div>;

  return (
    <div className="detail">
      <Link to="/">← Back</Link>
      <img src={`https://picsum.photos/400?random=${post.id}`} alt="post" />
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <span>User ID: {post.userId}</span>
    </div>
  );
}
