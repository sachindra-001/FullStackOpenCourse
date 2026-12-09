import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import BrandMark from './BrandMark'

const EmptyState = ({ title, description, action }) => (
  <Card
    sx={{
      borderStyle: 'dashed',
      bgcolor: 'transparent',
      boxShadow: 'none',
    }}
  >
    <CardContent sx={{ py: { xs: 5, sm: 7 }, textAlign: 'center' }}>
      <Stack spacing={1.5} sx={{ alignItems: 'center' }}>
        <BrandMark size={38} />

        <Typography variant="h3">{title}</Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 420 }}
        >
          {description}
        </Typography>

        {action && <Box sx={{ pt: 1 }}>{action}</Box>}
      </Stack>
    </CardContent>
  </Card>
)

export default EmptyState
