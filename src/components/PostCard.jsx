import { Link } from "react-router-dom";

function truncate(text, limit) {
  return text.length > limit ? text.slice(0, limit) + "... Read More" : text;
}

export default function PostCard({ post }) {
  return (
    <Link to={`/item/${post.id}`} className="card">
      <img src={`https://picsum.photos/200?random=${post.id}`} alt="post" />
      <h3>{truncate(post.title, 40)}</h3>
      <p>{truncate(post.body, 80)}</p>
    </Link>
  );
}
