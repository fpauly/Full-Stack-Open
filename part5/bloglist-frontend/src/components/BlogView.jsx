import { useParams } from "react-router-dom";

const BlogView = ({ blogs, userData, handleLike, handleDelete }) => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);

  // no blog no render
  if (!blog) {
    return null;
  }

  const addOneLike = () => {
    handleLike({ ...blog, likes: blog.likes + 1 });
  };

  const deleteBlog = () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      handleDelete(blog.id);
    }
  };

  return (
    <div>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        likes {blog.likes}
        {userData && <button onClick={addOneLike}>like</button>}
      </div>
      <div>added by {blog.user.name}</div>
      {userData && blog.user.id === userData.id && (
        <button type="button" onClick={deleteBlog}>
          remove
        </button>
      )}
    </div>
  );
};

export default BlogView;
