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
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined'
import NotificationCard from '../components/NotificationCard'
import { fetchNotifications } from '../api/notifications'
import { getNotificationTitle, sortNotificationsByPriority } from '../utils/notificationUtils'

const NOTIFICATION_TYPES = ['', 'Event', 'Result', 'Placement']
const TOP_N_OPTIONS = [10, 15, 20]

function PriorityInbox({ authToken, viewedIds, onViewed }) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notificationType, setNotificationType] = useState('')
  const [topN, setTopN] = useState(10)
  const [refreshKey, setRefreshKey] = useState(0)
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadNotifications = async () => {
    if (!authToken) {
      setNotifications([])
      setError('Please provide a valid API token before loading priority notifications.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const { items } = await fetchNotifications({
        page: 1,
        limit: 200,
        notification_type: notificationType,
        token: authToken,
      })
      setNotifications(items)
      setLastUpdated(new Date())
    } catch (fetchError) {
      setError(fetchError.message)
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()
  }, [authToken, notificationType, refreshKey])

  const priorityItems = useMemo(() => sortNotificationsByPriority(notifications).slice(0, topN), [notifications, topN])
  const unseenCount = notifications.filter((item) => !viewedIds.has(item.ID || item.id)).length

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
              }}
            >
              {NOTIFICATION_TYPES.map((type) => (
                <MenuItem key={type || 'all'} value={type}>
                  {type || 'All types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 140 }} size="small">
            <InputLabel>Top N</InputLabel>
            <Select value={topN} label="Top N" onChange={(event) => setTopN(Number(event.target.value))}>
              {TOP_N_OPTIONS.map((value) => (
                <MenuItem key={value} value={value}>
                  Top {value}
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
          Reload priority inbox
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
            Priority notifications overview
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {notifications.length === 0 && !loading
              ? 'No notifications available for the selected type. Try a different filter or reload.'
              : `Loaded ${notifications.length} notifications; showing top ${Math.min(topN, notifications.length)} prioritized items.`}
          </Typography>
          {lastUpdated ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Last refreshed: {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>
          ) : null}
        </CardContent>
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Summary
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {unseenCount} new or unread notification{unseenCount === 1 ? '' : 's'} across loaded results.
            </Typography>
          </Box>
          {priorityItems.map((notification, index) => (
            <NotificationCard
              key={notification.ID || notification.id || getNotificationTitle(notification) || index}
              notification={notification}
              isViewed={viewedIds.has(notification.ID || notification.id)}
              onViewed={onViewed}
            />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default PriorityInbox
