import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion, AnimatePresence } from 'framer-motion';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useColorMode } from '../App';

function ThemeToggle() {
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === 'dark';

  return (
    <Box
      component="button"
      onClick={toggleMode}
      aria-label="Toggle theme"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 38,
        height: 38,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'transparent',
        color: 'text.primary',
        cursor: 'none',
        transition: 'border-color 0.2s, background 0.2s',
        '&:hover': { borderColor: '#C8FF00', bgcolor: 'rgba(200,255,0,0.05)' },
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.35, type: 'tween' }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          {isDark ? <DarkModeIcon sx={{ fontSize: 18 }} /> : <LightModeIcon sx={{ fontSize: 18 }} />}
        </motion.div>
      </AnimatePresence>
    </Box>
  );
}

const NAV_ITEMS = [
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 3, md: 6 },
        py: 2.5,
        bgcolor: scrolled ? 'background.default' : 'transparent',
        borderBottom: scrolled ? '1px solid' : '1px solid transparent',
        borderColor: 'divider',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
      }}
    >
      <Typography
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        sx={{
          fontFamily: '"Syne", sans-serif',
          fontWeight: 800,
          fontSize: '1.1rem',
          letterSpacing: '-0.03em',
          color: 'text.primary',
          cursor: 'none',
          userSelect: 'none',
          '&:hover': { color: '#C8FF00' },
          transition: 'color 0.2s',
        }}
      >
        GP
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 4 } }}>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
          {NAV_ITEMS.map(({ label, id }) => (
            <Box
              key={id}
              component="button"
              onClick={() => scrollTo(id)}
              sx={{
                bgcolor: 'transparent',
                border: 'none',
                color: 'text.secondary',
                fontFamily: '"Syne", sans-serif',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'none',
                transition: 'color 0.2s',
                '&:hover': { color: 'text.primary' },
              }}
            >
              {label}
            </Box>
          ))}
        </Box>
        <ThemeToggle />
      </Box>
    </Box>
  );
}
