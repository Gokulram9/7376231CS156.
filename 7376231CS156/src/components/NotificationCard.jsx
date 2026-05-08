import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { formatTimestamp, getNotificationTitle } from '../utils/notificationUtils'

function NotificationCard({ notification, isViewed, onViewed }) {
  const id = notification.ID || notification.id || ''
  const title = getNotificationTitle(notification)
  const timestamp = notification.Timestamp || notification.timestamp || ''
  const isUnread = notification.read === false || notification.Read === false || notification.unread === true

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, mb: 2 }}>
      <CardActionArea
        onClick={() => {
          if (id && onViewed) {
            onViewed(id)
          }
        }}
      >
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" spacing={2}>
            <Stack spacing={1} sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
                <Chip label={notification.Type || notification.type || 'Unknown'} size="small" />
                {isUnread && <Chip label="Unread" color="warning" size="small" />}
                {!isViewed && <Chip label="New" color="secondary" size="small" />}
              </Stack>
              <Typography variant="h6" sx={{ fontWeight: 700, wordBreak: 'break-word' }}>
                {title}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
              {formatTimestamp(timestamp)}
            </Typography>
          </Stack>
          {notification.details || notification.Description || notification.messageDetail ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {notification.details || notification.Description || notification.messageDetail}
            </Typography>
          ) : null}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default NotificationCard
