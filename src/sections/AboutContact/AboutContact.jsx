import * as React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
  alpha,
} from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import './AboutContact.css';

export default function AboutContactSection() {
  function handleSubmit(e) {
    e.preventDefault();
    // Demo only; wire to real backend later.
    // eslint-disable-next-line no-alert
    alert('Message sent (demo).');
  }

  return (
    <Box
      id="about"
      className="about-contact-root"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: alpha('#020617', 0.55),
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="flex-start">
          <Grid item xs={12} md={6}>
            <Typography variant="overline" sx={{ color: 'secondary.main', letterSpacing: '.28em' }}>
              ABOUT
            </Typography>
            <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
              Despre Vlad Mardare
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Sunt Vlad Mardare, designer specializat în branding și packaging, cu misiunea de a
              ajuta brandurile să se diferențieze prin design premium.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Fiecare proiect este gândit strategic – de la poziționare și structură vizuală până
              la detaliile tipografice – pentru a atrage atenția, a transmite clar mesajul și a
              crea conexiuni reale cu clienții.
            </Typography>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 2 }}>
                  Typical scope includes
                </Typography>
                <Stack spacing={1.25}>
                  <Typography variant="body2" color="text.secondary">
                    - Brand direction, moodboards, and competitive shelf scan
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    - Packaging concept routes + refinement rounds
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    - SKU architecture, hierarchy, and typography system
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    - Print-ready exports + production notes
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6} id="contact">
            <Typography variant="overline" sx={{ color: 'secondary.main', letterSpacing: '.28em' }}>
              CONTACT
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, mb: 2 }}>
              Tell me about your product.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Share your timeline and goals. I’ll reply within one business day with next steps and
              an estimate.
            </Typography>

            <Stack spacing={1.5} sx={{ mb: 3 }}>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <EmailRoundedIcon fontSize="small" color="secondary" />
                <Typography variant="body2" color="text.secondary">
                  hello@vladmardare.studio
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <PhoneRoundedIcon fontSize="small" color="secondary" />
                <Typography variant="body2" color="text.secondary">
                  +40 700 000 000
                </Typography>
              </Stack>
            </Stack>

            <Card sx={{ p: { xs: 0.5, sm: 1 } }}>
              <Box component="form" onSubmit={handleSubmit}>
                <CardContent>
                  <Stack spacing={2}>
                    <TextField label="Name" required />
                    <TextField label="Email" type="email" required />
                    <TextField label="Brand / Company" />
                    <TextField label="Project details" required multiline minRows={4} />
                    <Button type="submit" variant="contained" color="secondary" size="large">
                      Send message
                    </Button>
                    <Typography variant="caption" color="text.secondary">
                      By sending this message, you agree to be contacted back about your inquiry.
                    </Typography>
                  </Stack>
                </CardContent>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

