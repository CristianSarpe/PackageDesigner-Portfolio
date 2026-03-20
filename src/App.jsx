import * as React from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import Navbar from './sections/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import ServicesSection from './sections/Services/Services';
import WorkSection from './sections/Work/Work';
import ProcessSection from './sections/Process/Process';
import TestimonialsSection from './sections/Testimonials/Testimonials';
import AboutContactSection from './sections/AboutContact/AboutContact';
import Footer from './sections/Footer/Footer';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          color: 'text.primary',
          background:
            'radial-gradient(1200px circle at 10% 0%, rgba(251,191,36,0.12), transparent 40%), radial-gradient(1100px circle at 90% 0%, rgba(59,130,246,0.14), transparent 45%), linear-gradient(180deg, #070A12 0%, #020617 100%)',
        }}
      >
        <Navbar />
        <Hero />
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <TestimonialsSection />
        <AboutContactSection />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
