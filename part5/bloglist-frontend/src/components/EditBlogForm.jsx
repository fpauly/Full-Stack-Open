import { useState } from 'react'
import { Button, Stack, TextField } from '@mui/material'

const EditBlogForm = ({ handleCreate }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const submitFunc = (event) => {
    event.preventDefault()
    const blogData = {
      title: title,
      author: author,
      url: url,
    }
    handleCreate(blogData)
    setTitle('')
    setAuthor('')
    setUrl('')
  }
  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={submitFunc}>
        <Stack spacing={2} sx={{ maxWidth: 400, mt: 2, alignItems: 'flex-start' }}>
          <TextField
            label="title"
            required
            fullWidth
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />
          <TextField
            label="author"
            fullWidth
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
          <TextField
            label="url"
            required
            fullWidth
            value={url}
            onChange={({ target }) => setUrl(target.value)}
          />
          <Button type="submit" variant="contained">create</Button>
        </Stack>
      </form>
    </div>
  )
}

export default EditBlogForm
