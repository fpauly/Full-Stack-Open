import { useParams } from 'react-router-dom'
import { Button, Card, CardActions, CardContent, Link, Typography } from '@mui/material'

const BlogView = ({ blogs, userData, handleLike, handleDelete }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)

  // no blog no render
  if (!blog) {
    return null
  }

  const addOneLike = () => {
    handleLike({ ...blog, likes: blog.likes + 1 })
  }

  const deleteBlog = () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      handleDelete(blog.id)
    }
  }

  return (
    <Card variant="outlined" sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          {blog.title} {blog.author}
        </Typography>
        <Link href={blog.url}>{blog.url}</Link>
        <Typography sx={{ mt: 2 }}>likes {blog.likes}</Typography>
        <Typography variant="body2" color="textSecondary">
          added by {blog.user.name}
        </Typography>
      </CardContent>
      {userData && (
        <CardActions>
          <Button variant="contained" size="small" onClick={addOneLike}>like</Button>
          {blog.user.id === userData.id && (
            <Button variant="outlined" color="error" size="small" onClick={deleteBlog}>
              remove
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}

export default BlogView
