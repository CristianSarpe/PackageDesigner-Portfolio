import * as React from 'react';
import {
  Avatar,
  Box,
  Button,
  CardMedia,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
  alpha,
} from '@mui/material';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import { scrollToSection } from '../../utils/scrollToSection';
import './Hero.css';

export default function Hero() {
  return (
    <Box
      id="top"
      className="hero-root"
      sx={{
        pt: { xs: 7, md: 10 },
        pb: { xs: 7, md: 10 },
        background:
          'radial-gradient(1200px circle at 0% 0%, rgba(251,191,36,0.20), transparent 45%), radial-gradient(900px circle at 100% 0%, rgba(59,130,246,0.20), transparent 45%)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <Typography
              variant="overline"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                letterSpacing: '.32em',
                color: 'secondary.main',
                mb: 2,
              }}
            >
              PACKAGING DESIGN · BRANDING
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.4rem', sm: '3rem', md: '3.6rem' },
                lineHeight: 1.03,
                mb: 2.5,
              }}
            >
              Packaging &amp; Branding care{' '}
              <Box component="span" sx={{ color: 'secondary.main' }}>
                impresionează și vinde
              </Box>
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mb: 4 }}>
              Transformă-ți brandul într-o experiență vizuală memorabilă. Îmbin creativitatea cu
              strategia, astfel încât fiecare detaliu să fie elegant, clar și orientat spre
              rezultate.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                size="large"
                variant="contained"
                color="secondary"
                onClick={() => scrollToSection('contact')}
              >
                Hai să discutăm proiectul tău
              </Button>
              <Button
                size="large"
                variant="outlined"
                sx={{ borderColor: alpha('#94a3b8', 0.4), color: 'text.primary' }}
                onClick={() => scrollToSection('work')}
                endIcon={<ArrowDownwardRoundedIcon />}
              >
                View selected work
              </Button>
            </Stack>

            <Stack direction="row" spacing={3} sx={{ mt: 5 }} divider={<Divider flexItem />}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Packaging + branding
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  for FMCG, beauty, beverage
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Print-ready delivery
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  plus production support
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: 6,
                overflow: 'hidden',
                border: `1px solid ${alpha('#94a3b8', 0.22)}`,
                boxShadow: '0 24px 90px rgba(0,0,0,0.65)',
              }}
            >
              <CardMedia
                component="img"
                alt="Packaging mockups"
                image="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=1200"
                sx={{ height: { xs: 320, md: 440 }, objectFit: 'cover' }}
              />

              <Box
                sx={{
                  position: 'absolute',
                  left: 16,
                  right: 16,
                  bottom: 16,
                  p: 2,
                  borderRadius: 4,
                  border: `1px solid ${alpha('#94a3b8', 0.22)}`,
                  backgroundColor: alpha('#020617', 0.75),
                  backdropFilter: 'blur(12px)',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: 'secondary.main', color: '#111827', fontWeight: 900 }}>
                    V
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                      Vlad Mardare
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Packaging designer & brand partner
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

