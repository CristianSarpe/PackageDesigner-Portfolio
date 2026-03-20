import * as React from 'react';
import {
  AppBar,
  Box,
  Button,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  alpha,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import theme from '../../theme';
import { scrollToSection } from '../../utils/scrollToSection';
import './Navbar.css';

export default function Navbar() {
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: alpha('#020617', 0.72),
        borderBottom: `1px solid ${alpha('#94a3b8', 0.18)}`,
        backdropFilter: 'blur(16px)',
      }}
      className="navbar-root"
    >
      <Toolbar sx={{ py: 1.5 }}>
        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ flexGrow: 1 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: 'secondary.main',
              boxShadow: `0 0 0 6px ${alpha('#fbbf24', 0.12)}`,
            }}
          />
          <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '.12em' }}>
            VLAD&nbsp;MARDARE
          </Typography>
        </Stack>

        {isMobile ? (
          <Tooltip title="Menu (desktop has links)">
            <IconButton color="inherit" aria-label="menu">
              <MenuIcon />
            </IconButton>
          </Tooltip>
        ) : (
          <Stack direction="row" spacing={1} alignItems="center">
            <Button color="inherit" onClick={() => scrollToSection('services')}>
              Servicii
            </Button>
            <Button color="inherit" onClick={() => scrollToSection('testimonials')}>
              Testimonials
            </Button>
            <Button color="inherit" onClick={() => scrollToSection('about')}>
              About
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => scrollToSection('contact')}
              endIcon={<ArrowForwardRoundedIcon />}
            >
              Contact
            </Button>
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
}

