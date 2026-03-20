import * as React from 'react';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
  alpha,
  useMediaQuery,
} from '@mui/material';
import theme from '../../theme';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Laura Bennett',
    role: 'Founder, Nord Brew',
    quote:
      'He nailed the strategy and the details. Our new packaging improved shelf presence instantly—and customers noticed.',
  },
  {
    name: 'David Kim',
    role: 'Creative Director, Verde Skincare',
    quote:
      'The process was clear, fast, and collaborative. Every decision was intentional, not just “pretty.”',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Marketing Lead, Harbor Brewery',
    quote:
      'Our label series became a talking point. The designs elevated the brand and made the lineup feel premium.',
  },
];

export default function TestimonialsSection() {
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box id="testimonials" className="testimonials-root" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 5 }}>
          <Typography variant="overline" sx={{ color: 'secondary.main', letterSpacing: '.28em' }}>
            TESTIMONIALS
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
            Clients love the process.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680, mx: 'auto' }}>
            Swipe through a few recent collaborations and see what it&apos;s like to work together.
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'relative',
            mt: 3,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              overflowX: 'auto',
              pb: 2,
              px: isSmall ? 0 : 1,
              scrollSnapType: 'x mandatory',
              '&::-webkit-scrollbar': { display: 'none' },
              '-ms-overflow-style': 'none',
              scrollbarWidth: 'none',
            }}
          >
            {testimonials.map((t) => (
              <Card
                key={t.name}
                sx={{
                  flex: '0 0 auto',
                  minWidth: { xs: 260, sm: 300, md: 320 },
                  maxWidth: 360,
                  scrollSnapAlign: 'center',
                  px: { xs: 2, sm: 3 },
                  py: { xs: 2, sm: 3 },
                }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: alpha('#fbbf24', 0.18), color: 'secondary.main' }}>
                      {t.name.slice(0, 1).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                        {t.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {t.role}
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    “{t.quote}”
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box
            sx={{
              pointerEvents: 'none',
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Box
              sx={{
                width: 80,
                background: (themeArg) =>
                  `linear-gradient(90deg, ${themeArg.palette.background.default} 0%, transparent 100%)`,
              }}
            />
            <Box
              sx={{
                width: 40,
                background: (themeArg) =>
                  `linear-gradient(270deg, ${themeArg.palette.background.default} 0%, transparent 100%)`,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

