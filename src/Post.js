import { Link } from 'react-router-dom';

const Post = ({ post }) => {
  return (
    <article className="post">
      <Link to={`/post/${post.id}`}>
        <h2>{post.title}</h2>
      </Link>
      <p className="postDate">{post.datetime}</p>
      <p className="postBody">{post.body}</p>
      <Link to={`/post/${post.id}`}>Read More</Link>
    </article>
  );
};

export default Post;