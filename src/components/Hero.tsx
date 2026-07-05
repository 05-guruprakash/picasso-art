import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import { motion, useScroll, useTransform } from 'framer-motion';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import MagneticButton from './MagneticButton';

const ACCENT = '#C8FF00';

function ScrollIndicator() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', fontFamily: '"Inter", sans-serif' }}>
        SCROLL
      </Typography>
      <Box sx={{ width: 1, height: 50, bgcolor: 'divider', position: 'relative', overflow: 'hidden', borderRadius: 100 }}>
        <motion.div
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', background: ACCENT }}
          animate={{ height: ['0%', '100%', '100%'], top: ['0%', '0%', '100%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 1] }}
        />
      </Box>
    </Box>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const subY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const parallaxX = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <Box
      ref={heroRef}
      id="hero"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        px: { xs: 3, md: 6 },
        pb: { xs: 6, md: 8 },
        pt: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: (t) =>
            `linear-gradient(${t.palette.divider} 1px, transparent 1px),
             linear-gradient(90deg, ${t.palette.divider} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          opacity: 0.25,
          zIndex: 0,
        }}
      />

      {/* Floating accent shape - parallax */}
      <motion.div
        style={{
          position: 'absolute',
          top: '40%',
          right: '10%',
          x: parallaxX,
          zIndex: 0,
        }}
      >
        <Box
          sx={{
            width: { xs: 200, md: 400 },
            height: { xs: 200, md: 400 },
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}15 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }}
        />
      </motion.div>

      {/* Status badge */}
      <Box
        sx={{
          position: 'absolute',
          top: { xs: 80, md: 100 },
          right: { xs: 3, md: 'clamp(24px, 6vw, 64px)' },
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 100,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: ACCENT, boxShadow: `0 0 8px ${ACCENT}` }} />
            <Typography sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: '0.7rem', color: 'text.secondary' }}>
              Available for work
            </Typography>
          </Box>
        </motion.div>
      </Box>

      {/* Main name - parallax layer */}
      <motion.div style={{ y: nameY, opacity: opacityFade, position: 'relative', zIndex: 1 }}>
        <Box sx={{ overflow: 'hidden' }}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.0, delay: 0.1, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '14vw', sm: '11vw', md: '9vw', lg: '8vw' },
                lineHeight: 0.88,
                letterSpacing: '-0.03em',
                color: 'text.primary',
                userSelect: 'none',
              }}
            >
              Guru
            </Typography>
          </motion.div>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.0, delay: 0.18, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: '14vw', sm: '11vw', md: '9vw', lg: '8vw' },
                  lineHeight: 0.88,
                  letterSpacing: '-0.03em',
                  color: 'transparent',
                  WebkitTextStroke: (t) => `1.5px ${t.palette.text.primary}`,
                  userSelect: 'none',
                }}
              >
                prakash
              </Typography>
            </motion.div>
          </Box>
        </Box>
      </motion.div>

      {/* Subtitle area - parallax layer */}
      <motion.div style={{ y: subY, opacity: opacityFade, position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            mt: 4,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 4,
          }}
        >
          <Box sx={{ maxWidth: { xs: '100%', md: 480 } }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              {/* Quick info tags */}
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
                <Chip
                  icon={<LocationOnOutlinedIcon sx={{ fontSize: '14px !important' }} />}
                  label="Chennai, India"
                  size="small"
                  variant="outlined"
                  sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: '0.75rem', borderRadius: 2 }}
                />
                <Chip
                  icon={<CodeOutlinedIcon sx={{ fontSize: '14px !important' }} />}
                  label="Software Engineer"
                  size="small"
                  variant="outlined"
                  sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: '0.75rem', borderRadius: 2 }}
                />
                <Chip
                  icon={<SchoolOutlinedIcon sx={{ fontSize: '14px !important' }} />}
                  label="MIT, Anna University"
                  size="small"
                  variant="outlined"
                  sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: '0.75rem', borderRadius: 2 }}
                />
              </Stack>

              <Typography
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.7,
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 400,
                }}
              >
                I craft scalable web experiences — from real-time multiplayer games to full-stack platforms.
                Passionate about clean code, intuitive design, and building products that solve real problems.
              </Typography>
            </motion.div>
          </Box>

          <Stack direction="row" spacing={3} alignItems="center" useFlexGap flexWrap="wrap">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              <MagneticButton>
                <Box
                  component="button"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  sx={{
                    px: 3,
                    py: 1.5,
                    bgcolor: ACCENT,
                    color: '#0A0A0A',
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    border: 'none',
                    borderRadius: 100,
                    cursor: 'none',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': { boxShadow: `0 0 30px ${ACCENT}60`, transform: 'scale(1.03)' },
                  }}
                >
                  View work →
                </Box>
              </MagneticButton>
            </motion.div>

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <ScrollIndicator />
            </Box>
          </Stack>
        </Box>
      </motion.div>
    </Box>
  );
}
