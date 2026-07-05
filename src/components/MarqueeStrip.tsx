import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';

interface MarqueeStripProps {
  items: string[];
  direction?: 'left' | 'right';
  speed?: number;
  accent?: boolean;
}

export default function MarqueeStrip({
  items,
  direction = 'left',
  speed = 40,
  accent = false,
}: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items];

  return (
    <Box sx={{ overflow: 'hidden', width: '100%', py: 0.5 }}>
      <motion.div
        style={{ display: 'flex', gap: 0, willChange: 'transform' }}
        animate={{ x: [`0%`, direction === 'left' ? `-33.333%` : `33.333%`] }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: 'linear',
          repeatType: 'loop',
        }}
      >
        {[...repeated, ...repeated].map((item, i) => (
          <Box
            key={i}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              px: 2,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Typography
              variant="overline"
              sx={{
                fontSize: { xs: '0.7rem', md: '0.75rem' },
                color: accent ? '#C8FF00' : 'text.secondary',
                fontFamily: '"Syne", sans-serif',
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              {item}
            </Typography>
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: '50%',
                bgcolor: accent ? '#C8FF00' : 'divider',
                opacity: 0.5,
                flexShrink: 0,
              }}
            />
          </Box>
        ))}
      </motion.div>
    </Box>
  );
}
