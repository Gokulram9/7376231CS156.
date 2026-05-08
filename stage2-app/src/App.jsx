import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Snackbar from '@mui/material/Snackbar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Badge from '@mui/material/Badge'
import TextField from '@mui/material/TextField'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined'
import AllNotifications from './pages/AllNotifications'
import PriorityInbox from './pages/PriorityInbox'
import { getStoredViewedIds, saveStoredViewedIds } from './utils/storage'

const NAV_LINKS = [
  { path: '/', label: 'All Notifications' },
  { path: '/priority', label: 'Priority Inbox' },
]

function App() {
  const location = useLocation()
  const [authToken, setAuthToken] = useState('')
  const [tokenDialogOpen, setTokenDialogOpen] = useState(false)
  const [tokenInput, setTokenInput] = useState('')
  const [snackbar, setSnackbar] = useState({ open: false, message: '' })
  const [viewedIds, setViewedIds] = useState(getStoredViewedIds())

  useEffect(() => {
    const saved = localStorage.getItem('notifAuthToken') || ''
    setAuthToken(saved)
    setTokenInput(saved)
  }, [])

  const selectedPage = useMemo(() => NAV_LINKS.find((item) => item.path === location.pathname)?.label || '', [location.pathname])

  const handleSaveToken = () => {
    localStorage.setItem('notifAuthToken', tokenInput.trim())
    setAuthToken(tokenInput.trim())
    setSnackbar({ open: true, message: 'Notification API token saved.' })
    setTokenDialogOpen(false)
  }

  const handleViewed = (id) => {
    if (!id || viewedIds.has(id)) {
      return
    }
    const next = new Set(viewedIds)
    next.add(id)
    setViewedIds(next)
    saveStoredViewedIds([...next])
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f3f5fb' }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e6e8f5' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ gap: 2, flexWrap: 'wrap' }}>
            <Typography variant="h6" component={Link} to="/" sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700, mr: 3 }}>
              Campus Notifications
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flexGrow: 1 }}>
              {NAV_LINKS.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  variant={location.pathname === item.path ? 'contained' : 'text'}
                  color={location.pathname === item.path ? 'primary' : 'inherit'}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
            <IconButton color="inherit" onClick={() => setTokenDialogOpen(true)}>
              <Badge color="secondary" variant={authToken ? 'dot' : 'standard'}>
                <InfoOutlinedIcon />
              </Badge>
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          <Box>
            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.2 }}>
              Stage 2 • Frontend Notification Experience
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
              {selectedPage || 'Campus Notifications'}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 640 }}>
              View all notifications or surface the highest-priority items with an adaptive priority inbox and notification-type filtering.
            </Typography>
          </Box>
          <Button
            startIcon={<RefreshOutlinedIcon />}
            variant="outlined"
            onClick={() => setSnackbar({ open: true, message: 'Refresh the page to load latest notifications.' })}
          >
            Refresh data
          </Button>
        </Box>

        {!authToken && (
          <Box sx={{ mb: 3, p: 3, borderRadius: 3, backgroundColor: '#fff', border: '1px solid #e6e8f5' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Protected API requires a token
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter the notification API access token using the key icon in the top bar. The application handles query parameters and displays results responsively.
            </Typography>
          </Box>
        )}

        <Routes>
          <Route path="/" element={<AllNotifications authToken={authToken} viewedIds={viewedIds} onViewed={handleViewed} />} />
          <Route path="/priority" element={<PriorityInbox authToken={authToken} viewedIds={viewedIds} onViewed={handleViewed} />} />
        </Routes>
      </Container>

      <Dialog open={tokenDialogOpen} onClose={() => setTokenDialogOpen(false)}>
        <DialogTitle>Notification API token</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Provide the authorization token for the protected notification API so the application can fetch notifications.
          </DialogContentText>
          <TextField
            value={tokenInput}
            onChange={(event) => setTokenInput(event.target.value)}
            label="Bearer token"
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTokenDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveToken}>
            Save token
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ open: false, message: '' })}
        message={snackbar.message}
      />
    </Box>
  )
}

export default App
