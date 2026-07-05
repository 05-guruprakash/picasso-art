import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion, AnimatePresence } from 'framer-motion';

const ACCENT = '#C8FF00';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setIsExiting(true), 300);
      setTimeout(() => onComplete(), 800);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <Box
          component={motion.div}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            bgcolor: 'background.default',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
          }}
        >
          {/* Logo animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Typography
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '3rem', md: '5rem' },
                letterSpacing: '-0.04em',
                color: 'text.primary',
              }}
            >
              G
              <Box component="span" sx={{ color: ACCENT }}>
                P
              </Box>
            </Typography>
          </motion.div>

          {/* Loading text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontFamily: '"Inter", sans-serif',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontSize: '0.7rem',
              }}
            >
              Loading Experience
            </Typography>
          </motion.div>

          {/* Progress bar */}
          <Box
            sx={{
              width: 200,
              height: 2,
              bgcolor: 'divider',
              borderRadius: 100,
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
              style={{
                height: '100%',
                background: ACCENT,
                borderRadius: 100,
              }}
            />
          </Box>

          {/* Percentage */}
          <Typography
            variant="caption"
            sx={{
              color: ACCENT,
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              fontSize: '0.75rem',
            }}
          >
            {Math.min(Math.round(progress), 100)}%
          </Typography>

          {/* Decorative elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ delay: 0.5 }}
            style={{ position: 'absolute', bottom: '20%' }}
          >
            <Box
              sx={{
                width: 300,
                height: 300,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${ACCENT}40 0%, transparent 70%)`,
                filter: 'blur(60px)',
              }}
            />
          </motion.div>
        </Box>
      )}
    </AnimatePresence>
  );
}
