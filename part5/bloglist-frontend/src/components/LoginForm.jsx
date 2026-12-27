import { Button, Stack, TextField } from '@mui/material'

const LoginForm = ({
  handleLogin,
  username,
  password,
  setUsername,
  setPassword,
}) => {
  return (
    <form onSubmit={handleLogin}>
      <Stack spacing={2} sx={{ maxWidth: 400, mt: 2, alignItems: 'flex-start' }}>
        <TextField
          label="username"
          required
          fullWidth
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
        <TextField
          label="password"
          type="password"
          required
          fullWidth
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
        <Button type="submit" variant="contained">login</Button>
      </Stack>
    </form>
  )
}

export default LoginForm
