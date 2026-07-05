import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { motion, AnimatePresence } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useColorMode } from '../App';

const ACCENT = '#C8FF00';

const NAV_ITEMS = [
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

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
        '&:hover': { borderColor: ACCENT, bgcolor: 'rgba(200,255,0,0.05)' },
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setDrawerOpen(false);
  };

  return (
    <>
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
            '&:hover': { color: ACCENT },
            transition: 'color 0.2s',
          }}
        >
          GP
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 4 } }}>
          {/* Desktop nav */}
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
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  cursor: 'none',
                  transition: 'color 0.2s',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {label}
              </Box>
            ))}
          </Box>

          {/* Mobile menu button */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: { xs: 'flex', md: 'none' },
              color: 'text.primary',
              bgcolor: 'transparent',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '&:hover': { borderColor: ACCENT, bgcolor: 'rgba(200,255,0,0.05)' },
            }}
          >
            <MenuIcon sx={{ fontSize: 20 }} />
          </IconButton>

          <ThemeToggle />
        </Box>
      </Box>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: '100%',
            maxWidth: 320,
            bgcolor: 'background.default',
            border: 'none',
          },
        }}
      >
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              fontSize: '1.1rem',
              letterSpacing: '-0.03em',
            }}
          >
            Menu
          </Typography>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{
              color: 'text.primary',
              bgcolor: 'transparent',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '&:hover': { borderColor: ACCENT },
            }}
          >
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>

        <Divider />

        <List sx={{ px: 2, py: 3 }}>
          {NAV_ITEMS.map(({ label, id }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => scrollTo(id)}
                  sx={{
                    borderRadius: 2,
                    py: 2,
                    '&:hover': { bgcolor: 'rgba(200,255,0,0.08)' },
                  }}
                >
                  <ListItemText
                    primary={label}
                    primaryTypographyProps={{
                      sx: {
                        fontFamily: '"Syne", sans-serif',
                        fontWeight: 700,
                        fontSize: '1.25rem',
                        color: 'text.primary',
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </motion.div>
          ))}
        </List>

        <Divider />

        <Box sx={{ p: 3 }}>
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontFamily: '"Inter", sans-serif',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontSize: '0.7rem',
            }}
          >
            Connect
          </Typography>
          <Stack spacing={1.5} sx={{ mt: 2 }}>
            <Box
              component="a"
              href="mailto:guruprakashramya@gmail.com"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                color: 'text.secondary',
                textDecoration: 'none',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.9rem',
                transition: 'color 0.2s',
                '&:hover': { color: ACCENT },
              }}
            >
              <EmailOutlinedIcon sx={{ fontSize: 18 }} />
              Email
            </Box>
            <Box
              component="a"
              href="https://linkedin.com/in/guruprakashp"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                color: 'text.secondary',
                textDecoration: 'none',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.9rem',
                transition: 'color 0.2s',
                '&:hover': { color: ACCENT },
              }}
            >
              <LinkedInIcon sx={{ fontSize: 18 }} />
              LinkedIn
            </Box>
            <Box
              component="a"
              href="https://github.com/guruprakashp"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                color: 'text.secondary',
                textDecoration: 'none',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.9rem',
                transition: 'color 0.2s',
                '&:hover': { color: ACCENT },
              }}
            >
              <GitHubIcon sx={{ fontSize: 18 }} />
              GitHub
            </Box>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}
