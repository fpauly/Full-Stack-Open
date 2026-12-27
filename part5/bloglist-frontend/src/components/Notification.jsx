import { Alert } from '@mui/material'

const Notification = ({ messageClass, message }) => {
  if (message === null) {
    return null
  }

  const severity = messageClass === 'error' ? 'error' : 'success'

  return (
    <Alert severity={severity} className={messageClass} sx={{ my: 2 }}>
      {message}
    </Alert>
  )
}

export default Notification
