import { useEffect, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CircularProgress from '@mui/material/CircularProgress'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined'
import NotificationCard from '../components/NotificationCard'
import { fetchNotifications } from '../api/notifications'
import { sortNotificationsByPriority, getNotificationTitle } from '../utils/notificationUtils'

const NOTIFICATION_TYPES = ['', 'Event', 'Result', 'Placement']
const PAGE_SIZES = [10, 20, 30]

function AllNotifications({ authToken, viewedIds, onViewed }) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
  const [notificationType, setNotificationType] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const loadNotifications = async () => {
    if (!authToken) {
      setNotifications([])
      setError('Please provide a valid API token before loading notifications.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const { items } = await fetchNotifications({
        page,
        limit,
        notification_type: notificationType,
        token: authToken,
      })
      setNotifications(items)
    } catch (fetchError) {
      setError(fetchError.message)
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()
  }, [authToken, page, limit, notificationType, refreshKey])

  const hasMore = notifications.length >= limit
  const sortedNotifications = useMemo(() => sortNotificationsByPriority(notifications), [notifications])

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <FormControl sx={{ minWidth: 180 }} size="small">
            <InputLabel>Notification type</InputLabel>
            <Select
              value={notificationType}
              label="Notification type"
              onChange={(event) => {
                setNotificationType(event.target.value)
                setPage(1)
              }}
            >
              {NOTIFICATION_TYPES.map((type) => (
                <MenuItem key={type || 'all'} value={type}>
                  {type || 'All types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 120 }} size="small">
            <InputLabel>Page size</InputLabel>
            <Select value={limit} label="Page size" onChange={(event) => setLimit(Number(event.target.value))}>
              {PAGE_SIZES.map((size) => (
                <MenuItem key={size} value={size}>
                  {size}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <Button
          startIcon={<RefreshOutlinedIcon />}
          variant="contained"
          onClick={() => setRefreshKey((value) => value + 1)}
        >
          Reload notifications
        </Button>
      </Stack>

      {error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : null}

      <Card sx={{ mb: 3, borderRadius: 3, p: 2, backgroundColor: '#fff' }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
            Notifications briefing
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {notifications.length === 0 && !loading
              ? 'No notifications matched the selected filter. Try another type or reload.'
              : `Showing ${notifications.length} notification${notifications.length === 1 ? '' : 's'} for page ${page} with limit ${limit}.`}
          </Typography>
        </CardContent>
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          {sortedNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID || notification.id || getNotificationTitle(notification)}
              notification={notification}
              isViewed={viewedIds.has(notification.ID || notification.id)}
              onViewed={onViewed}
            />
          ))}
        </Box>
      )}

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 3 }}>
        <Button
          variant="outlined"
          disabled={page <= 1}
          onClick={() => setPage((current) => Math.max(current - 1, 1))}
        >
          Previous page
        </Button>
        <Typography variant="body2" color="text.secondary">
          {notifications.length === 0 ? 'No data available' : `Page ${page}`}
        </Typography>
        <Button variant="contained" disabled={!hasMore} onClick={() => setPage((current) => current + 1)}>
          Next page
        </Button>
      </Stack>
    </Box>
  )
}

export default AllNotifications
